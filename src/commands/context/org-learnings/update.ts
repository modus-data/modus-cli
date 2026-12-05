import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextOrgLearningsUpdate extends BaseCommand<typeof ContextOrgLearningsUpdate> {
  static description = "Update an organization learning."
  static examples = ["<%= config.bin %> context org-learnings update PLACEHOLDER_UID --file request.json"]

  static args = {
    uid: Args.string({ description: "Organization learning ID.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.orgLearnings.update>[1]
    const result = await mgmt.context.orgLearnings.update(this.args.uid, request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
