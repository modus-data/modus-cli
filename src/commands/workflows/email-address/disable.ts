import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class WorkflowsEmailAddressDisable extends BaseCommand<typeof WorkflowsEmailAddressDisable> {
  static description = 'Disable a workflow email address so incoming mail is dropped.'
  static examples = ['<%= config.bin %> workflows email-address disable 42']
  static args = { id: Args.string({ description: 'Workflow id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const address = await management.workflows.disableEmailAddress(this.args.id)
    this.print(address, () => JSON.stringify(address, null, 2))
  }
}
