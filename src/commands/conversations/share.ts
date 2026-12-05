import { Args } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class ConversationsShare extends BaseCommand<typeof ConversationsShare> {
  static description = 'Share a conversation with an organization member.'
  static args = {
    threadId: Args.string({ description: 'Conversation thread ID.', required: true }),
    userId: Args.string({ description: 'Organization member user ID.', required: true }),
    title: Args.string({ description: 'Title displayed in recipient history.', required: true }),
  }
  static examples = ['<%= config.bin %> conversations share THREAD_ID USER_ID "Quarterly review"']
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const client = await this.modusClient()
    await client.modus.conversations.share(this.args.threadId, this.args.userId, { title: this.args.title })
    this.print({ shared: true }, () => 'Conversation shared.')
  }
}
