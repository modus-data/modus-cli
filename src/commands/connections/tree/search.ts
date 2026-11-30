import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
export default class TreeSearch extends BaseCommand<typeof TreeSearch> {
  static description = 'Search a connection workspace tree.'
  static examples = ['<%= config.bin %> connections tree search CONNECTION_ID --object-type folder --query reports']
  static args = { id: Args.string({ required: true, description: 'Connection ID.' }) }
  static flags = { ...BaseCommand.baseFlags, 'object-type': Flags.string({ required: true }), query: Flags.string({ required: true }), cursor: Flags.string({ description: 'Continuation cursor.' }), 'page-size': Flags.integer({ description: 'Maximum number of results.' }) }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.searchTree(this.args.id, { objectType: this.flags['object-type'], query: this.flags.query, cursor: this.flags.cursor, pageSize: this.flags['page-size'] })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
