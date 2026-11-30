import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextReportingRefreshCoverage extends BaseCommand<typeof ContextReportingRefreshCoverage> {
  static description = "Refresh coverage for a connection."
  static examples = ["<%= config.bin %> context reporting refresh-coverage --connection-id \"connection-id\" --integration-type \"INTEGRATION_TYPE\""]

  static flags = {
    ...BaseCommand.baseFlags,
    'connection-id': Flags.string({ description: "connectionId for this request.", required: true }),
    'integration-type': Flags.string({ description: "integrationType for this request.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      connectionId: this.flags["connection-id"],
      integrationType: this.flags["integration-type"],
    }
    const result = await mgmt.context.reporting.refreshCoverage(options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
