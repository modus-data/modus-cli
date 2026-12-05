import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
export default class IntegrationAccountDisconnect extends BaseCommand<typeof IntegrationAccountDisconnect> {
  static description = 'Disconnect an integration account.'
  static examples = ['<%= config.bin %> connections apps disconnect ACCOUNT_ID']
  static args = { accountId: Args.string({ required: true, description: 'Integration account ID.' }) }
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.disconnectAccount(this.args.accountId)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
