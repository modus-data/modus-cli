import { Args } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
export default class ConnectionsProbe extends BaseCommand<typeof ConnectionsProbe> {
  static description = 'Probe the health of a connection.'
  static examples = ['<%= config.bin %> connections probe CONNECTION_ID']
  static args = { id: Args.string({ required: true, description: 'Connection ID.' }) }
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.probe(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
