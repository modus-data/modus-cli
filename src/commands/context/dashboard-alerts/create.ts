import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextDashboardAlertsCreate extends BaseCommand<typeof ContextDashboardAlertsCreate> {
  static description = "Create a dashboard alert."
  static examples = ["<%= config.bin %> context dashboard-alerts create PLACEHOLDER_DASHBOARD_ID --file request.json"]

  static args = {
    dashboardId: Args.string({ description: "Dashboard ID.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.dashboardAlerts.create>[1]
    const result = await mgmt.context.dashboardAlerts.create(this.args.dashboardId, request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
