import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { checkPageSize } from '../../../validation.js'

export default class TenantList extends BaseCommand<typeof TenantList> {
  static description = 'List tenant rows and columns.'
  static examples = ['<%= config.bin %> organization tenants list']
  static flags = {
    ...BaseCommand.baseFlags,
    search: Flags.string({ description: 'Search tenant names.' }),
    'page-size': Flags.integer({ description: 'Number of tenants, up to 100.' }),
    'page-token': Flags.string({ description: 'Continue a previous page.' }),
  }

  async run(): Promise<void> {
    checkPageSize(this.flags['page-size'], 100)
    const mgmt = await this.modusManagement()
    const result = await mgmt.users.listScopeTenants({
      search: this.flags.search,
      pageSize: this.flags['page-size'],
      pageToken: this.flags['page-token'],
    })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
