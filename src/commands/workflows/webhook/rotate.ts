import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class WorkflowsWebhookRotate extends BaseCommand<typeof WorkflowsWebhookRotate> {
  static description = "Generate a webhook secret, replacing the previous credential. Save the returned secret securely; it is shown only once."
  static examples = ['<%= config.bin %> workflows webhook rotate 42']
  static args = { id: Args.string({ description: 'Workflow id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.workflows.rotateWebhook(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
