import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextItemActionsDelete extends BaseCommand<typeof ContextItemActionsDelete> {
  static description = 'Soft-delete an accessible item and its descendants. Requires --confirm and management access to all affected items.'
  static examples = ['<%= config.bin %> context item-actions delete ITEM_UID --confirm']
  static args = {
    uid: Args.string({ description: 'Context item UID.', required: true }),
  }
  static flags = {
    ...BaseCommand.baseFlags,
    confirm: Flags.boolean({ description: 'Confirm deletion of the item and its descendants.', required: true }),
  }
  async run(): Promise<void> {
    const client = await this.modusManagement()
    const items = client.context.itemActions
    const result = await items.delete(this.args.uid, { confirm: this.flags.confirm })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
