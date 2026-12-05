import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class OrganizationSettingsSet extends BaseCommand<typeof OrganizationSettingsSet> {
  static description = "Set one of the organization's settings."
  static examples = ["<%= config.bin %> organization settings set PLACEHOLDER_KEY --file request.json"]

  static args = {
    key: Args.string({ description: "key for this request.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.users.setOrganizationSetting>[1]
    const result = await mgmt.users.setOrganizationSetting(this.args.key, request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
