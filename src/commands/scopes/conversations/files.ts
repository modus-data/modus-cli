import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesConversationsFiles extends BaseCommand<typeof ScopesConversationsFiles> {
  static description = 'List files attached to a conversation.'
  static args = { id: Args.string({ description: 'Scope id.', required: true }), threadId: Args.string({ description: 'Thread id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const result = await client.scopes.conversations(this.args.id).files(this.args.threadId)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
