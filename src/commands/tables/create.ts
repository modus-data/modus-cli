import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class TablesCreate extends BaseCommand<typeof TablesCreate> {
  static description = 'Create an empty managed table. Everyone in the organization can view it by default.'
  static examples = ['<%= config.bin %> tables create --scope-id 21 --name Renewals --sql "$(cat renewals.sql)"']

  static flags = {
    ...BaseCommand.baseFlags,
    'scope-id': Flags.integer({ description: 'Execution scope ID.', required: true, min: 1 }),
    name: Flags.string({ description: 'Table display name.', required: true }),
    sql: Flags.string({ description: 'Define the columns of the empty table with CREATE TABLE.', required: true }),
  }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const table = await client.tables.create({
      scopeId: this.flags['scope-id'],
      name: this.flags.name,
      sql: this.flags.sql,
    })
    this.print(table, () => JSON.stringify(table, null, 2))
  }
}
