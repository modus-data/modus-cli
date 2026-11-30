import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesConversationsRename extends BaseCommand<typeof ScopesConversationsRename> {
  static description = 'Rename a conversation thread.'
  static args = { id: Args.string({ description: 'Scope id.', required: true }), threadId: Args.string({ description: 'Thread id.', required: true }), title: Args.string({ description: 'New title.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const result = await client.scopes.conversations(this.args.id).rename(this.args.threadId, { title: this.args.title })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
