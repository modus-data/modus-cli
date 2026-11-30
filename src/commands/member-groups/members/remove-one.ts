import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class MemberGroupsRemoveOne extends BaseCommand<typeof MemberGroupsRemoveOne> {
  static description = 'Remove one member from a group.'
  static examples = ['<%= config.bin %> member-groups members remove-one GROUP_ID USER_ID']
  static args = {
    groupId: Args.string({ description: 'Member group ID.', required: true }),
    userId: Args.string({ description: 'Clerk user ID.', required: true }),
  }
  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.users.removeGroupMember(this.args.groupId, this.args.userId)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
