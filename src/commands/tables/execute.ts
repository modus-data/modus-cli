import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class TablesExecute extends BaseCommand<typeof TablesExecute> {
  static description = 'Execute an atomic SQL batch on a managed table you can manage.'
  static examples = [
    "<%= config.bin %> tables execute 23f43a5b-3836-4e9b-aa71-64ea501b6523 --scope-id 21 --expected-revision 1 --operation-id renewals-load --sql \"INSERT INTO renewals VALUES ('acme')\"",
  ]

  static args = { tableId: Args.string({ description: 'Managed table ID.', required: true }) }
  static flags = {
    ...BaseCommand.baseFlags,
    'scope-id': Flags.integer({ description: 'Execution scope ID.', required: true, min: 1 }),
    sql: Flags.string({ description: 'One or more statements using the table’s SQL name.', required: true }),
    'expected-revision': Flags.integer({ description: 'Current revision; required for an editing batch.', min: 1 }),
    'operation-id': Flags.string({ description: 'Client-generated retry identifier; required for an editing batch.' }),
  }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const { 'expected-revision': expectedRevision, 'operation-id': operationId } = this.flags
    const result = await client.tables.execute(this.args.tableId, {
      scopeId: this.flags['scope-id'],
      sql: this.flags.sql,
      ...(expectedRevision !== undefined && { expectedRevision }),
      ...(operationId !== undefined && { operationId }),
    })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
