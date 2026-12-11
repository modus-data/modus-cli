import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class RemoveAuthentication extends BaseCommand<typeof RemoveAuthentication> {
  static description = 'Remove an authentication method. Removing a required method also deletes the connection.'
  static examples = ['<%= config.bin %> connections auths remove CONNECTION_ID AUTH_ID']
  static args = { connectionId: Args.string({ required: true, description: 'Saved connection UUID.' }), authId: Args.string({ required: true, description: 'Authentication UUID.' }) }
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.removeAuthentication(this.args.connectionId, this.args.authId)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
