import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextReportingClearConnectionErrors extends BaseCommand<typeof ContextReportingClearConnectionErrors> {
  static description = "Clear the Context item errors of a connection."
  static examples = ["<%= config.bin %> context reporting clear-connection-errors PLACEHOLDER_CONNECTION_ID --file request.json"]

  static args = {
    connectionId: Args.string({ description: "Connection ID.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.reporting.clearConnectionErrors>[1]
    const result = await mgmt.context.reporting.clearConnectionErrors(this.args.connectionId, request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
