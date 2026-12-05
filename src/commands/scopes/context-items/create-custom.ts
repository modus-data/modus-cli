import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { mergeJsonBody, readJsonBody } from '../../../input.js'

export default class ScopeContextItemsCreateCustom extends BaseCommand<typeof ScopeContextItemsCreateCustom> {
  static description = 'Create a custom source, collection, entity, field or entity samples through a scope. Supply structured content in JSON.'
  static examples = ['<%= config.bin %> scopes context-items create-custom 42 --file examples/scope-context/scope-context-custom.json']
  static args = {
    id: Args.string({ description: 'Scope id.', required: true }),
  }
  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'JSON file with the request body.' }),
    body: Flags.string({ description: "Read the request body from stdin ('-')." }),
    view: Flags.string({ description: 'Scope version; draft requires scope management access.', options: ['published', 'draft'] }),
    kind: Flags.string({ description: 'Custom context kind.', options: ['source', 'collection', 'entity', 'field', 'entity_samples'] }),
    'source-id': Flags.string({ description: 'Source identifier.' }),
    name: Flags.string({ description: 'Display name.' }),
  }
  async run(): Promise<void> {
    const input = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const body = mergeJsonBody(input, { kind: this.flags.kind, sourceId: this.flags['source-id'], name: this.flags.name })
    const client = await this.modusClient()
    const items = client.scopes.contextItems(this.args.id)
    const result = await items.createCustom(body as unknown as Parameters<typeof items.createCustom>[0], { view: this.flags.view as 'draft' | 'published' | undefined })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
