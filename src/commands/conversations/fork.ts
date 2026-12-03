import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class ConversationsFork extends BaseCommand<typeof ConversationsFork> {
  static description = 'Start a private conversation from a message in your own or a shared conversation.'
  static args = {
    threadId: Args.string({ description: 'Source conversation thread ID.', required: true }),
    messageId: Args.string({ description: 'Fork point: assistant messages are copied; user messages are returned as an unsent draft.', required: true }),
  }
  static examples = ['<%= config.bin %> conversations fork THREAD_ID MESSAGE_ID', '<%= config.bin %> conversations fork THREAD_ID USER_MESSAGE_ID --include-reply']
  static flags = {
    ...BaseCommand.baseFlags,
    'include-reply': Flags.boolean({ description: 'Also copy the reply following the selected user message.', default: false }),
  }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const result = await client.modus.conversations.fork(this.args.threadId, {
      messageId: this.args.messageId,
      includeReply: this.flags['include-reply'],
    })
    this.print(result, () => `Created conversation ${result.threadId}${result.draftText !== undefined ? `\nDraft: ${result.draftText}` : ''}`)
  }
}
