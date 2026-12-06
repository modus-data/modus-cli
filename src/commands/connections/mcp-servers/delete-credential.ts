import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class DeleteMcpServerCredential extends BaseCommand<typeof DeleteMcpServerCredential> {
  static description = 'Remove your personal credential from an MCP server connection.'
  static examples = ['<%= config.bin %> connections mcp-servers delete-credential CONNECTION_ID']
  static args = { connectionId: Args.string({ required: true, description: 'Saved connection UUID.' }) }
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.deleteMcpServerCredential(this.args.connectionId)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
