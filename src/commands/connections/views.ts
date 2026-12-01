import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
export default class ConnectionViews extends BaseCommand<typeof ConnectionViews> {
  static description = 'List connection views. `accessDenied` says you have no Use on a connection; `canManage` says you hold Manage on it.'
  static examples = ['<%= config.bin %> connections views --limit 20']
  static flags = { ...BaseCommand.baseFlags, limit: Flags.integer(), operation: Flags.string(), 'include-disabled': Flags.boolean() }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.listViews({ limit: this.flags.limit, operation: this.flags.operation, includeDisabled: this.flags['include-disabled'] })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
