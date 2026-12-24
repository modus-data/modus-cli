import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class CustomItemsDeleteByUids extends BaseCommand<typeof CustomItemsDeleteByUids> {
  static description =
    'Delete custom items by UID. The JSON body requires a nonempty uids array. Use --validate-only to preview the matching UIDs. Set cascade to true to include visible descendants and entity samples.'
  static examples = [
    '<%= config.bin %> context custom-items delete-by-uids --file delete-by-uids.json --validate-only',
    '<%= config.bin %> context custom-items delete-by-uids --file delete-by-uids.json',
  ]

  static flags = {
    ...BaseCommand.baseFlags,
    'validate-only': Flags.boolean({ description: 'Preview matching items without deleting them.' }),
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read JSON from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.customItems.deleteByUids>[0]
    const result = await mgmt.context.customItems.deleteByUids(
      this.flags['validate-only'] ? { ...request, validateOnly: true } : request,
    )
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
