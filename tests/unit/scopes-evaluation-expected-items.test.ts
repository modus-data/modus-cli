import { fileURLToPath } from 'node:url'
import { Config } from '@oclif/core'
import { ModusManagement } from '@getmodus/sdk/management'
import { describe, expect, it, vi } from 'vitest'
import ScopesEvaluationsCasesUpdate from '../../src/commands/scopes/evaluations/cases/update.js'

const CLI_ROOT = fileURLToPath(new URL('../..', import.meta.url))

describe('scopes evaluations cases update', () => {
  it.each([
    [['--expected-context-item-id', 'item-a', '--expected-context-item-id', 'item-b'], { expectedContextItemIds: ['item-a', 'item-b'] }],
    [['--task', 'new'], { task: 'new' }],
  ])('sends %j as %j', async (flags, body) => {
    const fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: 'c1', task: 't', expectedOutput: 'o' }), {
      status: 200, headers: { 'Content-Type': 'application/json' },
    }))
    class Harness extends ScopesEvaluationsCasesUpdate {
      protected override async modusManagement() {
        return new ModusManagement({ apiKey: 'modus_test_items', baseUrl: 'https://api.example.test', maxRetries: 0, fetch })
      }
    }
    await Harness.run(['42', 'c1', ...flags], await Config.load(CLI_ROOT))
    expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual(body)
  })
})
