import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class AuditEventsFacets extends BaseCommand<typeof AuditEventsFacets> {
  static description = "List audit event filter values."
  static examples = ["<%= config.bin %> audit-events facets --from \"2026-11-30T12:00:00Z\" --to \"2026-11-30T12:00:00Z\""]

  static flags = {
    ...BaseCommand.baseFlags,
    'from': Flags.string({ description: "Read values from events at or after this time (RFC 3339).", required: true }),
    'to': Flags.string({ description: "Read values from events before this time (RFC 3339); exclusive.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      from: this.flags["from"],
      to: this.flags["to"],
    }
    const result = await mgmt.auditEvents.listFacets(options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
