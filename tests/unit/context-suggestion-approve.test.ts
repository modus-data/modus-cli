import { fileURLToPath } from 'node:url'
import { Config } from '@oclif/core'
import { expect, it, vi } from 'vitest'
import ContextSuggestionsApprove from '../../src/commands/context/suggestions/approve.js'

it('confirms changed source text only when the flag says so', async () => {
  const approve = vi.fn().mockResolvedValue({ success: true })
  class Harness extends ContextSuggestionsApprove {
    protected override async modusManagement() {
      return { context: { suggestions: { approve } } } as never
    }

    protected override print() {}
  }
  const config = await Config.load(fileURLToPath(new URL('../..', import.meta.url)))
  await Harness.run(['suggestion-1', '0'], config)
  await Harness.run(['suggestion-1', '0', '--accept-changed-sources'], config)
  expect(approve.mock.calls).toEqual([
    ['suggestion-1', { optionIndex: 0 }],
    ['suggestion-1', { optionIndex: 0, acceptChangedSources: true }],
  ])
})
