import { describe, expect, test } from 'bun:test'

import { purposeFrom } from './bots'

const job = (odds: number) => ({
  choice: odds >= 0.5 ? ('job' as const) : ('none' as const),
  probabilities: { job: odds, none: 1 - odds },
})

const collect = {
  choice: 'unsaid' as const,
  probabilities: { unsaid: 0.8 },
}

describe('purposeFrom', () => {
  test('a greeting or a question leaves the bot asking what it is for', () => {
    expect(
      purposeFrom(
        {
          effect: { choice: 'unsaid', probabilities: { unsaid: 0.9 } },
          mail: job(0.1),
        },
        true
      )
    ).toBeNull()
    expect(purposeFrom({ effect: collect, mail: job(0.3) }, true)).toBeNull()
  })

  test('loose words that Jev is unsure about are still taken, since only a sure no keeps it asking', () => {
    expect(purposeFrom({ effect: collect, mail: job(0.45) }, false)).toBe(
      'collect'
    )
  })

  test('words that name its mail become its job, with the effect they say', () => {
    expect(
      purposeFrom(
        {
          effect: { choice: 'mark_read', probabilities: { mark_read: 0.9 } },
          mail: job(0.95),
        },
        false
      )
    ).toBe('mark_read')
    expect(
      purposeFrom(
        {
          effect: { choice: 'unsaid', probabilities: { unsaid: 0.8 } },
          mail: job(0.9),
        },
        false
      )
    ).toBe('collect')
  })

  test('drafting and showing every one need the agent, so without it the bot collects', () => {
    expect(
      purposeFrom(
        {
          effect: {
            choice: 'draft_reply',
            probabilities: { draft_reply: 0.9 },
          },
          mail: job(0.9),
        },
        false
      )
    ).toBe('collect')
  })
})
