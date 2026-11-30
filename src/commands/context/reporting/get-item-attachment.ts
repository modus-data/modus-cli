import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextReportingGetItemAttachment extends BaseCommand<typeof ContextReportingGetItemAttachment> {
  static description = "Get a Context item attachment."
  static examples = ["<%= config.bin %> context reporting get-item-attachment --uid \"7a3f9d2c-1111-4000-a000-000000000abc\" --s3-key \"notes/abc-123/content.md\""]

  static flags = {
    ...BaseCommand.baseFlags,
    'uid': Flags.string({ description: "UUID of the context item whose body this key holds.", required: true }),
    's3-key': Flags.string({ description: "Tenant-scoped S3 key (forwarded verbatim to the storage helper).", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      uid: this.flags["uid"],
      s3Key: this.flags["s3-key"],
    }
    const result = await mgmt.context.reporting.getItemAttachment(options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
