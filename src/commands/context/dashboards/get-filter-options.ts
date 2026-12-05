import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextDashboardsGetFilterOptions extends BaseCommand<typeof ContextDashboardsGetFilterOptions> {
  static description = "Get options for a dashboard filter."
  static examples = ["<%= config.bin %> context dashboards get-filter-options PLACEHOLDER_DASHBOARD_ID PLACEHOLDER_FILTER_ID --file request.json"]

  static args = {
    dashboardId: Args.string({ description: "Dashboard id, as shown in the app URL.", required: true }),
    filterId: Args.string({ description: "Dashboard filter ID.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.dashboards.getFilterOptions>[2]
    const result = await mgmt.context.dashboards.getFilterOptions(this.args.dashboardId, this.args.filterId, request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
