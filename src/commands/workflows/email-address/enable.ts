import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class WorkflowsEmailAddressEnable extends BaseCommand<typeof WorkflowsEmailAddressEnable> {
  static description = 'Enable the existing address of a deployed email-triggered workflow.'
  static examples = ['<%= config.bin %> workflows email-address enable 42']
  static args = { id: Args.string({ description: 'Workflow id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const address = await management.workflows.enableEmailAddress(this.args.id)
    this.print(address, () => JSON.stringify(address, null, 2))
  }
}
