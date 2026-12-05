import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class McpServersRefreshTools extends BaseCommand<typeof McpServersRefreshTools> {
  static description = 'Refresh tools MCP server connections.'
  static args = { id: Args.string({ description: 'MCP server connection id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.connections.refreshMcpServerTools(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
