import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesConversationsDelete extends BaseCommand<typeof ScopesConversationsDelete> {
  static description = 'Delete a conversation thread.'
  static args = { id: Args.string({ description: 'Scope id.', required: true }), threadId: Args.string({ description: 'Thread id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const client = await this.modusClient()
    await client.scopes.conversations(this.args.id).delete(this.args.threadId)
    this.print({ deleted: true, threadId: this.args.threadId }, () => `Deleted conversation ${this.args.threadId}.`)
  }
}
