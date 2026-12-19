import { Args } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class WorkflowEvents extends BaseCommand<typeof WorkflowEvents> {
  static description = 'List the workflow events and filters a platform supports.'
  static examples = ['<%= config.bin %> connections workflow-events PLATFORM']
  static args = { platform: Args.string({ required: true, description: 'Platform key.' }) }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.listWorkflowEvents({ platform: this.args.platform })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
