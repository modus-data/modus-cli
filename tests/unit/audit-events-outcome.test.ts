import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Config } from '@oclif/core'
import { describe, expect, it } from 'vitest'
import AuditEventsCount from '../../src/commands/audit-events/count.js'
import AuditEventsList from '../../src/commands/audit-events/list.js'

const CLI_ROOT = path.join(fileURLToPath(new URL('../..', import.meta.url)))

describe('audit-events --outcome', () => {
  it('forwards repeated --outcome to list and count', async () => {
    const forwarded: Record<string, unknown> = {}
    const management = {
      auditEvents: {
        list: async (opts: unknown) => {
          forwarded.list = opts
          return { items: [], nextPageToken: null, hasNextPage: () => false }
        },
        count: async (opts: unknown) => {
          forwarded.count = opts
          return { count: 0 }
        },
      },
    } as never
    class ListHarness extends AuditEventsList {
      protected override async modusManagement() {
        return management
      }
    }
    class CountHarness extends AuditEventsCount {
      protected override async modusManagement() {
        return management
      }
    }
    const config = await Config.load(CLI_ROOT)
    await ListHarness.run(['--outcome', 'failure'], config)
    await CountHarness.run(
      ['--outcome', 'failure', '--from', '2026-11-30T00:00:00Z', '--to', '2026-12-01T00:00:00Z'],
      config,
    )
    expect(forwarded.list).toMatchObject({ outcome: ['failure'] })
    expect(forwarded.count).toMatchObject({ outcome: ['failure'] })
  })
})
