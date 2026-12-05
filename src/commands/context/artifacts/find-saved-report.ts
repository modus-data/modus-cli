import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextArtifactsFindSavedReport extends BaseCommand<typeof ContextArtifactsFindSavedReport> {
  static description = "Find a report saved from a conversation."
  static examples = ["<%= config.bin %> context artifacts find-saved-report --file request.json"]

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.artifacts.findSavedReport>[0]
    const result = await mgmt.context.artifacts.findSavedReport(request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
