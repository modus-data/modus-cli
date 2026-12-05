import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class MemberGroupsMembersAdd extends BaseCommand<typeof MemberGroupsMembersAdd> {
  static description = "Add Clerk users to a member group."
  static examples = ["<%= config.bin %> member-groups members add PLACEHOLDER_GROUP_ID --file request.json"]

  static args = {
    groupId: Args.string({ description: "groupId for this request.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.users.addGroupMembers>[1]
    const result = await mgmt.users.addGroupMembers(this.args.groupId, request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
