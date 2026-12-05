import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'

export default class OrganizationUpdate extends BaseCommand<typeof OrganizationUpdate> {
  static description = "Update the active organization's Clerk public_metadata."
  static examples = ["<%= config.bin %> organization update --file request.json"]

  static flags = {
    ...BaseCommand.baseFlags,
    'update-mask': Flags.string({ description: "Comma-separated list of fields to update. Omit to update all provided fields." }),
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.users.updateOrganization>[0]
    const options = {
      updateMask: this.flags["update-mask"],
    }
    const result = await mgmt.users.updateOrganization(request, options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
