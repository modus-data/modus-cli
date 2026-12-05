import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class WorkflowsEmailAddressRevokePrevious extends BaseCommand<typeof WorkflowsEmailAddressRevokePrevious> {
  static description = 'Stop accepting mail at the previous address before its grace period ends.'
  static examples = ['<%= config.bin %> workflows email-address revoke-previous 42']
  static args = { id: Args.string({ description: 'Workflow id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const address = await management.workflows.revokePreviousEmailAddress(this.args.id)
    this.print(address, () => JSON.stringify(address, null, 2))
  }
}
