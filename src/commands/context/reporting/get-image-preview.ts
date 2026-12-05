import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextReportingGetImagePreview extends BaseCommand<typeof ContextReportingGetImagePreview> {
  static description = "Get a Context item image preview URL."
  static examples = ["<%= config.bin %> context reporting get-image-preview PLACEHOLDER_UID"]

  static args = {
    uid: Args.string({ description: "Context item ID.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.context.reporting.getImagePreview(this.args.uid)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
