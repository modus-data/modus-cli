import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesConversationsFile extends BaseCommand<typeof ScopesConversationsFile> {
  static description = 'Get a conversation file as base64.'
  static args = { id: Args.string({ description: 'Scope id.', required: true }), threadId: Args.string({ description: 'Thread id.', required: true }), filePath: Args.string({ description: 'File path.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const result = await client.scopes.conversations(this.args.id).file(this.args.threadId, this.args.filePath)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
