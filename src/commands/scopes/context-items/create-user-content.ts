import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { mergeJsonBody, readJsonBody } from '../../../input.js'

export default class ScopeContextItemsCreateUserContent extends BaseCommand<typeof ScopeContextItemsCreateUserContent> {
  static description = 'Create a note, link, saved query or uploaded file through a scope. Supply kind and its matching payload in JSON. New items are immediately usable with your permissions. inScope describes composed-context selection only.'
  static examples = ['<%= config.bin %> scopes context-items create-user-content 42 --file examples/scope-context/scope-context-note.json']
  static args = {
    id: Args.string({ description: 'Scope id.', required: true }),
  }
  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'JSON file with the request body.' }),
    body: Flags.string({ description: "Read the request body from stdin ('-')." }),
    view: Flags.string({ description: 'Scope version; draft requires scope management access.', options: ['published', 'draft'] }),
    kind: Flags.string({ description: 'Kind of user content.', options: ['note', 'link', 'saved_query', 'file_upload'] }),
  }
  async run(): Promise<void> {
    const input = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const body = mergeJsonBody(input, { kind: this.flags.kind })
    const client = await this.modusClient()
    const items = client.scopes.contextItems(this.args.id)
    const result = await items.createUserContent(body as unknown as Parameters<typeof items.createUserContent>[0], { view: this.flags.view as 'draft' | 'published' | undefined })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
