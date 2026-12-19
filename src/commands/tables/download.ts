import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class TablesDownload extends BaseCommand<typeof TablesDownload> {
  static description = 'Redeem a table export handle. Output is JSON by default. Use --pretty to print just the inline CSV or the short-lived download URL.'
  static examples = ['<%= config.bin %> tables download 23f43a5b-3836-4e9b-aa71-64ea501b6523 --scope-id 21 --handle EXPORT_HANDLE --pretty']

  static args = { tableId: Args.string({ description: 'Managed table ID.', required: true }) }
  static flags = {
    ...BaseCommand.baseFlags,
    'scope-id': Flags.integer({ description: 'The scope ID used to create the handle.', min: 1 }),
    handle: Flags.string({ description: 'Handle returned by tables export.', required: true }),
  }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const scopeId = this.flags['scope-id']
    const result = await client.tables.redeemDownload(this.args.tableId, { handle: this.flags.handle, ...(scopeId !== undefined && { scopeId }) })
    this.print(result, () => result.csv ?? result.url ?? '')
  }
}
