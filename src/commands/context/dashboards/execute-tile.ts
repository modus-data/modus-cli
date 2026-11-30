import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextDashboardsExecuteTile extends BaseCommand<typeof ContextDashboardsExecuteTile> {
  static description = "Run a dashboard tile."
  static examples = ["<%= config.bin %> context dashboards execute-tile PLACEHOLDER_DASHBOARD_ID --file request.json"]

  static args = {
    dashboardId: Args.string({ description: "Dashboard id, as shown in the app URL.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.dashboards.executeTile>[1]
    const result = await mgmt.context.dashboards.executeTile(this.args.dashboardId, request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
