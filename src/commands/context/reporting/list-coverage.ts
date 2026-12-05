import { BaseCommand } from '../../../base-command.js'

export default class ContextReportingListCoverage extends BaseCommand<typeof ContextReportingListCoverage> {
  static description = "List Context coverage reports."
  static examples = ["<%= config.bin %> context reporting list-coverage"]

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.context.reporting.listCoverage()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
