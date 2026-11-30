import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextReportingBatchGetItems extends BaseCommand<typeof ContextReportingBatchGetItems> {
  static description = "Get Context items by their IDs."
  static examples = ["<%= config.bin %> context reporting batch-get-items --file request.json"]

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.reporting.batchGetItems>[0]
    const result = await mgmt.context.reporting.batchGetItems(request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
