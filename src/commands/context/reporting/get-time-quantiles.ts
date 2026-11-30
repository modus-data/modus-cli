import { BaseCommand } from '../../../base-command.js'

export default class ContextReportingGetTimeQuantiles extends BaseCommand<typeof ContextReportingGetTimeQuantiles> {
  static description = "Get Context update-age quantiles."
  static examples = ["<%= config.bin %> context reporting get-time-quantiles"]

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.context.reporting.getTimeQuantiles()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
