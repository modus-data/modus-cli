import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class SaveTenantColumn extends BaseCommand<typeof SaveTenantColumn> {
  static description = 'Create, edit or archive a tenant column for tenant guidance.'
  static examples = ['<%= config.bin %> organization tenants save-column --file request.json']

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.users.saveScopeTenantColumn>[0]
    const result = await mgmt.users.saveScopeTenantColumn(request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
