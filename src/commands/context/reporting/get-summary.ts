import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextReportingGetSummary extends BaseCommand<typeof ContextReportingGetSummary> {
  static description = "Get the Context dashboard summary."
  static examples = ["<%= config.bin %> context reporting get-summary"]

  static flags = {
    ...BaseCommand.baseFlags,
    'include-sunburst-buckets': Flags.boolean({ description: "When true, includes the raw sunburst bucket array in the response. Defaults to false.", allowNo: true }),
    'section': Flags.string({ description: "Returns only one independently rendered dashboard section." }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      includeSunburstBuckets: this.flags["include-sunburst-buckets"],
      section: this.flags["section"],
    }
    const result = await mgmt.context.reporting.getSummary(options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
