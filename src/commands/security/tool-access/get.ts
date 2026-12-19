import { BaseCommand } from '../../../base-command.js'

export default class SecurityToolAccessGet extends BaseCommand<typeof SecurityToolAccessGet> {
  static description = 'Get organization tool exclusions, connected integrations, and published scope usage.'
  static examples = ['<%= config.bin %> security tool-access get']

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.security.getToolAccess()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
