import { BaseCommand } from '../../base-command.js'

export default class SecuritySummary extends BaseCommand<typeof SecuritySummary> {
  static description = "Get DLP sensitivity summary."
  static examples = ["<%= config.bin %> security summary"]

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.security.getSummary()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
