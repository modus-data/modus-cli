import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
export default class TreeChildren extends BaseCommand<typeof TreeChildren> {
  static description = 'List children in a connection workspace tree.'
  static examples = ['<%= config.bin %> connections tree children CONNECTION_ID --object-type folder']
  static args = { id: Args.string({ required: true, description: 'Connection ID.' }) }
  static flags = { ...BaseCommand.baseFlags, 'object-type': Flags.string({ required: true }), parent: Flags.string(), cursor: Flags.string({ description: 'Continuation cursor.' }), 'page-size': Flags.integer({ description: 'Maximum number of results.' }) }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.listTreeChildren(this.args.id, { objectType: this.flags['object-type'], parent: this.flags.parent, cursor: this.flags.cursor, pageSize: this.flags['page-size'] })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
