import { BaseCommand } from '../../base-command.js'

export default class GitStatus extends BaseCommand<typeof GitStatus> {
  static description = 'Get the organization Git connection status.'
  static examples = ['<%= config.bin %> git status']
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.git.getStatus()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
