import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
export default class ConnectionStartDiscovery extends BaseCommand<typeof ConnectionStartDiscovery> {
  static description = 'Start discovery for a connection.'
  static examples = ['<%= config.bin %> connections start-discovery CONNECTION_ID']
  static args = { id: Args.string({ required: true, description: 'Connection ID.' }) }
  static flags = { ...BaseCommand.baseFlags, 'integration-type': Flags.string({ description: 'Optional integration type.' }) }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.startDiscovery(this.args.id, { integrationType: this.flags['integration-type'] })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
