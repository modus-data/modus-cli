import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
import { pageEnvelope, renderPage } from '../../output.js'

export default class TablesList extends BaseCommand<typeof TablesList> {
  static description = 'List the managed tables you can view.'
  static examples = ['<%= config.bin %> tables list --scope-id 21 --page-size 20']

  static flags = {
    ...BaseCommand.baseFlags,
    'scope-id': Flags.integer({ description: 'Published scope ID.', min: 1 }),
    'page-size': Flags.integer({ description: 'Maximum tables per page (default 30).', min: 1, max: 100 }),
    'page-token': Flags.string({ description: 'Opaque token from the previous page.' }),
  }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const page = await client.tables.list({
      scopeId: this.flags['scope-id'],
      pageSize: this.flags['page-size'],
      pageToken: this.flags['page-token'],
    })
    this.print(pageEnvelope(page), () => renderPage(page, ['id', 'name', 'sqlName', 'revision', 'canManage']))
  }
}
