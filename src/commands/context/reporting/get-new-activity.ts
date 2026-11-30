import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextReportingGetNewActivity extends BaseCommand<typeof ContextReportingGetNewActivity> {
  static description = "Get recent Context activity."
  static examples = ["<%= config.bin %> context reporting get-new-activity --days \"7\""]

  static flags = {
    ...BaseCommand.baseFlags,
    'days': Flags.integer({ description: "days for this request.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      days: this.flags["days"],
    }
    const result = await mgmt.context.reporting.getNewActivity(options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
