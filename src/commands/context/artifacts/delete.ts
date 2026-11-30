import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextArtifactsDelete extends BaseCommand<typeof ContextArtifactsDelete> {
  static description = "Delete an artifact."
  static examples = ["<%= config.bin %> context artifacts delete --file request.json"]

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.artifacts.delete>[0]
    await mgmt.context.artifacts.delete(request)
    this.print({ success: true }, () => "Delete an artifact request completed.")
  }
}
