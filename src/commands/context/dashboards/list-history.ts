import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextDashboardsListHistory extends BaseCommand<typeof ContextDashboardsListHistory> {
  static description = "List dashboard history."
  static examples = ["<%= config.bin %> context dashboards list-history PLACEHOLDER_DASHBOARD_ID --kind \"published\""]

  static args = {
    dashboardId: Args.string({ description: "Dashboard id, as shown in the app URL.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    'kind': Flags.string({ description: "kind for this request.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      kind: this.flags["kind"],
    }
    const result = await mgmt.context.dashboards.listHistory(this.args.dashboardId, options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
