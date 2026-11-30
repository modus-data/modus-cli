import { Args } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class MemberGroupsDelete extends BaseCommand<typeof MemberGroupsDelete> {
  static description = "Delete a member group."
  static examples = ["<%= config.bin %> member-groups delete PLACEHOLDER_GROUP_ID"]

  static args = {
    groupId: Args.string({ description: "groupId for this request.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.users.deleteMemberGroup(this.args.groupId)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
