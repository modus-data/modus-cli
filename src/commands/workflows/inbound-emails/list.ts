import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class WorkflowsInboundEmailsList extends BaseCommand<typeof WorkflowsInboundEmailsList> {
  static description = "List the emails a workflow's email trigger received."
  static examples = ["<%= config.bin %> workflows inbound-emails list 42"]

  static args = {
    id: Args.integer({ description: "Numeric workflow id.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    'page-token': Flags.string({ description: "Opaque page token from a previous response's `nextPageToken`. Omit for the first page." }),
    'page-size': Flags.integer({ description: "Max emails per page. Defaults to 10." }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      pageToken: this.flags["page-token"],
      pageSize: this.flags["page-size"],
    }
    const result = await mgmt.workflows.listInboundEmails(this.args.id, options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
