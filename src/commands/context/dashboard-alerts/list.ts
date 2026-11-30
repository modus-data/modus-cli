import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextDashboardAlertsList extends BaseCommand<typeof ContextDashboardAlertsList> {
  static description = "List dashboard alerts."
  static examples = ["<%= config.bin %> context dashboard-alerts list PLACEHOLDER_DASHBOARD_ID"]

  static args = {
    dashboardId: Args.string({ description: "Dashboard ID.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.context.dashboardAlerts.list(this.args.dashboardId)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
