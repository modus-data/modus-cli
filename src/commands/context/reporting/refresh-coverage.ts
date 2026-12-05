import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextReportingRefreshCoverage extends BaseCommand<typeof ContextReportingRefreshCoverage> {
  static description = "Refresh coverage for a connection."
  static examples = ["<%= config.bin %> context reporting refresh-coverage PLACEHOLDER_CONNECTION_ID --integration-type \"INTEGRATION_TYPE\""]

  static args = {
    connectionId: Args.string({ description: "Connection ID.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    'integration-type': Flags.string({ description: "integrationType for this request.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      integrationType: this.flags["integration-type"],
    }
    const result = await mgmt.context.reporting.refreshCoverage(this.args.connectionId, options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
