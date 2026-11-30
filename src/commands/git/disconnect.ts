import { BaseCommand } from '../../base-command.js'

export default class GitDisconnect extends BaseCommand<typeof GitDisconnect> {
  static description = 'Disconnect the organization Git connection.'
  static examples = ['<%= config.bin %> git disconnect']
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.git.disconnect()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
