import { BaseCommand } from '../../base-command.js'

export default class DirectorySyncDisable extends BaseCommand<typeof DirectorySyncDisable> {
  static description = 'Disable the organization’s directory synchronization.'
  static examples = ['<%= config.bin %> directory-sync disable']
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.directorySync.disable()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
