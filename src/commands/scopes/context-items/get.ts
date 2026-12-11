import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopeContextItemsGet extends BaseCommand<typeof ScopeContextItemsGet> {
  static description = 'Fetch any context item you can read, including uploaded file processing status.'
  static examples = ['<%= config.bin %> scopes context-items get 42 ITEM_UID']
  static args = {
    id: Args.string({ description: 'Scope id.', required: true }),
    uid: Args.string({ description: 'Context item UID.', required: true }),
  }
  static flags = {
    ...BaseCommand.baseFlags,
    view: Flags.string({ description: 'Scope version; draft requires scope management access.', options: ['published', 'draft'] }),
  }
  async run(): Promise<void> {
    const client = await this.modusClient()
    const items = client.scopes.contextItems(this.args.id)
    const item = await items.get(this.args.uid, { view: this.flags.view as 'draft' | 'published' | undefined })
    this.print(item, () => JSON.stringify(item, null, 2))
  }
}
