import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextArtifactsMove extends BaseCommand<typeof ContextArtifactsMove> {
  static description = "Move an artifact to a folder."
  static examples = ["<%= config.bin %> context artifacts move --file request.json"]

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.artifacts.move>[0]
    await mgmt.context.artifacts.move(request)
    this.print({ success: true }, () => "Move an artifact to a folder request completed.")
  }
}
