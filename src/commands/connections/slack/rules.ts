import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class SlackRules extends BaseCommand<typeof SlackRules> {
  static description = 'Get Slack connection rules.'
  static examples = ['<%= config.bin %> connections slack rules CONNECTION_ID']
  static args = { id: Args.string({ required: true, description: 'Connection ID.' }) }
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.getSlackRules(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
