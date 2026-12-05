import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ScopesMcpConnectionsDiscover extends BaseCommand<typeof ScopesMcpConnectionsDiscover> {
  static description = 'Discover tools offered by an MCP server.'
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request body.' }), body: Flags.string({ description: "Read a JSON request body from stdin ('-')." }) }

  async run(): Promise<void> {
    const request = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.discoverMcpConnections(request as Parameters<typeof mgmt.scopes.discoverMcpConnections>[0])
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
