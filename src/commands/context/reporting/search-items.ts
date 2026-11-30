import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextReportingSearchItems extends BaseCommand<typeof ContextReportingSearchItems> {
  static description = "Search Context items."
  static examples = ["<%= config.bin %> context reporting search-items --file request.json"]

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.reporting.searchItems>[0]
    const result = await mgmt.context.reporting.searchItems(request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
