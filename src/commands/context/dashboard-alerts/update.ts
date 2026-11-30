import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextDashboardAlertsUpdate extends BaseCommand<typeof ContextDashboardAlertsUpdate> {
  static description = "Update a dashboard alert."
  static examples = ["<%= config.bin %> context dashboard-alerts update PLACEHOLDER_DASHBOARD_ID 42 --file request.json"]

  static args = {
    dashboardId: Args.string({ description: "Dashboard ID.", required: true }),
    automationId: Args.integer({ description: "Workflow ID of the alert.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.dashboardAlerts.update>[2]
    const result = await mgmt.context.dashboardAlerts.update(this.args.dashboardId, this.args.automationId, request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
