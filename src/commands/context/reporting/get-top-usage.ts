import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextReportingGetTopUsage extends BaseCommand<typeof ContextReportingGetTopUsage> {
  static description = "Get the most-used Context items."
  static examples = ["<%= config.bin %> context reporting get-top-usage --days \"7\""]

  static flags = {
    ...BaseCommand.baseFlags,
    'days': Flags.integer({ description: "days for this request.", required: true }),
    'limit': Flags.integer({ description: "limit for this request." }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      days: this.flags["days"],
      limit: this.flags["limit"],
    }
    const result = await mgmt.context.reporting.getTopUsage(options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
