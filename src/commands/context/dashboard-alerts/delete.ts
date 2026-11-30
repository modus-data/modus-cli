import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextDashboardAlertsDelete extends BaseCommand<typeof ContextDashboardAlertsDelete> {
  static description = "Delete a dashboard alert."
  static examples = ["<%= config.bin %> context dashboard-alerts delete PLACEHOLDER_DASHBOARD_ID 42"]

  static args = {
    dashboardId: Args.string({ description: "Dashboard ID.", required: true }),
    automationId: Args.integer({ description: "Workflow ID of the alert.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    await mgmt.context.dashboardAlerts.delete(this.args.dashboardId, this.args.automationId)
    this.print({ success: true }, () => "Delete a dashboard alert request completed.")
  }
}
