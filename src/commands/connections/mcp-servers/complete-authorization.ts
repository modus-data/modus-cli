import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class CompleteMcpServerAuthorization extends BaseCommand<typeof CompleteMcpServerAuthorization> {
  static description = 'Complete a pending MCP server authorization using the provider callback.'
  static examples = ['<%= config.bin %> connections mcp-servers complete-authorization --file request.json']
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const request = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const result = await management.connections.completeMcpServerAuthorization(request as Parameters<typeof management.connections.completeMcpServerAuthorization>[0])
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
