import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextReportingGetRescanStatus extends BaseCommand<typeof ContextReportingGetRescanStatus> {
  static description = "Get the rescan status of a Context item."
  static examples = ["<%= config.bin %> context reporting get-rescan-status --context-item-uid \"context-item-uid\""]

  static flags = {
    ...BaseCommand.baseFlags,
    'context-item-uid': Flags.string({ description: "Context item whose rescan state is reported.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      contextItemUid: this.flags["context-item-uid"],
    }
    const result = await mgmt.context.reporting.getRescanStatus(options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
