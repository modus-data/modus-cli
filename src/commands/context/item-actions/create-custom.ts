import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { mergeJsonBody, readJsonBody } from '../../../input.js'

export default class ContextItemActionsCreateCustom extends BaseCommand<typeof ContextItemActionsCreateCustom> {
  static description = 'Create a custom source, collection, entity, field or entity samples using caller permissions. Supply structured content in JSON.'
  static examples = ['<%= config.bin %> context item-actions create-custom --file examples/scope-context/scope-context-custom.json']
  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'JSON file with the request body.' }),
    body: Flags.string({ description: "Read the request body from stdin ('-')." }),
    kind: Flags.string({ description: 'Custom context kind.', options: ['source', 'collection', 'entity', 'field', 'entity_samples'] }),
    'source-id': Flags.string({ description: 'Source identifier.' }),
    name: Flags.string({ description: 'Display name.' }),
  }
  async run(): Promise<void> {
    const input = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const body = mergeJsonBody(input, { kind: this.flags.kind, sourceId: this.flags['source-id'], name: this.flags.name })
    const client = await this.modusManagement()
    const items = client.context.itemActions
    const result = await items.createCustom(body as unknown as Parameters<typeof items.createCustom>[0])
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
