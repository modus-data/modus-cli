import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { checkPageSize } from '../../../validation.js'

export default class TenantOptions extends BaseCommand<typeof TenantOptions> {
  static description = 'List tenant choices for a scope.'
  static examples = ['<%= config.bin %> organization tenants options 42']
  static args = { id: Args.string({ description: 'Scope id.', required: true }) }
  static flags = {
    ...BaseCommand.baseFlags,
    view: Flags.string({ description: 'Scope version.', options: ['published', 'draft'] }),
    'thread-id': Flags.string({ description: 'Look up the selection for this conversation.' }),
    search: Flags.string({ description: 'Search tenant names.' }),
    'page-size': Flags.integer({ description: 'Number of tenants, up to 100.' }),
    'page-token': Flags.string({ description: 'Continue a previous page.' }),
  }

  async run(): Promise<void> {
    checkPageSize(this.flags['page-size'], 100)
    const mgmt = await this.modusManagement()
    const result = await mgmt.users.listScopeTenantOptions(this.args.id, {
      view: this.flags.view,
      threadId: this.flags['thread-id'],
      search: this.flags.search,
      pageSize: this.flags['page-size'],
      pageToken: this.flags['page-token'],
    })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
