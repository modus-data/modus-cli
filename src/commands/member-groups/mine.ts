import { BaseCommand } from '../../base-command.js'

export default class MemberGroupsMine extends BaseCommand<typeof MemberGroupsMine> {
  static description = "List the calling user's own member-group ids."
  static examples = ["<%= config.bin %> member-groups mine"]

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.users.listMyMemberGroupIds()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
