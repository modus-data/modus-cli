import { BaseCommand } from '../../../base-command.js'

export default class McpServersList extends BaseCommand<typeof McpServersList> {
  static description = 'List MCP server connections.'
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.connections.listMcpServers()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
