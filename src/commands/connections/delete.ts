import { Args } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class ConnectionsDelete extends BaseCommand<typeof ConnectionsDelete> {
  static description = 'Delete a connection and start cleanup of its associated resources.'
  static examples = ['<%= config.bin %> connections delete CONNECTION_ID']
  static args = { id: Args.string({ required: true, description: 'Connection ID.' }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.delete(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
