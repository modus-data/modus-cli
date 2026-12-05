import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesAccessList extends BaseCommand<typeof ScopesAccessList> {
  static description = 'List requests for a scope you own, newest first.'
  static examples = ['<%= config.bin %> scopes access list 42 --page-size 25']
  static args = { id: Args.string({ description: 'Scope id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags,
    'page-size': Flags.integer({ description: 'Requests per page (1–100).', default: 25 }),
    'page-token': Flags.string({ description: 'Token from the previous page.' }),
  }
  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.accessRequests(this.args.id).list({ pageSize: this.flags['page-size'], pageToken: this.flags['page-token'] })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
