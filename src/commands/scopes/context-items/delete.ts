import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopeContextItemsDelete extends BaseCommand<typeof ScopeContextItemsDelete> {
  static description = 'Soft-delete an accessible item and its descendants. Requires --confirm and management access to all affected items.'
  static examples = ['<%= config.bin %> scopes context-items delete 42 ITEM_UID --confirm']
  static args = {
    id: Args.string({ description: 'Scope id.', required: true }),
    uid: Args.string({ description: 'Context item UID.', required: true }),
  }
  static flags = {
    ...BaseCommand.baseFlags,
    confirm: Flags.boolean({ description: 'Confirm deletion of the item and its descendants.', required: true }),
    view: Flags.string({ description: 'Scope version; draft requires scope management access.', options: ['published', 'draft'] }),
  }
  async run(): Promise<void> {
    const client = await this.modusClient()
    const items = client.scopes.contextItems(this.args.id)
    const result = await items.delete(this.args.uid, { confirm: this.flags.confirm, view: this.flags.view as 'draft' | 'published' | undefined })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
