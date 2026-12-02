import type { RouterOutputs } from '@fewmail/api/router'
import { cardPayload, needsPurpose } from '@fewmail/shared/agent'
import type { BotReaction, DigestCounts } from '@fewmail/shared/agent'
import type { Messages } from '@fewmail/shared/i18n'
import { formatResetDay } from '@fewmail/shared/i18n/locales'
import { Button } from '@fewmail/ui/components/button'
import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtStep,
} from '@fewmail/ui/components/chain-of-thought'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from '@fewmail/ui/components/context-menu'
import {
  Message,
  MessageActions,
  MessageBubble,
  MessageContent,
  MessageDay,
  MessageReactions,
  MessageTime,
} from '@fewmail/ui/components/message'
import {
  MessageScrollerItem,
  useMessageScroller,
} from '@fewmail/ui/components/message-scroller'
import { Skeleton } from '@fewmail/ui/components/skeleton'
import { Tool, ToolContent, ToolHeader } from '@fewmail/ui/components/tool'
import {
  Trace,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from '@fewmail/ui/components/trace'
import {
  Cancel01Icon,
  Clock01Icon,
  Copy01Icon,
  DashboardSquare01Icon,
  Mail01Icon,
  Mic01Icon,
  NextIcon,
  ReplyIcon,
  Tick02Icon,
  Wrench01Icon,
  ZapIcon,
} from '@hugeicons/core-free-icons'
import type { IconSvgElement } from '@hugeicons/react'
import { HugeiconsIcon } from '@hugeicons/react'
import { useInfiniteQuery, useMutation } from '@tanstack/react-query'
import { isSameDay, isToday } from 'date-fns'
import {
  createContext,
  Fragment,
  use,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import { createStore } from 'seitu'
import { toast } from 'sonner'

import { cardsLine, digestHeadline, isBoardBot } from '~/components/bot-list'
import type { HomeBot } from '~/components/bot-list'
import { cardHeadlineOf, whoOf } from '~/components/card-words'
import { ConsentDetails } from '~/components/consent-details'
import { expandRow } from '~/components/expand-row'
import { ListenButton, speakAloud } from '~/components/listen-button'
import { upgradeStore } from '~/components/upgrade-dialog'
import { botChats, useWaitingIds } from '~/lib/home-db'
import { useDates, useLocale, useT } from '~/lib/i18n'
import { useHasAgent, useMe } from '~/lib/me'
import { client, orpc } from '~/lib/orpc'
import { posthog } from '~/lib/posthog'
import { queryClient, showUntilSettled } from '~/lib/query-client'

type ChatPage = RouterOutputs['bots']['chat']
type Entry = ChatPage['entries'][number]
type Post = Extract<Entry, { type: 'post' }>
type Card = Extract<Entry, { type: 'cards' }>['cards'][number]
export type Quote = NonNullable<Post['replyTo']>
type BotStep =
  RouterOutputs['bots']['ask'] extends AsyncIterable<infer Step> ? Step : never

export const refreshBots = () =>
  queryClient.invalidateQueries({ queryKey: orpc.bots.key() })

/** The open chat's bot, for what its messages need of it: its name on a quote, its id on a reply. */
const ChatBot = createContext<HomeBot | null>(null)

/** The message the user is replying to, in the composer of its bot's chat. */
export const replyStore = createStore<{ bot: string; quote: Quote } | null>(
  null
)

const anchorOf = (id: string) => `bot-post-${id}`

/** The message a reply answers: whose it is and its first line; a click goes to it. */
export const ReplyQuote = ({
  botName,
  quote,
}: {
  botName: string
  quote: Quote
}) => {
  const t = useT()
  return (
    <button
      type="button"
      className="border-primary flex min-w-0 cursor-pointer flex-col items-start border-l-2 pl-2 text-left text-xs"
      onClick={() =>
        document
          .querySelector(`#${anchorOf(quote.id)}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    >
      <span className="text-foreground font-medium">
        {quote.from === 'user' ? t.bots.you : botName}
      </span>
      <span data-mask className="text-muted-foreground line-clamp-1">
        {quote.text.replaceAll('**', '')}
      </span>
    </button>
  )
}

const inlineOf = (line: string) =>
  line
    .split(/(?<bold>\*\*[^*]+\*\*)/u)
    .map((part, at) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong key={at}>{part.slice(2, -2)}</strong>
      ) : (
        <Fragment key={at}>{part}</Fragment>
      )
    )

const markOf = (line: string) => {
  if (line.startsWith('>')) {
    return 'quote'
  }
  return line.startsWith('- ') ? 'list' : 'text'
}

/** A paragraph's lines in runs of one kind, so a line that leads into a list or a quote keeps it a list or a quote. */
const runsOf = (block: string) => {
  const runs: string[][] = []
  for (const line of block.split('\n')) {
    const last = runs.at(-1)
    if (last?.[0] !== undefined && markOf(last[0]) === markOf(line)) {
      last.push(line)
    } else {
      runs.push([line])
    }
  }
  return runs
}

/** The answers' little Markdown (`**bold**`, `- ` lists, `> ` quotes) without a Markdown library: Home stays light. */
const AnswerText = ({ text }: { text: string }) =>
  text.trim() && (
    <PostBubble>
      {text
        .split(/\n{2,}/u)
        .flatMap(runsOf)
        .map((lines, index) => {
          const mark = markOf(lines[0] ?? '')
          if (mark === 'quote') {
            return (
              <blockquote
                key={index}
                data-mask
                className="border-foreground/20 border-l-2 pl-3 italic"
              >
                {lines.map((line, at) => (
                  <p key={at}>{inlineOf(line.replace(/^>\s?/u, ''))}</p>
                ))}
              </blockquote>
            )
          }
          if (mark === 'list') {
            return (
              <ul key={index} data-mask className="list-disc pl-5">
                {lines.map((line, at) => (
                  <li key={at}>{inlineOf(line.slice(2))}</li>
                ))}
              </ul>
            )
          }
          return (
            <p key={index} data-mask className="whitespace-pre-line">
              {inlineOf(lines.join('\n'))}
            </p>
          )
        })}
    </PostBubble>
  )

const CLOCK_SKEW_MS = 60_000

const STATUS_ICONS: Record<Card['action']['status'], IconSvgElement> = {
  auto_done: Tick02Icon,
  dismissed: NextIcon,
  done: Tick02Icon,
  failed: Cancel01Icon,
  pending: Clock01Icon,
}

/** What the bot says in words, in its bubble; nothing to say draws nothing. */
const Speech = ({ children }: { children: ReactNode }) =>
  children ? (
    <PostBubble>
      <p>{children}</p>
    </PostBubble>
  ) : null

/** The digest's one sentence, computed from its counts (no model text). */
export const digestLead = (t: Messages, counts: DigestCounts) =>
  counts.decisions === 0
    ? t.today.allDoneLead
    : [
        counts.total > 0 &&
          `${t.today.pulse.total(counts.total, t.today.period(counts.days))}.`,
        counts.people * 2 < counts.total && t.today.mostlyNoise(counts.people),
        counts.handled > 0 && t.today.byBots(counts.handled),
      ]
        .filter(Boolean)
        .join(' ')

/**
 * Fewmail's digest of a day, said as a message: how many things need the user and what came. The live one (Home's,
 * `isLive`) is the page's title, adds what is going on now (`status`, `children`) and ends on when it was counted
 * (`at`); a null headline is still loading.
 */
export const DigestHeader = ({
  at,
  children,
  headline,
  isLive = false,
  lead,
  status,
}: {
  at?: number | null
  children?: ReactNode
  headline: string | null
  isLive?: boolean
  lead: ReactNode
  status?: ReactNode
}) => {
  const dates = useDates()
  const Title = isLive ? 'h1' : 'h2'
  return (
    <>
      <MessageBubble>
        {status && <p className="text-muted-foreground text-sm">{status}</p>}
        {headline === null ? (
          <Skeleton className="my-1 h-4 w-48" />
        ) : (
          <Title className="font-medium">{headline}</Title>
        )}
        {lead}
      </MessageBubble>
      {children}
      {at && <MessageTime>{dates.format(at, 'p')}</MessageTime>}
    </>
  )
}

export const DigestLead = ({ children }: { children: ReactNode }) => (
  <p>{children}</p>
)

/** When a message was written. */
const TimeOf = ({ at }: { at?: Date }) => {
  const dates = useDates()
  return at && <MessageTime>{dates.format(at, 'p')}</MessageTime>
}

/**
 * A bot's message: what it says in a bubble with the user's reaction on it, what it did or offers under it, then when.
 * The chat's bar names the bot, so no message does.
 */
const BotMessage = ({
  at,
  children,
  post,
}: {
  /** None while it is being written. */
  at?: Date
  children: ReactNode
  /** What it said in words: it can be replied to and copied. */
  post?: Post
}) => (
  <Message from="assistant" id={post && anchorOf(post.id)}>
    <MessageMenu
      quote={post && { from: 'bot', id: post.id, text: post.text ?? '' }}
    >
      {children}
      <TimeOf at={at} />
    </MessageMenu>
  </Message>
)

/** The bot's words in their bubble. */
const PostBubble = ({ children }: { children: ReactNode }) => (
  <MessageBubble>{children}</MessageBubble>
)

/** A right click or a long press on a message, as a messenger has it: Reply and Copy. */
const MessageMenu = ({
  children,
  quote,
}: {
  children: ReactNode
  /** Its words: none on a report of cards, or on one still on its way. */
  quote?: Quote
}) => {
  const t = useT()
  const bot = use(ChatBot)
  if (!quote?.text || !bot) {
    return <MessageContent>{children}</MessageContent>
  }
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<MessageContent />} className="select-text">
        {children}
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem
          onClick={() => replyStore.set({ bot: bot.bot, quote })}
        >
          <HugeiconsIcon icon={ReplyIcon} strokeWidth={2} />
          {t.bots.reply}
        </ContextMenuItem>
        <ContextMenuItem
          onClick={() => {
            void navigator.clipboard
              .writeText(quote.text.replaceAll('**', ''))
              .then(() => toast.success(t.bots.copied))
          }}
        >
          <HugeiconsIcon icon={Copy01Icon} strokeWidth={2} />
          {t.bots.copy}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

const openCard = (card: Card) =>
  card.message &&
  expandRow(card.action.id, { from: 'home', threadId: card.message.threadId })

/** What was done with the emails, one muted line each, the email a click away; what still waits lives once, in Waiting now. */
export const CardsTrace = ({ cards }: { cards: Card[] }) => {
  const t = useT()
  const settled = cards.filter(({ action }) => action.status !== 'pending')
  return (
    settled.length > 0 && (
      <Trace>
        {settled.map((card) => {
          const who = whoOf(card)
          const line = (
            <TraceLine
              status={card.action.status === 'failed' ? 'error' : undefined}
            >
              <TraceIcon>
                <HugeiconsIcon
                  icon={STATUS_ICONS[card.action.status]}
                  strokeWidth={2}
                />
              </TraceIcon>
              <TraceTitle data-mask>
                {who ? `${who.fromName ?? who.fromEmail}: ` : ''}
                {cardHeadlineOf(card)}
              </TraceTitle>
              <TraceDescription>
                {t.actionStatus[card.action.status]}
              </TraceDescription>
            </TraceLine>
          )
          return card.message ? (
            <button
              key={card.action.id}
              type="button"
              className="focus-visible:focus-ring w-fit max-w-full rounded-md outline-none"
              onClick={() => openCard(card)}
            >
              {line}
            </button>
          ) : (
            <Fragment key={card.action.id}>{line}</Fragment>
          )
        })}
      </Trace>
    )
  )
}

/**
 * What the bot asks about, said and never pressed: one with an email names it as a link that opens it beside the chat;
 * a consent shows every input it would run with. The user answers in words.
 */
const ProposalTool = ({ card }: { card: Card }) => {
  const { context, input, tool } = cardPayload(card.action)
  const who = whoOf(card)
  const title = (
    <span data-mask>
      {who ? `${who.fromName ?? who.fromEmail}: ` : ''}
      {cardHeadlineOf(card)}
    </span>
  )
  return (
    <Tool defaultOpen={!!tool}>
      <ToolHeader
        icon={card.message ? Mail01Icon : ZapIcon}
        // The title opens the email: a trigger around it would nest one button in another.
        isOpenable={!!tool && !card.message}
        title={
          card.message ? (
            <button
              type="button"
              className="focus-visible:focus-ring cursor-pointer rounded-md text-left underline-offset-2 outline-none hover:underline"
              onClick={() => openCard(card)}
            >
              {title}
            </button>
          ) : (
            title
          )
        }
      />
      {tool && (
        <ToolContent>
          <ConsentDetails context={context} input={input ?? {}} name={tool} />
        </ToolContent>
      )}
    </Tool>
  )
}

/** The emails a message is about: what waits as tool blocks, what is settled as a trace. */
const CardsOf = ({ cards }: { cards: Card[] }) => (
  <>
    <CardsTrace cards={cards} />
    {cards
      .filter(({ action }) => action.status === 'pending')
      .map((card) => (
        <ProposalTool key={card.action.id} card={card} />
      ))}
  </>
)

const stepOf = (t: Messages, tool: string) =>
  t.agent.steps[tool as keyof Messages['agent']['steps']] ?? tool

/** The same tool called again right after itself is one step, with how many times it ran. */
const stepsOf = (tools: string[]) => {
  const steps: { count: number; tool: string }[] = []
  for (const tool of tools) {
    const last = steps.at(-1)
    if (last?.tool === tool) {
      last.count += 1
    } else {
      steps.push({ count: 1, tool })
    }
  }
  return steps
}

const StepLabel = ({ count, tool }: { count: number; tool: string }) => {
  const t = useT()
  return (
    <>
      {stepOf(t, tool)}
      {count > 1 && (
        <span className="text-muted-foreground ml-1.5 tabular-nums">
          ×{count}
        </span>
      )}
    </>
  )
}

/** The tools the agent called for an answer: the running one in the header, the ones done under it; folded to a count after. */
const BotSteps = ({
  isRunning,
  tools,
}: {
  isRunning: boolean
  tools: string[]
}) => {
  const t = useT()
  const [isOpen, setIsOpen] = useState(false)
  const steps = stepsOf(tools)
  const running = isRunning ? steps.at(-1) : undefined
  const done = running ? steps.slice(0, -1) : steps
  return (
    steps.length > 0 && (
      <ChainOfThought
        open={isOpen || (!!running && done.length > 0)}
        onOpenChange={setIsOpen}
      >
        <ChainOfThoughtHeader icon={Wrench01Icon}>
          {running ? (
            <span className="shimmer motion-reduce:shimmer-none">
              <StepLabel {...running} />
            </span>
          ) : (
            t.bots.steps(steps.length)
          )}
        </ChainOfThoughtHeader>
        {done.length > 0 && (
          <ChainOfThoughtContent>
            {done.map((step, index) => (
              <ChainOfThoughtStep
                // oxlint-disable-next-line react/no-array-index-key -- the same tool can run again later in one answer
                key={`${step.tool}:${index}`}
                icon={Tick02Icon}
                label={<StepLabel {...step} />}
              />
            ))}
          </ChainOfThoughtContent>
        )}
      </ChainOfThought>
    )
  )
}

const UserMessage = ({
  id,
  reaction,
  replyTo,
  text,
  voice,
  ...props
}: {
  at?: Date
  /** None while it is on its way. */
  id?: string
  /** The bot's, often in place of an answer. */
  reaction?: BotReaction | null
  replyTo?: Quote | null
  text: string
  /** Spoken: its text is what the bot heard. */
  voice?: boolean
}) => {
  const t = useT()
  const bot = use(ChatBot)
  return (
    <Message from="user" id={id && anchorOf(id)}>
      <MessageMenu quote={id ? { from: 'user', id, text } : undefined}>
        {replyTo && <ReplyQuote botName={bot?.name ?? ''} quote={replyTo} />}
        {voice && (
          <span className="text-muted-foreground flex items-center gap-1 text-xs">
            <HugeiconsIcon
              icon={Mic01Icon}
              strokeWidth={2}
              className="size-3.5"
            />
            {t.bots.voiceMessage}
          </span>
        )}
        <span data-mask>{text}</span>
        <TimeOf at={props.at} />
        {reaction && (
          <MessageReactions align="start">
            <span aria-hidden>{reaction}</span>
            <span className="sr-only">{`${t.bots.reaction}: ${reaction}`}</span>
          </MessageReactions>
        )}
      </MessageMenu>
    </Message>
  )
}

const PromisesTrace = ({
  promises,
}: {
  promises: Extract<Entry, { type: 'promises' }>['promises']
}) => {
  const dates = useDates()
  return (
    <Trace>
      {promises.map((promise) => (
        <TraceLine key={promise.id}>
          <TraceIcon>
            <HugeiconsIcon icon={DashboardSquare01Icon} strokeWidth={2} />
          </TraceIcon>
          <TraceTitle data-mask>{promise.promise}</TraceTitle>
          <TraceDescription>
            {dates.format(promise.dueAt, 'd MMM')}
          </TraceDescription>
        </TraceLine>
      ))}
    </Trace>
  )
}

/** A day's digest as it was written; its cards are read as they are now, so what was done since says so. */
const DigestView = ({
  entry,
}: {
  entry: Extract<Entry, { type: 'digest' }>
}) => {
  const t = useT()
  const waiting = useWaitingIds()
  return (
    <>
      {entry.counts && (
        <DigestHeader
          headline={digestHeadline(t, entry.counts.decisions)}
          lead={<DigestLead>{digestLead(t, entry.counts)}</DigestLead>}
        />
      )}
      {!entry.counts && <Speech>{cardsLine(t, entry.cards, waiting)}</Speech>}
      <CardsTrace cards={entry.cards} />
    </>
  )
}

/** An answer to a voice message is spoken too, on a plan with the agent: it plays once it comes, and again from here. */
const SpokenAnswer = ({ entry }: { entry: Post }) => {
  const hasAgent = useHasAgent()
  return (
    hasAgent &&
    entry.text && (
      <MessageActions>
        <ListenButton path={voicePathOf(entry.id)} text={entry.text} />
      </MessageActions>
    )
  )
}

const PostView = ({ entry, isSpoken }: { entry: Post; isSpoken: boolean }) => {
  const t = useT()
  const locale = useLocale()
  const { usage } = useMe()
  if (entry.kind === 'answer' || entry.kind === 'decided') {
    return (
      <>
        <BotSteps isRunning={false} tools={entry.tools} />
        <AnswerText text={entry.text ?? ''} />
        <CardsOf cards={entry.cards} />
        {isSpoken && <SpokenAnswer entry={entry} />}
      </>
    )
  }
  if (entry.kind === 'nudge') {
    return (
      <PostBubble>
        <p data-mask>{entry.text}</p>
        {entry.replied !== null && (
          <p className="text-muted-foreground">
            {entry.replied ? t.bots.nudge.replied : t.bots.nudge.noReply}
          </p>
        )}
      </PostBubble>
    )
  }
  if (entry.kind === 'no_plan' || entry.kind === 'limit') {
    return (
      <>
        {entry.kind === 'limit' ? (
          <AnswerText text={entry.text ?? ''} />
        ) : (
          <Speech>{t.bots.noPlan}</Speech>
        )}
        <MessageActions>
          <Button size="sm" onClick={() => upgradeStore.set('chat')}>
            {t.bots.subscribe}
          </Button>
        </MessageActions>
      </>
    )
  }
  return <Speech>{t.bots.spent(formatResetDay(locale, usage.resetsAt))}</Speech>
}

const EntryView = ({
  entry,
  isSpoken = false,
}: {
  entry: Entry
  /** It answers a voice message. */
  isSpoken?: boolean
}) => {
  const t = useT()
  const waiting = useWaitingIds()
  if (entry.type === 'post' && entry.kind === 'message') {
    return (
      <UserMessage
        at={entry.at}
        id={entry.id}
        reaction={entry.reaction}
        replyTo={entry.replyTo}
        text={entry.text ?? ''}
        voice={entry.voice}
      />
    )
  }
  return (
    <BotMessage
      at={entry.at}
      post={entry.type === 'post' && entry.text ? entry : undefined}
    >
      {entry.type === 'cards' && (
        <>
          <Speech>{cardsLine(t, entry.cards, waiting)}</Speech>
          <CardsTrace cards={entry.cards} />
        </>
      )}
      {entry.type === 'digest' && <DigestView entry={entry} />}
      {entry.type === 'promises' && (
        <>
          <Speech>{t.bots.promises(entry.promises.length)}</Speech>
          <PromisesTrace promises={entry.promises} />
        </>
      )}
      {entry.type === 'post' && <PostView entry={entry} isSpoken={isSpoken} />}
    </BotMessage>
  )
}

/** What the bot waits on now, after its last report: one more message of its own, its parts (`NowPart`) one under another. */
export const BotNow = ({ children }: { children: ReactNode }) => {
  const t = useT()
  return (
    <Message from="assistant" aria-label={t.bots.now}>
      <MessageContent>{children}</MessageContent>
    </Message>
  )
}

/** One part of it: words, a tool block, a list; a part with nothing to show takes no room. */
export const NowPart = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-col gap-2.5 empty:hidden">{children}</div>
)

/** A day's chip over the first message of that day. */
const DayOf = ({ entries, entry }: { entries: Entry[]; entry: Entry }) => {
  const t = useT()
  const dates = useDates()
  const index = entries.indexOf(entry)
  const before = entries[index - 1]
  if (before && isSameDay(before.at, entry.at)) {
    return null
  }
  return (
    <MessageDay>
      {isToday(entry.at) ? t.calendar.today : dates.format(entry.at, 'd MMMM')}
    </MessageDay>
  )
}

/** A message on its way, the agent's steps and the answer as it is written, until the chat holds them. */
interface Asking {
  answer: string
  /** When it was sent: the chat holds the message from its next refetch, and then it is shown from there. */
  at: Date
  bot: string
  /** The bot reacted on the message, and may say nothing more. */
  reaction?: BotReaction
  replyTo?: Quote
  text: string
  tools: string[]
  voice?: boolean
}

/**
 * The last message sent here outlives `asking`: kept, it takes over as the scroller's anchor.
 * While it is on its way, its own bubble stays the one shown and the kept copy waits, so the scroller never loses what it anchors to.
 */
const useSentAnchor = (asking: Asking | null, said: Entry[]) => {
  const [sent, setSent] = useState(asking)
  if (asking && asking.at !== sent?.at) {
    setSent(asking)
  }
  const isSent = (entry: Entry) =>
    entry.type === 'post' &&
    entry.kind === 'message' &&
    !!sent &&
    // The server's clock may run a little behind the browser's.
    entry.at.getTime() > sent.at.getTime() - CLOCK_SKEW_MS &&
    entry.text === sent.text
  const keptAt = asking ? said.findIndex(isSent) : -1
  return {
    isSent,
    shownSaid: keptAt === -1 ? said : said.slice(0, keptAt),
  }
}

/** One bot's chat, oldest first; older days come on `fetchNextPage`. */
export const useBotChat = (bot: string) => {
  const chat = useInfiniteQuery(
    orpc.bots.chat.infiniteOptions({
      getNextPageParam: ({ earlier }) => earlier ?? undefined,
      initialPageParam: undefined as Date | undefined,
      input: (before) => ({ before, bot }),
    })
  )
  return {
    ...chat,
    entries: (chat.data?.pages ?? [])
      .toReversed()
      .flatMap(({ entries: page }) => page),
  }
}

/** What a short yes answers on the web: the cards the bot's newest message asked about when it left some waiting (a recap), else nothing and the list of what waits answers. */
export const useAskedNow = (bot: string) => {
  const newest = useBotChat(bot).entries.findLast(
    (entry) => !(entry.type === 'post' && entry.kind === 'message')
  )
  return newest?.type === 'post' && newest.kind === 'answer'
    ? newest.cards
        .filter(({ action }) => action.status === 'pending')
        .map(({ action }) => `card:${action.id}`)
    : []
}

/** How a bot's chat begins: it says what it looks after and how, in words computed here, so even an empty chat says what the bot is for. */
const BotIntro = ({ bot }: { bot: HomeBot }) => {
  const t = useT()
  const hasAgent = useHasAgent()
  if (!bot.own) {
    return (
      <BotMessage>
        <Speech>{t.bots.intro.fewmail}</Speech>
      </BotMessage>
    )
  }
  if (isBoardBot(bot)) {
    return (
      <BotMessage>
        <Speech>{t.bots.intro.board}</Speech>
      </BotMessage>
    )
  }
  if (needsPurpose(bot.own)) {
    return (
      <BotMessage>
        <MessageBubble>
          <p data-mask>{t.bots.purpose.intro(bot.name)}</p>
        </MessageBubble>
      </BotMessage>
    )
  }
  return (
    <BotMessage>
      <MessageBubble>
        <p data-mask>{t.bots.intro.own(bot.name)}</p>
        <BotJob bot={bot} />
        <p>
          {bot.own.enabled ? t.bots.intro.acts : t.bots.intro.asks}{' '}
          {hasAgent ? t.bots.intro.change : t.bots.intro.changeInProfile}
        </p>
      </MessageBubble>
    </BotMessage>
  )
}

/** Which mail is the bot's and what it does with it, quoted in its own words, in the chat's type like any quote. */
export const BotJob = ({ bot }: { bot: HomeBot }) => (
  <blockquote data-mask className="border-foreground/20 border-l-2 pl-3">
    {bot.job}
  </blockquote>
)

const INTRO_ID = 'intro'

/** Room left over the first unread message, so its day chip still shows above it. */
const UNREAD_PEEK_PX = 48

const firstUnreadOf = (
  shown: Entry[],
  since: Date | null,
  isIntroShown: boolean
) => {
  const unread =
    since &&
    shown.find(
      (entry) =>
        entry.at > since && !(entry.type === 'post' && entry.kind === 'message')
    )
  if (!unread) {
    return null
  }
  return unread === shown[0] && isIntroShown ? INTRO_ID : unread.id
}

/**
 * A chat opens at the first thing its bot said since the user last looked (its intro when all of it is new), when what
 * came since is taller than the chat; otherwise at its end. That moment is kept from when the chat opened: opening it
 * reads it, and the refreshed list says nothing is new.
 */
const useOpenAtUnread = (
  bot: HomeBot,
  shown: Entry[],
  { isIntroShown, isLoaded }: { isIntroShown: boolean; isLoaded: boolean }
) => {
  const [opening, setOpening] = useState<{
    since: Date | null
    target?: string | null
  }>({ since: bot.unread > 0 ? bot.unreadSince : null })
  const { target } = opening
  if (target === undefined && isLoaded) {
    setOpening({
      ...opening,
      target: firstUnreadOf(shown, opening.since, isIntroShown),
    })
  }
  const { scrollToMessage } = useMessageScroller()
  const ref = useRef<HTMLDivElement>(null)
  // Before paint, or the chat shows its end for a frame and jumps.
  useLayoutEffect(() => {
    const item = ref.current
    const viewport = item?.closest('[data-slot="message-scroller-viewport"]')
    if (!target || !item || !viewport) {
      return
    }
    const top =
      item.getBoundingClientRect().top -
      viewport.getBoundingClientRect().top +
      viewport.scrollTop
    // The intro even when it all fits: the suggestions over the composer come later and would push its first line out.
    if (
      target === INTRO_ID ||
      viewport.scrollHeight - top > viewport.clientHeight
    ) {
      scrollToMessage(target, { scrollMargin: UNREAD_PEEK_PX })
    }
  }, [scrollToMessage, target])
  return [ref, target] as const
}

/**
 * The chat with one bot, oldest first, older days on demand; `children` is what it waits on now, after its latest report.
 * Its parts are the page's `MessageScrollerContent` children, so it renders no box of its own; the message being sent anchors at the top while its answer streams in.
 */
export const BotTimeline = ({
  asking,
  bot,
  children,
}: {
  asking: Asking | null
  bot: HomeBot
  children?: ReactNode
}) => {
  const t = useT()
  const chat = useBotChat(bot.bot)
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = chat
  const waiting = useWaitingIds()
  // A report whose cards all wait no more (their email binned) has nothing left to say.
  const entries = chat.entries.filter(
    (entry) =>
      !(
        (entry.type === 'cards' ||
          (entry.type === 'digest' && !entry.counts)) &&
        entry.cards.every(
          ({ action }) => action.status === 'pending' && !waiting.has(action.id)
        )
      )
  )
  // What it waits on now follows its latest report, and the talk since comes under it, so a new answer lands at the end.
  const lastReport = entries.findLastIndex(({ type }) => type !== 'post')
  // Fewmail's latest digest, while no report came after it, is drawn live as the head of what it waits on now, never twice.
  const latest = entries[lastReport]
  const reported = entries
    .slice(0, lastReport + 1)
    .filter(
      (entry) => !(entry === latest && entry.type === 'digest' && entry.counts)
    )
  const said = entries.slice(lastReport + 1)
  const isMine = asking?.bot === bot.bot
  const { isSent, shownSaid } = useSentAnchor(isMine ? asking : null, said)
  const isIntroShown = !!data && !hasNextPage
  const [unreadRef, opensAt] = useOpenAtUnread(
    bot,
    [...reported, ...shownSaid],
    {
      isIntroShown,
      isLoaded: !!data,
    }
  )
  // An answer right after a voice message is spoken too.
  const spoken = new Set(
    entries.flatMap((entry, index) => {
      const before = entries[index - 1]
      return before?.type === 'post' &&
        before.kind === 'message' &&
        before.voice
        ? [entry.id]
        : []
    })
  )
  const view = (entry: Entry) =>
    entry.id === opensAt ? (
      <MessageScrollerItem ref={unreadRef} messageId={entry.id}>
        <EntryView entry={entry} isSpoken={spoken.has(entry.id)} />
      </MessageScrollerItem>
    ) : (
      <EntryView entry={entry} isSpoken={spoken.has(entry.id)} />
    )

  return (
    <ChatBot value={bot}>
      {hasNextPage && (
        <Button
          size="sm"
          variant="ghost-muted"
          className="self-center"
          disabled={isFetchingNextPage}
          onClick={() => {
            void fetchNextPage()
          }}
        >
          {t.bots.earlier}
        </Button>
      )}
      {isIntroShown &&
        (opensAt === INTRO_ID ? (
          <MessageScrollerItem ref={unreadRef} messageId={INTRO_ID}>
            <BotIntro bot={bot} />
          </MessageScrollerItem>
        ) : (
          <BotIntro bot={bot} />
        ))}
      {reported.map((entry) => (
        <Fragment key={entry.id}>
          <DayOf entries={entries} entry={entry} />
          {view(entry)}
        </Fragment>
      ))}
      {children}
      {shownSaid.map((entry) => (
        <Fragment key={entry.id}>
          <DayOf entries={entries} entry={entry} />
          {isSent(entry) ? (
            <MessageScrollerItem scrollAnchor>
              <EntryView entry={entry} isSpoken={spoken.has(entry.id)} />
            </MessageScrollerItem>
          ) : (
            view(entry)
          )}
        </Fragment>
      ))}
      {isMine && (
        <>
          <MessageScrollerItem scrollAnchor>
            <UserMessage
              reaction={asking.reaction}
              replyTo={asking.replyTo}
              text={asking.text}
              voice={asking.voice}
            />
          </MessageScrollerItem>
          {(!asking.reaction || !!asking.answer || asking.tools.length > 0) && (
            <BotMessage>
              <BotSteps isRunning={!asking.answer} tools={asking.tools} />
              {asking.answer ? (
                <AnswerText text={asking.answer} />
              ) : (
                asking.tools.length === 0 && (
                  <span className="shimmer motion-reduce:shimmer-none w-fit text-sm">
                    {t.bots.answering}
                  </span>
                )
              )}
            </BotMessage>
          )}
        </>
      )}
    </ChatBot>
  )
}

const stepInto = (current: Asking, step: BotStep): Asking => {
  if (step.type === 'reaction') {
    return { ...current, reaction: step.reaction }
  }
  if (step.type === 'decided') {
    return { ...current, answer: `${current.answer}${step.decided}\n\n` }
  }
  return step.type === 'text'
    ? { ...current, answer: current.answer + step.text }
    : { ...current, tools: [...current.tools, step.tool] }
}

export interface Ask {
  bot: string
  replyTo?: Quote
  /** The list of what waits the user answered, as they saw it. */
  seen?: { at: Date; keys: string[] }
  text: string
  /** Spoken: `text` is what the bot heard. */
  voice?: boolean
}

const streamAnswer = async (
  { bot, replyTo, seen, text, voice }: Ask,
  onStep: (step: BotStep) => void
) => {
  for await (const step of await client.bots.ask({
    bot,
    replyTo: replyTo?.id,
    seen,
    text,
    voice,
  })) {
    onStep(step)
  }
}

export const voicePathOf = (id: string) => `/voice/post/${id}`

/** A voice message is answered aloud too: its answer, once kept, plays on a plan with the agent. */
const speakAnswer = async (bot: string, since: Date) => {
  const { entries } = await client.bots.chat({ bot })
  const answer = entries.findLast(
    (entry) =>
      entry.type === 'post' &&
      (entry.kind === 'answer' || entry.kind === 'decided') &&
      entry.at.getTime() > since.getTime() - CLOCK_SKEW_MS
  )
  if (answer) {
    speakAloud(voicePathOf(answer.id))
  }
}

/** Sends a message to a bot and streams the agent's steps and answer in; the chat refetches once both are kept. */
export const useAskBot = () => {
  const [asking, setAsking] = useState<Asking | null>(null)
  const hasAgent = useHasAgent()
  const sentAt = useRef(0)
  const ask = useMutation({
    mutationFn: (message: Ask) => {
      posthog.capture('bot_asked', { voice: !!message.voice })
      sentAt.current = Date.now()
      setAsking({ ...message, answer: '', at: new Date(), tools: [] })
      return streamAnswer(message, (step) =>
        setAsking((current) => current && stepInto(current, step))
      )
    },
    onSettled: async (_, __, message) => {
      await refreshBots()
      setAsking(null)
      if (message.voice && hasAgent) {
        await speakAnswer(message.bot, new Date(sentAt.current))
      }
    },
  })
  return { ask, asking }
}

/** Opening a bot reads its chat; a bot left open reads what comes while it is open. */
export const useReadBot = (bot: HomeBot | undefined) => {
  const { mutate: read } = useMutation(
    orpc.bots.read.mutationOptions({
      onMutate: ({ bot: id }) =>
        showUntilSettled(() => {
          if (botChats.has(id)) {
            botChats.update(id, (row) => {
              row.unread = 0
            })
          }
        }),
      onSettled: (_, __, ___, settle) => settle?.(refreshBots()),
    })
  )
  const unread = bot?.unread ?? 0
  const id = bot?.bot
  useEffect(() => {
    if (id) {
      posthog.capture('bot_opened', { system: id === 'fewmail' })
    }
  }, [id])
  useEffect(() => {
    if (id && unread > 0) {
      read({ bot: id })
    }
  }, [id, read, unread])
}
