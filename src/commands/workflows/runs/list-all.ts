import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class WorkflowsRunsListAll extends BaseCommand<typeof WorkflowsRunsListAll> {
  static description = "List recent runs across the workflows the caller may use."
  static examples = ["<%= config.bin %> workflows runs list-all"]

  static flags = {
    ...BaseCommand.baseFlags,
    'status': Flags.string({ description: "Filter by run status (running / awaiting_human / completed / error / cancelled / all_executions)." }),
    'timeframe': Flags.string({ description: "Filter by run timeframe (e.g. last_hour / last_day / last_week)." }),
    'approval-scope': Flags.string({ description: "Approval scope filter (mine / all). Only meaningful with `status=awaiting_human`." }),
    'search': Flags.string({ description: "Case-insensitive substring filter on the parent workflow name." }),
    'page-size': Flags.integer({ description: "Max items per page. Defaults to 25. Must be between 1 and 100." }),
    'page-token': Flags.string({ description: "Opaque page token from a previous response's `nextPageToken`. Omit for the first page." }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      status: this.flags["status"],
      timeframe: this.flags["timeframe"],
      approvalScope: this.flags["approval-scope"],
      search: this.flags["search"],
      pageSize: this.flags["page-size"],
      pageToken: this.flags["page-token"],
    }
    const result = await mgmt.workflows.listAllRuns(options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
