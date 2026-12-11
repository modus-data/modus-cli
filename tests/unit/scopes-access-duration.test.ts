import { fileURLToPath } from 'node:url'
import { Config } from '@oclif/core'
import { ModusManagement } from '@getmodus/sdk/management'
import { describe, expect, it, vi } from 'vitest'
import ScopesAccessRequest from '../../src/commands/scopes/access/request.js'

const CLI_ROOT = fileURLToPath(new URL('../..', import.meta.url))

describe('scope access request duration', () => {
  it.each([undefined, 1, 259200])('sends %s minutes from CLI flags through the SDK to HTTP', async (durationMinutes) => {
    const fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: 'request', durationMinutes: durationMinutes ?? null }), {
      status: 200, headers: { 'Content-Type': 'application/json' },
    }))
    class Harness extends ScopesAccessRequest {
      protected override async modusManagement() {
        return new ModusManagement({ apiKey: 'modus_test_duration', baseUrl: 'https://api.example.test', maxRetries: 0, fetch })
      }
    }
    await Harness.run(['42', '--permission', 'manage', ...(durationMinutes === undefined ? [] : ['--duration-minutes', String(durationMinutes)])], await Config.load(CLI_ROOT))
    expect(String(fetch.mock.calls[0]?.[0])).toBe('https://api.example.test/api/v1/scopes/42/access-requests')
    expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({ permission: 'manage', ...(durationMinutes === undefined ? {} : { durationMinutes }) })
  })
})
