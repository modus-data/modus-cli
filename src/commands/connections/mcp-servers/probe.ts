import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class McpServersProbe extends BaseCommand<typeof McpServersProbe> {
  static description = 'Probe MCP server connections.'
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request body.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const request = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const mgmt = await this.modusManagement()
    const result = await mgmt.connections.probeMcpServer(request as Parameters<typeof mgmt.connections.probeMcpServer>[0])
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
