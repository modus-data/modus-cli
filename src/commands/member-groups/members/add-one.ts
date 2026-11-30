import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class MemberGroupsAddOne extends BaseCommand<typeof MemberGroupsAddOne> {
  static description = 'Add one member to a group.'
  static examples = ['<%= config.bin %> member-groups members add-one GROUP_ID USER_ID']
  static args = {
    groupId: Args.string({ description: 'Member group ID.', required: true }),
    userId: Args.string({ description: 'Clerk user ID.', required: true }),
  }
  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.users.addGroupMember(this.args.groupId, this.args.userId)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
