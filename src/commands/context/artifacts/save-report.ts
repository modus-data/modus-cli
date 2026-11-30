import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextArtifactsSaveReport extends BaseCommand<typeof ContextArtifactsSaveReport> {
  static description = "Save a report from a conversation."
  static examples = ["<%= config.bin %> context artifacts save-report --file request.json"]

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.artifacts.saveReport>[0]
    const result = await mgmt.context.artifacts.saveReport(request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
