import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class CreateMcpServer extends BaseCommand<typeof CreateMcpServer> {
  static description = 'Create an MCP server connection with its URL and authentication configuration.'
  static examples = ['<%= config.bin %> connections mcp-servers create --file request.json']
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const request = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const result = await management.connections.createMcpServer(request as Parameters<typeof management.connections.createMcpServer>[0])
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
