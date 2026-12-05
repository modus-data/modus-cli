import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
export default class ConnectionsPrepareApproval extends BaseCommand<typeof ConnectionsPrepareApproval> {
  static description = 'Prepare an approval recipient for a connection.'
  static examples = ['<%= config.bin %> connections prepare-approval CONNECTION_ID --email approver@example.com']
  static args = { id: Args.string({ required: true, description: 'Connection ID.' }) }
  static flags = { ...BaseCommand.baseFlags, email: Flags.string({ required: true, description: 'Approver email.' }) }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.prepareApprovalDelivery(this.args.id, this.flags.email)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
