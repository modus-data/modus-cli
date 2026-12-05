import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'

export default class MemberGroupsUpdate extends BaseCommand<typeof MemberGroupsUpdate> {
  static description = "Update a member group."
  static examples = ["<%= config.bin %> member-groups update PLACEHOLDER_GROUP_ID --file request.json"]

  static args = {
    groupId: Args.string({ description: "groupId for this request.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    'update-mask': Flags.string({ description: "Comma-separated list of fields to update. Omit to update all provided fields." }),
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.users.updateMemberGroup>[1]
    const options = {
      updateMask: this.flags["update-mask"],
    }
    const result = await mgmt.users.updateMemberGroup(this.args.groupId, request, options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
