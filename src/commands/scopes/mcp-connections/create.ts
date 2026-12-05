import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ScopesMcpConnectionsCreate extends BaseCommand<typeof ScopesMcpConnectionsCreate> {
  static description = 'Create an MCP connection for a scope.'
  static args = { id: Args.string({ description: 'Scope id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request body.' }), body: Flags.string({ description: "Read a JSON request body from stdin ('-')." }) }

  async run(): Promise<void> {
    const request = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.createMcpConnection(this.args.id, request as Parameters<typeof mgmt.scopes.createMcpConnection>[1])
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
