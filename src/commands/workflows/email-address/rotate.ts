import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class WorkflowsEmailAddressRotate extends BaseCommand<typeof WorkflowsEmailAddressRotate> {
  static description = 'Replace the inbound address of a workflow you manage. The previous address accepts mail for seven days.'
  static examples = ['<%= config.bin %> workflows email-address rotate 42']
  static args = { id: Args.string({ description: 'Workflow id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const address = await management.workflows.rotateEmailAddress(this.args.id)
    this.print(address, () => JSON.stringify(address, null, 2))
  }
}
