import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class SlackRefresh extends BaseCommand<typeof SlackRefresh> {
  static description = 'Refresh Slack channel selections.'
  static examples = ['<%= config.bin %> connections slack refresh CONNECTION_ID']
  static args = { id: Args.string({ required: true, description: 'Connection ID.' }) }
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.refreshSlackChannels(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
