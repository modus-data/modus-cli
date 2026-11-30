import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextOrgLearningsDelete extends BaseCommand<typeof ContextOrgLearningsDelete> {
  static description = "Delete an organization learning."
  static examples = ["<%= config.bin %> context org-learnings delete PLACEHOLDER_UID"]

  static args = {
    uid: Args.string({ description: "Organization learning ID.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.context.orgLearnings.delete(this.args.uid)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
