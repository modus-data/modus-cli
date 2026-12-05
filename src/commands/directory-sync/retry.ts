import { BaseCommand } from '../../base-command.js'

export default class DirectorySyncRetry extends BaseCommand<typeof DirectorySyncRetry> {
  static description = 'Retry the directory catalog synchronization.'
  static examples = ['<%= config.bin %> directory-sync retry']
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.directorySync.retry()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
