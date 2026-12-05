import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class ConversationsListShared extends BaseCommand<typeof ConversationsListShared> {
  static description = 'List conversations shared with the authenticated user.'
  static examples = ['<%= config.bin %> conversations list-shared']
  static flags = { ...BaseCommand.baseFlags, 'page-token': Flags.string({ description: 'Token from the previous page.' }), 'page-size': Flags.integer({ description: 'Maximum results per page.' }) }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const result = await client.modus.conversations.listShared({ pageToken: this.flags['page-token'], pageSize: this.flags['page-size'] })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
