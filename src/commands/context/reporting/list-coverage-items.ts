import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextReportingListCoverageItems extends BaseCommand<typeof ContextReportingListCoverageItems> {
  static description = "List items for a Context coverage node."
  static examples = ["<%= config.bin %> context reporting list-coverage-items PLACEHOLDER_NODE_ID --connection-id \"connection-id\" --context-type \"CONTEXT_TYPE\" --child-identity-field \"child-identity-field\""]

  static args = {
    nodeId: Args.string({ description: "Opaque coverage-node identifier used for URL grouping.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    'connection-id': Flags.string({ description: "Connection id the coverage report is rooted at.", required: true }),
    'context-type': Flags.string({ description: "Context type the coverage row belongs to.", required: true }),
    'child-identity-field': Flags.string({ description: "Field on the child object that identifies the row (e.g. `Id`, `email`).", required: true }),
    'mode': Flags.string({ description: "Mode: `existing` (default), `missing`, `stale`, or `errored`." }),
    'top-level-object-type-id': Flags.string({ description: "Top-level object-type id (when applicable)." }),
    'cursor': Flags.string({ description: "Opaque cursor for the next page." }),
    'limit': Flags.integer({ description: "Max items per page." }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      connectionId: this.flags["connection-id"],
      contextType: this.flags["context-type"],
      childIdentityField: this.flags["child-identity-field"],
      mode: this.flags["mode"],
      topLevelObjectTypeId: this.flags["top-level-object-type-id"],
      cursor: this.flags["cursor"],
      limit: this.flags["limit"],
    }
    const result = await mgmt.context.reporting.listCoverageItems(this.args.nodeId, options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
