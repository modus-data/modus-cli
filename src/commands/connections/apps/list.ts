import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
export default class IntegrationAppsList extends BaseCommand<typeof IntegrationAppsList> {
  static description = 'List integration apps.'
  static examples = ['<%= config.bin %> connections apps list --search example']
  static flags = { ...BaseCommand.baseFlags, search: Flags.string(), after: Flags.string({ description: 'Forward cursor.' }), before: Flags.string({ description: 'Backward cursor.' }), limit: Flags.integer({ description: 'Maximum number of results.' }) }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.listApps({ search: this.flags.search, after: this.flags.after, before: this.flags.before, limit: this.flags.limit })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
