import { BOT_MESSAGE_CHARS, needsPurpose } from '@fewmail/shared/agent'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from '@fewmail/ui/components/input-group'
import { Spinner } from '@fewmail/ui/components/spinner'
import { useIsMobile } from '@fewmail/ui/hooks/use-is-mobile'
import {
  ArrowUp02Icon,
  Cancel01Icon,
  Mic01Icon,
  ReplyIcon,
  StopIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useHotkey } from '@tanstack/react-hotkeys'
import { useLocation } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { useSubscription } from 'seitu/react'
import { toast } from 'sonner'

import { ReplyQuote, replyStore } from '~/components/bot-chat'
import type { Ask } from '~/components/bot-chat'
import type { HomeBot } from '~/components/bot-list'
import { upgradeStore } from '~/components/upgrade-dialog'
import { useT } from '~/lib/i18n'
import { useHasAgent } from '~/lib/me'
import { posthog } from '~/lib/posthog'

declare module '@tanstack/react-router' {
  interface HistoryState {
    writeToBot?: true
  }
}

/** Two minutes of voice: the API refuses more (VOICE_BYTES). */
const VOICE_MS = 120_000

interface Recording {
  isDiscarded: boolean
  recorder: MediaRecorder
  stream: MediaStream
}

/** The mic: a voice message is heard by the API and sent as its words, marked as voice so the answer is spoken back. Free opens the upgrade instead. */
const useVoice = (onHeard: (text: string) => void) => {
  const t = useT()
  const hasAgent = useHasAgent()
  const [state, setState] = useState<'idle' | 'recording' | 'hearing'>('idle')
  const recording = useRef<Recording | null>(null)
  const hearAudio = async (audio: Blob) => {
    setState('hearing')
    const form = new FormData()
    form.append('audio', audio, 'voice.webm')
    const response = await fetch(`${import.meta.env.API_URL}/voice/hear`, {
      body: form,
      credentials: 'include',
      method: 'POST',
    }).catch(() => null)
    setState('idle')
    if (response?.status === 429) {
      upgradeStore.set('chat')
      return
    }
    const heard = response?.ok
      ? ((await response.json()) as { text: string }).text.trim()
      : ''
    if (!heard) {
      toast.error(t.bots.hearFailed)
      return
    }
    onHeard(heard)
  }
  const start = async () => {
    if (!hasAgent) {
      upgradeStore.set('chat')
      return
    }
    const stream = await navigator.mediaDevices
      ?.getUserMedia({ audio: true })
      .catch(() => null)
    if (!stream) {
      toast.error(t.bots.micDenied)
      return
    }
    const recorder = new MediaRecorder(stream)
    const chunks: Blob[] = []
    const current: Recording = { isDiscarded: false, recorder, stream }
    recorder.ondataavailable = (event) => chunks.push(event.data)
    recorder.onstop = () => {
      for (const track of stream.getTracks()) {
        track.stop()
      }
      recording.current = null
      if (current.isDiscarded) {
        setState('idle')
        return
      }
      void hearAudio(new Blob(chunks, { type: recorder.mimeType }))
    }
    recording.current = current
    recorder.start()
    setState('recording')
    setTimeout(() => recording.current === current && recorder.stop(), VOICE_MS)
  }
  const stop = (isDiscarded: boolean) => {
    if (recording.current) {
      recording.current.isDiscarded = isDiscarded
      recording.current.recorder.stop()
    }
  }
  useEffect(
    () => () => {
      if (recording.current) {
        recording.current.isDiscarded = true
        recording.current.recorder.stop()
      }
    },
    []
  )
  return {
    handleCancel: () => stop(true),
    handleSend: () => stop(false),
    handleStart: start,
    state,
  }
}

/** Where the user writes to the open bot: ⏎ sends, ⇧⏎ breaks the line, `/` comes here and esc drops the reply, then leaves. A bot opened with a click (`writeToBot`) comes here at once, never one stepped to with `[ ]`, whose next key would be typed. */
export const BotComposer = ({
  bot,
  isActive,
  onSend,
  isSending,
}: {
  bot: HomeBot
  isActive: boolean
  isSending: boolean
  onSend: (message: Omit<Ask, 'bot'>) => void
}) => {
  const t = useT()
  const ref = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState('')
  const reply = useSubscription(replyStore)
  const replyTo = reply?.bot === bot.bot ? reply.quote : undefined
  const voice = useVoice((heard) => {
    posthog.capture('bot_voice_sent', { system: bot.bot === 'fewmail' })
    onSend({ replyTo, text: heard, voice: true })
    replyStore.set(null)
  })
  useHotkey('/', () => ref.current?.focus(), { enabled: isActive })
  useHotkey(
    'M',
    () =>
      voice.state === 'recording' ? voice.handleSend() : voice.handleStart(),
    {
      enabled: isActive && voice.state !== 'hearing' && !isSending,
    }
  )
  useHotkey('Escape', voice.handleCancel, {
    enabled: voice.state === 'recording',
  })
  const isMobile = useIsMobile()
  const clickedAt = useLocation({
    select: ({ state }) => (state.writeToBot ? state.__TSR_key : undefined),
  })
  useEffect(() => {
    if (clickedAt && !isMobile) {
      ref.current?.focus()
    }
  }, [clickedAt, isMobile])
  useEffect(() => {
    if (replyTo) {
      ref.current?.focus()
    }
  }, [replyTo])
  const send = () => {
    const message = text.trim()
    if (!message || isSending) {
      return
    }
    onSend({ replyTo, text: message })
    setText('')
    replyStore.set(null)
  }
  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
    >
      <InputGroup variant="composer">
        {replyTo && (
          <InputGroupAddon align="block-start">
            <div className="bg-muted flex w-full min-w-0 items-center gap-2.5 rounded-2xl py-2 ps-3 pe-2">
              <HugeiconsIcon
                icon={ReplyIcon}
                strokeWidth={2}
                className="text-primary size-4 shrink-0"
              />
              <ReplyQuote botName={bot.name} quote={replyTo} />
              <InputGroupButton
                size="icon-xs"
                aria-label={t.bots.cancelReply}
                className="ml-auto"
                onClick={() => replyStore.set(null)}
              >
                <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />
              </InputGroupButton>
            </div>
          </InputGroupAddon>
        )}
        <InputGroupTextarea
          ref={ref}
          aria-label={t.bots.composer(bot.name)}
          placeholder={
            bot.own && needsPurpose(bot.own)
              ? t.bots.purpose.placeholder
              : t.bots.composer(bot.name)
          }
          maxLength={BOT_MESSAGE_CHARS}
          rows={1}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()
              send()
            }
            if (event.key === 'Escape' && replyTo) {
              replyStore.set(null)
            } else if (event.key === 'Escape') {
              ref.current?.blur()
            }
          }}
        />
        <InputGroupAddon align="inline-end">
          {voice.state === 'recording' && (
            <InputGroupButton
              size="icon-sm"
              aria-label={t.bots.cancelRecording}
              onClick={voice.handleCancel}
            >
              <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />
            </InputGroupButton>
          )}
          {!text.trim() && (
            <InputGroupButton
              size="icon-sm"
              variant={voice.state === 'recording' ? 'destructive' : 'ghost'}
              aria-label={
                voice.state === 'recording'
                  ? t.bots.stopRecording
                  : t.bots.record
              }
              disabled={isSending || voice.state === 'hearing'}
              onClick={
                voice.state === 'recording'
                  ? voice.handleSend
                  : voice.handleStart
              }
            >
              {voice.state === 'hearing' ? (
                <Spinner />
              ) : (
                <HugeiconsIcon
                  icon={voice.state === 'recording' ? StopIcon : Mic01Icon}
                  strokeWidth={2}
                />
              )}
            </InputGroupButton>
          )}
          <InputGroupButton
            type="submit"
            size="icon-sm"
            variant="default"
            aria-label={t.compose.send}
            disabled={!text.trim() || isSending}
          >
            <HugeiconsIcon icon={ArrowUp02Icon} strokeWidth={2} />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  )
}
