import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
export default class IntegrationAppActions extends BaseCommand<typeof IntegrationAppActions> {
  static description = 'List actions for an integration app.'
  static examples = ['<%= config.bin %> connections apps actions example']
  static args = { slug: Args.string({ required: true, description: 'App slug.' }) }
  static flags = { ...BaseCommand.baseFlags, q: Flags.string(), after: Flags.string({ description: 'Forward cursor.' }), before: Flags.string({ description: 'Backward cursor.' }), limit: Flags.integer({ description: 'Maximum number of results.' }) }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.listAppActions(this.args.slug, { q: this.flags.q, after: this.flags.after, before: this.flags.before, limit: this.flags.limit })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
