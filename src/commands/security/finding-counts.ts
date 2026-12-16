import { BaseCommand } from '../../base-command.js'

export default class SecurityFindingCounts extends BaseCommand<typeof SecurityFindingCounts> {
  static description = "Count sensitive and flagged items after applying organization overrides."
  static examples = ["<%= config.bin %> security finding-counts"]

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.security.getFindingCounts()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
