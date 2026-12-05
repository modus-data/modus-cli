import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextReportingClearItemErrors extends BaseCommand<typeof ContextReportingClearItemErrors> {
  static description = "Clear a group of Context item errors."
  static examples = ["<%= config.bin %> context reporting clear-item-errors --file request.json"]

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.reporting.clearItemErrors>[0]
    const result = await mgmt.context.reporting.clearItemErrors(request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
