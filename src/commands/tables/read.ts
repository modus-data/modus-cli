import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class TablesRead extends BaseCommand<typeof TablesRead> {
  static description = 'Run a read-only SELECT on managed tables you can access.'
  static examples = [
    "<%= config.bin %> tables read 23f43a5b-3836-4e9b-aa71-64ea501b6523 --scope-id 21 --sql 'SELECT * FROM renewals LIMIT 10'",
    "<%= config.bin %> tables read 23f43a5b-3836-4e9b-aa71-64ea501b6523 --join-table 2e2f8da4-4358-416d-ad36-2644c1f7998d=customers --sql 'SELECT * FROM renewals JOIN customers USING (customer_id)'",
  ]

  static args = { tableId: Args.string({ description: 'Managed table ID.', required: true }) }
  static flags = {
    ...BaseCommand.baseFlags,
    'scope-id': Flags.integer({ description: 'Published scope ID.', min: 1 }),
    sql: Flags.string({ description: 'One read-only SELECT using the tables’ SQL names.', required: true }),
    'join-table': Flags.string({ description: 'Additional table ID, optionally followed by =alias. Repeat for more tables.', multiple: true }),
  }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const scopeId = this.flags['scope-id']
    const joinTables = this.flags['join-table']?.map(source => {
      const delimiter = source.indexOf('=')
      return delimiter < 0 ? { tableId: source } : { tableId: source.slice(0, delimiter), alias: source.slice(delimiter + 1) }
    })
    const result = await client.tables.read(this.args.tableId, {
      ...(scopeId !== undefined && { scopeId }),
      ...(joinTables?.length && { joinTables }),
      sql: this.flags.sql,
    })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
