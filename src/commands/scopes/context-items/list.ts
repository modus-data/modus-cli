import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopeContextItemsList extends BaseCommand<typeof ScopeContextItemsList> {
  static description = 'List context items you can read in your organization through the scope’s enabled list action.'
  static examples = ['<%= config.bin %> scopes context-items list 42 --context-type note --page-size 20']
  static args = { id: Args.string({ description: 'Scope id.', required: true }) }
  static flags = {
    ...BaseCommand.baseFlags,
    view: Flags.string({ description: 'Scope version; draft requires scope management access.', options: ['published', 'draft'] }),
    'page-size': Flags.integer({ description: 'Maximum items to return (1–200).', default: 25 }),
    'page-token': Flags.string({ description: 'Token from the previous page.' }),
    'context-type': Flags.string({ description: 'Context type to include; repeat for several types.', multiple: true }),
    topic: Flags.string({ description: 'Topic to include; repeat for several topics.', multiple: true }),
    search: Flags.string({ description: 'Words to find in item names or descriptions.' }),
  }
  async run(): Promise<void> {
    const client = await this.modusClient()
    const items = client.scopes.contextItems(this.args.id)
    const page = await items.list({
      view: this.flags.view as 'draft' | 'published' | undefined,
      pageSize: this.flags['page-size'], pageToken: this.flags['page-token'],
      contextTypes: this.flags['context-type'], topics: this.flags.topic, searchQuery: this.flags.search,
    })
    this.print(page, () => JSON.stringify(page, null, 2))
  }
}
