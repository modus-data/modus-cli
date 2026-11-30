import { BaseCommand } from '../../base-command.js'

export default class GitSyncState extends BaseCommand<typeof GitSyncState> {
  static description = 'Get the organization Git sync state.'
  static examples = ['<%= config.bin %> git sync-state']
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.git.listSyncState()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
