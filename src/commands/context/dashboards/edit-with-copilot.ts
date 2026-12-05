import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextDashboardCopilot extends BaseCommand<typeof ContextDashboardCopilot> {
  static description = 'Edit a dashboard working copy with the copilot.'
  static examples = [
    '<%= config.bin %> context dashboards edit-with-copilot PLACEHOLDER_DASHBOARD_ID --confirm --file edit.json',
  ]
  static args = { dashboardId: Args.string({ description: 'Dashboard ID.', required: true }) }
  static flags = {
    ...BaseCommand.baseFlags,
    'element-id': Flags.string({ description: 'Selected dashboard element ID.' }),
    confirm: Flags.boolean({ description: 'Confirm changes to the dashboard working copy.' }),
    file: Flags.string({ description: 'JSON request with editing instructions.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
    json: Flags.boolean({ description: 'Emit structured run events.' }),
  }

  async run(): Promise<void> {
    if (!this.flags.confirm) this.error('Pass --confirm to let the copilot edit the working copy.')
    const { runs } = (await this.modusClient()).workflows
    const { dashboardId } = this.args
    const { 'element-id': elementId } = this.flags
    const input = await readJsonBody(this.flags) as Parameters<typeof runs.editDashboard>[1]
    const stream = elementId ? runs.editDashboardElement(dashboardId, elementId, input) : runs.editDashboard(dashboardId, input)
    await this.printRunEvents(stream, this.flags.json)
  }
}
