import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class CustomItemsDeleteRelations extends BaseCommand<typeof CustomItemsDeleteRelations> {
  static description = 'Delete directed relations. Supply a JSON object with a relations array of fromUid, toUid and relationType keys. Missing relations are ignored.'
  static examples = [
    '<%= config.bin %> context custom-items delete-relations --file delete-relations.json',
  ]

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read JSON from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.customItems.deleteRelations>[0]
    const result = await mgmt.context.customItems.deleteRelations(request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
