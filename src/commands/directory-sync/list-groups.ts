import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class DirectorySyncListGroups extends BaseCommand<typeof DirectorySyncListGroups> {
  static description = 'Browse groups from the synced directory.'
  static examples = ['<%= config.bin %> directory-sync list-groups --query engineering --page-size 25']
  static flags = {
    ...BaseCommand.baseFlags,
    query: Flags.string({ description: 'Filter by part of the group display name.' }),
    cursor: Flags.string({ description: 'Cursor for the next page.' }),
    'page-size': Flags.integer({ description: 'Maximum groups per page.', min: 1, max: 100 }),
    'in-use': Flags.boolean({ description: 'Return only groups in use.', allowNo: true }),
  }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.directorySync.listGroups({
      query: this.flags.query, cursor: this.flags.cursor, pageSize: this.flags['page-size'], inUse: this.flags['in-use'],
    })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
