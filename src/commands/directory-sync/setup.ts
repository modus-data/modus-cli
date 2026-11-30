import { BaseCommand } from '../../base-command.js'

export default class DirectorySyncSetup extends BaseCommand<typeof DirectorySyncSetup> {
  static description = 'Get the Google Workspace directory delegation setup details.'
  static examples = ['<%= config.bin %> directory-sync setup']
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.directorySync.getSetup()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
