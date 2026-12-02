import { db } from '@fewmail/db'
import { botPosts, bots, userSettings } from '@fewmail/db/schema'
import type { SimpleMatch } from '@fewmail/db/schema'
import {
  BOARD_EFFECT,
  BOT_EFFECTS,
  BOT_PRESETS,
  GMAIL_EFFECTS,
  isGmailEffect,
} from '@fewmail/shared/agent'
import type { BotEffect, BotPreset, MailBotEffect } from '@fewmail/shared/agent'
import { messages as dictionaries } from '@fewmail/shared/i18n'
import type { Messages } from '@fewmail/shared/i18n'
import { choice } from '@typesafe-ai/sdk'
import { and, desc, eq, isNull, lte, or, sql } from 'drizzle-orm'

import { jev } from '../lib/jev'
import { announceChange } from '../lib/live'
import { expectRow } from '../lib/rows'
import { NotFoundError } from './mail-errors'
import { getPlanInfo, hasAgent, requireAgent } from './plan'
import { getSettings } from './settings'

/** Jev matches bots on every plan and moving or collecting mail needs nothing more; drafting and pinning to Home need the agent. */
const requireAgentFor = async (userId: string, effect?: BotEffect) => {
  if (effect === 'draft_reply' || effect === 'always_show') {
    await requireAgent(userId)
  }
}

/** Newest first; starter bots share one `createdAt`, so the id keeps their order from shuffling between reads. */
export const BOT_ORDER = [desc(bots.createdAt), desc(bots.id)] as const

/** A paused bot takes no mail until its pause ends: its mail is Fewmail's meanwhile. */
export const isWorking = or(
  isNull(bots.pausedUntil),
  lte(bots.pausedUntil, sql`now()`)
)

export const listBots = (userId: string) =>
  db
    .select()
    .from(bots)
    .where(eq(bots.userId, userId))
    .orderBy(...BOT_ORDER)

/** A preset as the user's bot, in their language. */
export const presetBot = (
  userId: string,
  { effect, key }: (typeof BOT_PRESETS)[number],
  t: Messages
) => {
  const words = t.starterBots[key]
  return {
    effect,
    // Nobody said yes to moving their mail yet: the tidying bot asks until the user lets it act on its own.
    enabled: effect !== 'tidy',
    instruction: 'instruction' in words ? words.instruction : null,
    name: words.name,
    userId,
  }
}

const boardOf = (userId: string) =>
  and(eq(bots.userId, userId), eq(bots.effect, BOARD_EFFECT))

/** The agent writes promises and last days down only while the user has the Board. */
export const keepsPromises = async (userId: string) =>
  (await db.$count(bots, boardOf(userId))) > 0

const UNSAID = 'unsaid'

const EFFECT_CRITERIA: Record<MailBotEffect | typeof UNSAID, string> = {
  [UNSAID]: 'It only says which emails, not what to do with them',
  always_show:
    'Show the user every one of them as needing them, never let one slip',
  archive: 'Archive them, take them out of the inbox',
  collect: 'Only gather them in one place and leave the inbox as it is',
  draft_reply: 'Draft a reply to each',
  mark_read: 'Mark them read',
  tidy: 'Tidy them up: archive, mark read or unsubscribe, whichever fits each one',
  trash: 'Delete them or move them to trash',
  unsubscribe: 'Unsubscribe from them',
}

const EFFECT_ODDS = 0.6
/** Gone from the inbox for good: a misread here costs the user mail, so the words must say it plainly. */
const SURE_EFFECTS: ReadonlySet<BotEffect> = new Set(['trash', 'unsubscribe'])
const SURE_ODDS = 0.8

const effectQuestion = (effects: readonly MailBotEffect[]) =>
  choice(
    'What the user asks their email bot to do with its emails',
    Object.fromEntries(
      ([UNSAID, ...effects] as const).map((each) => [
        each,
        EFFECT_CRITERIA[each],
      ])
    ) as Record<MailBotEffect | typeof UNSAID, string>
  )

interface Picked<Choice extends string> {
  choice: Choice
  probabilities: Partial<Record<Choice, number>>
}

const effectOf = ({
  choice: picked,
  probabilities,
}: Picked<MailBotEffect | typeof UNSAID>) => {
  if (picked === UNSAID) {
    return null
  }
  const odds = SURE_EFFECTS.has(picked) ? SURE_ODDS : EFFECT_ODDS
  return (probabilities[picked] ?? 0) >= odds ? picked : null
}

/** What the user's words ask a bot to do with its mail; null when they do not say or Jev is unsure. A simple bot only moves mail. */
export const readBotEffect = async (text: string, simple: boolean) => {
  const { answers } = await jev.systemOne({
    questions: { effect: effectQuestion(simple ? GMAIL_EFFECTS : BOT_EFFECTS) },
    state: text,
  })
  return effectOf(answers.effect)
}

export const sameText = (a: string, b: string) =>
  a.trim().toLocaleLowerCase() === b.trim().toLocaleLowerCase()

type BotChange = Partial<{
  effect: MailBotEffect
  enabled: boolean
  instruction: string
  name: string
  pausedUntil: Date | null
}>

const allowedChange = (
  current: typeof bots.$inferSelect,
  input: BotChange
): BotChange => {
  // The Board takes no mail: words or an effect would make Jev hand it mail and stop it being the Board.
  if (current.effect === BOARD_EFFECT) {
    return { name: input.name }
  }
  if (!current.match) {
    return input
  }
  // A simple bot is its match: words would make Jev hand it mail its form never shows, and only a Gmail effect runs on it without a model.
  return {
    ...input,
    effect:
      input.effect && isGmailEffect(input.effect) ? input.effect : undefined,
    instruction: undefined,
  }
}

export const updateBot = async (
  userId: string,
  id: string,
  input: BotChange
) => {
  await requireAgentFor(userId, input.effect)
  const own = and(eq(bots.id, id), eq(bots.userId, userId))
  const [current] = await db.select().from(bots).where(own)
  if (!current) {
    throw new NotFoundError('Bot not found')
  }
  const change = allowedChange(current, input)
  if (Object.values(change).every((value) => value === undefined)) {
    return current
  }
  const [bot] = await db.update(bots).set(change).where(own).returning()
  await announceChange(userId, ['bots'])
  return expectRow(bot)
}

export const createBot = async (
  userId: string,
  input: { effect: MailBotEffect; enabled?: boolean; name: string } & (
    | { instruction?: string }
    | { match: SimpleMatch }
  )
) => {
  await requireAgentFor(userId, input.effect)
  const existing = await listBots(userId)
  const twin = existing.find((bot) =>
    'match' in input
      ? bot.match?.field === input.match.field &&
        sameText(bot.match.value, input.match.value)
      : input.instruction !== undefined &&
        bot.instruction !== null &&
        sameText(bot.instruction, input.instruction)
  )
  if (twin) {
    return updateBot(userId, twin.id, {
      effect: input.effect,
      enabled: input.enabled ?? true,
      name: input.name,
    })
  }
  const [bot] = await db
    .insert(bots)
    .values({ ...input, userId })
    .returning()
  await announceChange(userId, ['bots'])
  return expectRow(bot)
}

const PURPOSE_CHARS = 2000

/** A greeting or a question names no mail: taken as the job, it would make the bot collect mail matching "hi". Only a sure no keeps the bot asking, so loose words ("my bank's mail") are still a job. */
export const purposeFrom = (
  read: {
    effect: Picked<MailBotEffect | typeof UNSAID>
    mail: Picked<'job' | 'none'>
  },
  canDraft: boolean
): MailBotEffect | null => {
  if ((read.mail.probabilities.none ?? 0) >= EFFECT_ODDS) {
    return null
  }
  const effect = effectOf(read.effect)
  return effect &&
    (canDraft || (effect !== 'draft_reply' && effect !== 'always_show'))
    ? effect
    : 'collect'
}

/**
 * A new bot's first message that names its mail is what it is for: its words become its instruction and what they say
 * to do its effect, with no model (Jev reads it). Null, and nothing saved, when the message names no mail.
 */
export const takePurpose = async (
  userId: string,
  bot: Pick<typeof bots.$inferSelect, 'id'>,
  text: string,
  canDraft: boolean
) => {
  const instruction = text.slice(0, PURPOSE_CHARS)
  const { answers } = await jev.systemOne({
    questions: {
      effect: effectQuestion(BOT_EFFECTS),
      mail: choice(
        'Whether this first message to a new email bot says which emails are its job',
        {
          job: 'It says which emails the bot looks after, even loosely: a sender, a company, a kind of sender (my bank, my landlord, shops), a topic or a kind of mail, with or without what to do with them',
          none: 'It names no emails at all: only a greeting, a question to the bot about itself, thanks or small talk',
        }
      ),
    },
    state: instruction,
  })
  const effect = purposeFrom(answers, canDraft)
  if (effect) {
    await updateBot(userId, bot.id, { effect, instruction })
  }
  return effect
}

/** A ready-made bot the user said yes to in Fewmail Bot's chat; one the user already has opens as it is, since its name, its acting on its own and its pause are the user's now. */
export const addPresetBot = async (userId: string, key: BotPreset) => {
  const preset = BOT_PRESETS.find((each) => each.key === key)
  if (!preset) {
    throw new NotFoundError('Preset not found')
  }
  const [settings, own] = await Promise.all([
    getSettings(userId),
    listBots(userId),
  ])
  const row = presetBot(
    userId,
    preset,
    dictionaries[settings?.language ?? 'en']
  )
  const had = own.find((bot) =>
    preset.effect === BOARD_EFFECT
      ? bot.effect === BOARD_EFFECT
      : bot.instruction !== null &&
        row.instruction !== null &&
        sameText(bot.instruction, row.instruction)
  )
  if (had) {
    return had
  }
  await requireAgentFor(userId, preset.effect)
  const [created] = await db.insert(bots).values(row).returning()
  await announceChange(userId, ['bots'])
  return expectRow(created)
}

/**
 * The ready-made bots Fewmail Bot offers in its chat, in `BOT_PRESETS` order: never one whose effect a bot of the user's
 * already has, one they said no to, or Important without the agent (keeping mail in a chat needs it).
 */
export const presetSuggestions = async (userId: string) => {
  const [own, settings, plan] = await Promise.all([
    listBots(userId),
    getSettings(userId),
    getPlanInfo(userId),
  ])
  const declined = new Set(settings?.declinedPresets)
  return BOT_PRESETS.filter(
    ({ effect, key }) =>
      !declined.has(key) &&
      !own.some((bot) => bot.effect === effect) &&
      (effect !== 'always_show' || hasAgent(plan))
  )
}

/** A no to a ready-made bot is kept, so Fewmail Bot never offers it again; New bot still makes one from words. */
export const declinePreset = async (userId: string, key: BotPreset) => {
  await db
    .update(userSettings)
    .set({
      declinedPresets: sql`array_append(array_remove(${userSettings.declinedPresets}, ${key}), ${key})`,
    })
    .where(eq(userSettings.userId, userId))
  await announceChange(userId, ['today'])
}

/** Its chat goes with it, and so does what the sidebar kept of it; what it did stays in the mail and under Fewmail's. */
export const deleteBot = async (userId: string, id: string) => {
  const settings = await getSettings(userId)
  const deleted = await db.transaction(async (tx) => {
    const [row] = await tx
      .delete(bots)
      .where(and(eq(bots.id, id), eq(bots.userId, userId)))
      .returning({ id: bots.id })
    if (!row) {
      return false
    }
    await tx
      .delete(botPosts)
      .where(and(eq(botPosts.userId, userId), eq(botPosts.bot, id)))
    await tx
      .update(userSettings)
      .set({
        botFolders: settings?.botFolders?.map((folder) => ({
          ...folder,
          bots: folder.bots.filter((bot) => bot !== id),
        })),
        botsClearedAt: sql`${userSettings.botsClearedAt} - ${id}::text`,
        botsReadAt: sql`${userSettings.botsReadAt} - ${id}::text`,
        mutedBots: sql`array_remove(${userSettings.mutedBots}, ${id}::text)`,
        pinnedBots: sql`array_remove(${userSettings.pinnedBots}, ${id}::text)`,
      })
      .where(eq(userSettings.userId, userId))
    return true
  })
  if (deleted) {
    await announceChange(userId, ['bots'])
  }
}
