import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ReconnectAuthentication extends BaseCommand<typeof ReconnectAuthentication> {
  static description = 'Reconnect an additional authentication method on a saved connection.'
  static examples = ['<%= config.bin %> connections auths reconnect CONNECTION_ID METHOD']
  static args = { connectionId: Args.string({ required: true, description: 'Saved connection UUID.' }), method: Args.string({ required: true, description: 'Authentication method name from setup requirements.' }) }
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.reconnectAuthentication(this.args.connectionId, this.args.method)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
