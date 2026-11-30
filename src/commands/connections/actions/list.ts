import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
export default class ConnectionActionsList extends BaseCommand<typeof ConnectionActionsList> {
  static description = 'List actions available for a platform or connection.'
  static examples = ['<%= config.bin %> connections actions list PLATFORM']
  static args = { platform: Args.string({ required: true, description: 'Platform key.' }) }
  static flags = { ...BaseCommand.baseFlags, 'connection-mode': Flags.string(), 'connection-id': Flags.string() }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.listActions(this.args.platform, { connectionMode: this.flags['connection-mode'], connectionId: this.flags['connection-id'] })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
