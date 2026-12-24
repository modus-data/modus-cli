import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class CustomItemsBatchUpdate extends BaseCommand<typeof CustomItemsBatchUpdate> {
  static description = 'Patch custom context items by UID. Apply up to 100 distinct partial updates in one transaction. A failure rolls back the entire batch.'
  static examples = [
    '<%= config.bin %> context custom-items batch-update --file batch-update.json',
  ]

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read JSON from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.customItems.batchUpdate>[0]
    const result = await mgmt.context.customItems.batchUpdate(request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
