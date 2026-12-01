import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class AuditEventsCount extends BaseCommand<typeof AuditEventsCount> {
  static description = "Count audit events."
  static examples = ["<%= config.bin %> audit-events count --from \"2026-11-30T12:00:00Z\" --to \"2026-11-30T12:00:00Z\""]

  static flags = {
    ...BaseCommand.baseFlags,
    'actor-id': Flags.string({ description: "Only events by any of these actor ids. Repeat the parameter for several values.", multiple: true }),
    'action': Flags.string({ description: "Only events with any of these exact actions, e.g. `scopes.deploy`. Repeat the parameter for several values.", multiple: true }),
    'resource': Flags.string({ description: "Only events on exactly this resource id." }),
    'actor-type': Flags.string({ description: "Only events by an actor of any of these types. Repeat the parameter for several values.", multiple: true }),
    'credential': Flags.string({ description: "Only events authenticated with any of these credentials. Repeat the parameter for several values.", multiple: true }),
    'client': Flags.string({ description: "Only events from any of these client kinds. Repeat the parameter for several values.", multiple: true }),
    outcome: Flags.option({
      description: 'Only events with this outcome. Repeat the flag for several values.',
      options: ['success', 'failure'] as const,
      multiple: true,
    })(),
    'from': Flags.string({ description: "Count events at or after this time (RFC 3339).", required: true }),
    'to': Flags.string({ description: "Count events before this time (RFC 3339); exclusive. At most 92 days after `from`.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      actorId: this.flags["actor-id"],
      action: this.flags["action"],
      resource: this.flags["resource"],
      actorType: this.flags["actor-type"],
      credential: this.flags["credential"],
      client: this.flags["client"],
      outcome: this.flags["outcome"],
      from: this.flags["from"],
      to: this.flags["to"],
    }
    const result = await mgmt.auditEvents.count(options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
