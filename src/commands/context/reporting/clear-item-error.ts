import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextReportingClearItemError extends BaseCommand<typeof ContextReportingClearItemError> {
  static description = "Clear a Context item error."
  static examples = ["<%= config.bin %> context reporting clear-item-error _ --file request.json"]

  static args = {
    uid: Args.string({ description: "Pass `_` here and identify the error with `contextType` and `dataPath` in the request body.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.reporting.clearItemError>[1]
    const result = await mgmt.context.reporting.clearItemError(this.args.uid, request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
