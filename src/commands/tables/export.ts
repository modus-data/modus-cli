import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class TablesExport extends BaseCommand<typeof TablesExport> {
  static description = 'Prepare a full CSV export and print its authenticated download handle.'
  static examples = ['<%= config.bin %> tables export 23f43a5b-3836-4e9b-aa71-64ea501b6523 --scope-id 21']

  static args = { tableId: Args.string({ description: 'Managed table ID.', required: true }) }
  static flags = {
    ...BaseCommand.baseFlags,
    'scope-id': Flags.integer({ description: 'Published scope ID.', min: 1 }),
  }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const scopeId = this.flags['scope-id']
    const result = await client.tables.prepareExport({ tableId: this.args.tableId, ...(scopeId !== undefined && { scopeId }) })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
