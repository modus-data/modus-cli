import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesConversationsSearch extends BaseCommand<typeof ScopesConversationsSearch> {
  static description = 'Search conversations in a scope.'
  static args = { id: Args.string({ description: 'Scope id.', required: true }), query: Args.string({ description: 'Search query.', required: true }) }
  static flags = { ...BaseCommand.baseFlags, limit: Flags.integer({ description: 'Maximum matches per level.' }) }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const result = await client.scopes.conversations(this.args.id).search({ q: this.args.query, limitPerLevel: this.flags.limit })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
