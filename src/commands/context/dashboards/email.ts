import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextDashboardsEmail extends BaseCommand<typeof ContextDashboardsEmail> {
  static description = "Email a published dashboard link."
  static examples = ["<%= config.bin %> context dashboards email PLACEHOLDER_DASHBOARD_ID --file request.json"]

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
    const request = input as Parameters<typeof mgmt.context.dashboards.email>[1]
    await mgmt.context.dashboards.email(this.args.dashboardId, request)
    this.print({ success: true }, () => "Email a published dashboard link request completed.")
  }
}
