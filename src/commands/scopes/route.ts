import { Args } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class ScopesRoute extends BaseCommand<typeof ScopesRoute> {
  static description = 'Choose a scope for a chat message.'
  static args = { message: Args.string({ description: 'Message to route.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const result = await client.scopes.route({ message: this.args.message })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
