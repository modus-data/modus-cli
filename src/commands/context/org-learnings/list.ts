import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextOrgLearningsList extends BaseCommand<typeof ContextOrgLearningsList> {
  static description = "List organization learnings."
  static examples = ["<%= config.bin %> context org-learnings list"]

  static flags = {
    ...BaseCommand.baseFlags,
    'page-token': Flags.string({ description: "Opaque page token from a previous response's `nextPageToken`. Omit for the first page." }),
    'page-size': Flags.integer({ description: "Max items per page. Defaults to 25. Must be between 1 and 200." }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      pageToken: this.flags["page-token"],
      pageSize: this.flags["page-size"],
    }
    const result = await mgmt.context.orgLearnings.list(options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
