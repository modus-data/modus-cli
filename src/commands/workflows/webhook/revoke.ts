import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class WorkflowsWebhookRevoke extends BaseCommand<typeof WorkflowsWebhookRevoke> {
  static description = "Revoke the workflow webhook credential. New events are rejected until you generate another secret."
  static examples = ['<%= config.bin %> workflows webhook revoke 42']
  static args = { id: Args.string({ description: 'Workflow id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    await management.workflows.revokeWebhook(this.args.id)
    const result = { revoked: true }
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
