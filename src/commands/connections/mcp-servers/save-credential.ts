import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class SaveMcpServerCredential extends BaseCommand<typeof SaveMcpServerCredential> {
  static description = 'Save your personal credential for an MCP server connection.'
  static examples = ['<%= config.bin %> connections mcp-servers save-credential CONNECTION_ID --file request.json']
  static args = { connectionId: Args.string({ required: true, description: 'Saved connection UUID.' }) }
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const request = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const result = await management.connections.saveMcpServerCredential(this.args.connectionId, request as Parameters<typeof management.connections.saveMcpServerCredential>[1])
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
