import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
import { pageEnvelope, renderTable } from '../../output.js'

export default class AuditEventsList extends BaseCommand<typeof AuditEventsList> {
  static description =
    'List who did what and when in your organization (owners and admins only). Events are kept for 92 days.'

  static examples = [
    '<%= config.bin %> audit-events list',
    '<%= config.bin %> audit-events list --resource sk_12 --from 2026-11-01T00:00:00Z',
  ]

  static flags = {
    ...BaseCommand.baseFlags,
    from: Flags.string({ description: 'Only events at or after this time (RFC 3339).' }),
    to: Flags.string({ description: 'Only events before this time (RFC 3339).' }),
    resource: Flags.string({ description: 'Only events on exactly this resource id, e.g. a scope id.' }),
    outcome: Flags.option({
      description: 'Only events with this outcome. Repeat the flag for several values.',
      options: ['success', 'failure'] as const,
      multiple: true,
    })(),
    'order-by': Flags.option({
      description: 'Sort order.',
      options: ['occurredAt asc', 'occurredAt desc'] as const,
    })(),
    'page-size': Flags.integer({ description: 'Events per page (default 50, max 200).' }),
    'page-token': Flags.string({ description: 'Opaque page token from a previous response.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const page = await mgmt.auditEvents.list({
      from: this.flags.from,
      to: this.flags.to,
      resource: this.flags.resource,
      outcome: this.flags.outcome,
      orderBy: this.flags['order-by'],
      pageSize: this.flags['page-size'],
      pageToken: this.flags['page-token'],
    })
    this.print(pageEnvelope(page), () => {
      const rows = page.items.map((event) => ({ ...event, actorName: event.actor.name }))
      const table = renderTable(rows, ['occurredAt', 'actorName', 'action', 'resource'])
      return page.hasNextPage() ? `${table}\n\nnext page token: ${page.nextPageToken}` : table
    })
  }
}
