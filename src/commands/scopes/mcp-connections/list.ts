import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesMcpConnectionsList extends BaseCommand<typeof ScopesMcpConnectionsList> {
  static description = 'List MCP connections for a scope.'
  static args = { id: Args.string({ description: 'Scope id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.listMcpConnections(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
