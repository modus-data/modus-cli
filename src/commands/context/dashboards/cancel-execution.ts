import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextDashboardsCancelExecution extends BaseCommand<typeof ContextDashboardsCancelExecution> {
  static description = "Cancel a dashboard tile query."
  static examples = ["<%= config.bin %> context dashboards cancel-execution PLACEHOLDER_DASHBOARD_ID PLACEHOLDER_EXECUTION_ID"]

  static args = {
    dashboardId: Args.string({ description: "Dashboard id, as shown in the app URL.", required: true }),
    executionId: Args.string({ description: "Execution ID supplied when running the query.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.context.dashboards.cancelExecution(this.args.dashboardId, this.args.executionId)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
