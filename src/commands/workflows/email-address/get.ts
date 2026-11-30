import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class WorkflowsEmailAddressGet extends BaseCommand<typeof WorkflowsEmailAddressGet> {
  static description = 'Get the inbound address of a workflow you manage.'
  static examples = ['<%= config.bin %> workflows email-address get 42']
  static args = { id: Args.string({ description: 'Workflow id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const address = await management.workflows.getEmailAddress(this.args.id)
    this.print(address, () => JSON.stringify(address, null, 2))
  }
}
