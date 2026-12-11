import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { mergeJsonBody, readJsonBody } from '../../../input.js'

export default class ContextItemActionsCreateUserContent extends BaseCommand<typeof ContextItemActionsCreateUserContent> {
  static description = 'Create a note, link, saved query or uploaded file using caller permissions. Supply kind and its matching payload in JSON. File processing continues asynchronously.'
  static examples = ['<%= config.bin %> context item-actions create-user-content --file examples/scope-context/scope-context-note.json']
  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'JSON file with the request body.' }),
    body: Flags.string({ description: "Read the request body from stdin ('-')." }),
    kind: Flags.string({ description: 'Kind of user content.', options: ['note', 'link', 'saved_query', 'file_upload'] }),
  }
  async run(): Promise<void> {
    const input = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const body = mergeJsonBody(input, { kind: this.flags.kind })
    const client = await this.modusManagement()
    const items = client.context.itemActions
    const result = await items.createUserContent(body as unknown as Parameters<typeof items.createUserContent>[0])
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
