import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextDashboardAsk extends BaseCommand<typeof ContextDashboardAsk> {
  static description = 'Ask a read-only question about a dashboard or its selected tile.'
  static examples = [
    '<%= config.bin %> context dashboards ask PLACEHOLDER_DASHBOARD_ID --file question.json',
  ]
  static args = { dashboardId: Args.string({ description: 'Dashboard ID.', required: true }) }
  static flags = {
    ...BaseCommand.baseFlags,
    'element-id': Flags.string({ description: 'Selected dashboard tile ID.' }),
    file: Flags.string({ description: 'JSON request with a message and view filters.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
    json: Flags.boolean({ description: 'Emit structured run events.' }),
  }

  async run(): Promise<void> {
    const { runs } = (await this.modusClient()).workflows
    const { dashboardId } = this.args
    const { 'element-id': elementId } = this.flags
    const input = await readJsonBody(this.flags) as Parameters<typeof runs.askDashboard>[1]
    const stream = elementId ? runs.askDashboardElement(dashboardId, elementId, input) : runs.askDashboard(dashboardId, input)
    await this.printRunEvents(stream, this.flags.json)
  }
}
