import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesMcpConnectionsGet extends BaseCommand<typeof ScopesMcpConnectionsGet> {
  static description = 'Get an MCP connection attached to a scope.'
  static args = {
    id: Args.string({ description: 'Scope id.', required: true }),
    connectionId: Args.string({ description: 'Connection id.', required: true }),
  }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.getMcpConnection(this.args.id, this.args.connectionId)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
