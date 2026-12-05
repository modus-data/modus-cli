import { Args } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class ConversationsRevokeShare extends BaseCommand<typeof ConversationsRevokeShare> {
  static description = 'Revoke an organization member’s access to a shared conversation.'
  static args = {
    threadId: Args.string({ description: 'Conversation thread ID.', required: true }),
    userId: Args.string({ description: 'Organization member user ID.', required: true }),
  }
  static examples = ['<%= config.bin %> conversations revoke-share THREAD_ID USER_ID']
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const client = await this.modusClient()
    await client.modus.conversations.revokeShare(this.args.threadId, this.args.userId)
    this.print({ revoked: true }, () => 'Conversation access revoked.')
  }
}
