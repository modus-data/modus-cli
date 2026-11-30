import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextDashboardAlertsListRecipients extends BaseCommand<typeof ContextDashboardAlertsListRecipients> {
  static description = "List eligible dashboard alert recipients."
  static examples = ["<%= config.bin %> context dashboard-alerts list-recipients PLACEHOLDER_DASHBOARD_ID"]

  static args = {
    dashboardId: Args.string({ description: "Dashboard ID.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    'q': Flags.string({ description: "q for this request." }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      q: this.flags["q"],
    }
    const result = await mgmt.context.dashboardAlerts.listRecipients(this.args.dashboardId, options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
