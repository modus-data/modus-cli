import { Args } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
export default class ConnectionAccess extends BaseCommand<typeof ConnectionAccess> {
  static description = "Get the group access of a connection: each group's `use` (reach it through scopes) and `manage` (edit it and wire it into scopes) grants."
  static examples = ['<%= config.bin %> connections access CONNECTION_ID']
  static args = { id: Args.string({ required: true, description: 'Connection ID.' }) }
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.getAccess(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
