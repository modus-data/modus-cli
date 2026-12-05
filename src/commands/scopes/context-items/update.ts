import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { mergeJsonBody, readJsonBody } from '../../../input.js'

export default class ScopeContextItemsUpdate extends BaseCommand<typeof ScopeContextItemsUpdate> {
  static description = 'Edit any item you can manage through the scope’s enabled update action. Supply user-content edits in content, or typed custom edits in custom. System fields are preserved.'
  static examples = ['<%= config.bin %> scopes context-items update 42 ITEM_UID --file examples/scope-context/scope-context-update.json']
  static args = {
    id: Args.string({ description: 'Scope id.', required: true }),
    uid: Args.string({ description: 'Context item UID.', required: true }),
  }
  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'JSON file with the request body.' }),
    body: Flags.string({ description: "Read the request body from stdin ('-')." }),
    view: Flags.string({ description: 'Scope version; draft requires scope management access.', options: ['published', 'draft'] }),
    description: Flags.string({ description: 'New item description.' }),
    topic: Flags.string({ description: 'Replacement topic; repeat for several topics.', multiple: true }),
  }
  async run(): Promise<void> {
    const input = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const body = mergeJsonBody(input, { description: this.flags.description, topics: this.flags.topic })
    const client = await this.modusClient()
    const items = client.scopes.contextItems(this.args.id)
    const result = await items.update(this.args.uid, body as unknown as Parameters<typeof items.update>[1], { view: this.flags.view as 'draft' | 'published' | undefined })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
