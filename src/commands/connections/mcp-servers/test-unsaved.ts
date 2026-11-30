import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class McpServersTestUnsaved extends BaseCommand<typeof McpServersTestUnsaved> {
  static description = 'Test unsaved MCP server connections.'
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request body.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const request = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const mgmt = await this.modusManagement()
    const result = await mgmt.connections.testUnsavedMcpServer(request as Parameters<typeof mgmt.connections.testUnsavedMcpServer>[0])
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
