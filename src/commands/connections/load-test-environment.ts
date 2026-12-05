import { BaseCommand } from '../../base-command.js'
export default class ConnectionsLoadTestEnvironment extends BaseCommand<typeof ConnectionsLoadTestEnvironment> {
  static description = 'Load the test environment dataset.'
  static examples = ['<%= config.bin %> connections load-test-environment']
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.loadTestEnvironment()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
