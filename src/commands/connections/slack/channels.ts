import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class SlackChannels extends BaseCommand<typeof SlackChannels> {
  static description = 'List Slack channel selections.'
  static examples = ['<%= config.bin %> connections slack channels CONNECTION_ID --limit 50']
  static args = { id: Args.string({ required: true, description: 'Connection ID.' }) }
  static flags = { ...BaseCommand.baseFlags, search: Flags.string(), offset: Flags.integer(), limit: Flags.integer() }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.listSlackChannels(this.args.id, { searchQuery: this.flags.search, offset: this.flags.offset, limit: this.flags.limit })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
