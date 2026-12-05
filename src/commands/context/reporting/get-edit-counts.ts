import { BaseCommand } from '../../../base-command.js'

export default class ContextReportingGetEditCounts extends BaseCommand<typeof ContextReportingGetEditCounts> {
  static description = "Get Context edit counts by editor."
  static examples = ["<%= config.bin %> context reporting get-edit-counts"]

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.context.reporting.getEditCounts()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
