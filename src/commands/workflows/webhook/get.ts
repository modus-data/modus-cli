import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class WorkflowsWebhookGet extends BaseCommand<typeof WorkflowsWebhookGet> {
  static description = "Read the webhook status and endpoint for a workflow you manage."
  static examples = ['<%= config.bin %> workflows webhook get 42']
  static args = { id: Args.string({ description: 'Workflow id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.workflows.getWebhook(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
