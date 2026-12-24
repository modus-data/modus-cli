import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class CustomItemsMove extends BaseCommand<typeof CustomItemsMove> {
  static description = 'Move or rename a custom context path. Supply the full new path at the same level. Moves up to 1000 items together, including descendants and samples. All items must be accessible and the destination must be empty. Use the returned UID mapping for subsequent reads.'
  static examples = [
    '<%= config.bin %> context custom-items move ITEM_UID --file move.json',
  ]

  static args = {
    uid: Args.string({ description: 'Custom item UID.', required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read JSON from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.customItems.move>[1]
    const result = await mgmt.context.customItems.move(this.args.uid, request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
