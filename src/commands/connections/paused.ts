import { BaseCommand } from '../../base-command.js'
export default class ConnectionsPaused extends BaseCommand<typeof ConnectionsPaused> {
  static description = 'List paused connections available to you.'
  static examples = ['<%= config.bin %> connections paused']
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.listPaused()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
