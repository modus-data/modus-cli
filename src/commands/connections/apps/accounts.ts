import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
export default class IntegrationAccounts extends BaseCommand<typeof IntegrationAccounts> {
  static description = 'List connected integration accounts.'
  static flags = { ...BaseCommand.baseFlags, app: Flags.string(), 'oauth-app-id': Flags.string(), after: Flags.string(), before: Flags.string(), limit: Flags.integer() }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.listAccountSummaries({ app: this.flags.app, oauthAppId: this.flags['oauth-app-id'], after: this.flags.after, before: this.flags.before, limit: this.flags.limit })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
