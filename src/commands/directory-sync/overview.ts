import { BaseCommand } from '../../base-command.js'
export default class DirectorySyncOverview extends BaseCommand<typeof DirectorySyncOverview> {
  static description = 'Get the directory synchronization overview.'
  static examples = ['<%= config.bin %> directory-sync overview']
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.directorySync.getOverview()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
