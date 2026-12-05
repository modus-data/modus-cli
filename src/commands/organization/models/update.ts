import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class OrganizationModelsUpdate extends BaseCommand<typeof OrganizationModelsUpdate> {
  static description = "Update organization model availability."
  static examples = ["<%= config.bin %> organization models update --file request.json"]

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.users.updateModelSettings>[0]
    const result = await mgmt.users.updateModelSettings(request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
