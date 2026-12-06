import { BaseCommand } from '../../../base-command.js'

export default class StartAppAuthorization extends BaseCommand<typeof StartAppAuthorization> {
  static description = 'Get a hosted link to authorize an integration app.'
  static examples = ['<%= config.bin %> connections apps connect']
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.startAppAuthorization()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
