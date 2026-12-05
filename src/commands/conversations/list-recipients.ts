import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class ConversationsListRecipients extends BaseCommand<typeof ConversationsListRecipients> {
  static description = 'List users with access to a conversation.'
  static args = { threadId: Args.string({ description: 'Conversation thread ID.', required: true }) }
  static examples = ['<%= config.bin %> conversations list-recipients THREAD_ID']
  static flags = { ...BaseCommand.baseFlags, 'page-token': Flags.string({ description: 'Token from the previous page.' }), 'page-size': Flags.integer({ description: 'Maximum results per page.' }) }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const result = await client.modus.conversations.listRecipients(this.args.threadId, { pageToken: this.flags['page-token'], pageSize: this.flags['page-size'] })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
