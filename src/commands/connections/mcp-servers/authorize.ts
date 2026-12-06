import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class StartMcpServerAuthorization extends BaseCommand<typeof StartMcpServerAuthorization> {
  static description = 'Get the authorization URL for a personal MCP server connection.'
  static examples = ['<%= config.bin %> connections mcp-servers authorize CONNECTION_ID']
  static args = { connectionId: Args.string({ required: true, description: 'Saved connection UUID.' }) }
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.startMcpServerAuthorization(this.args.connectionId)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
