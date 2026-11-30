import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextArtifactsSetVersionPin extends BaseCommand<typeof ContextArtifactsSetVersionPin> {
  static description = "Set or clear an artifact version pin."
  static examples = ["<%= config.bin %> context artifacts set-version-pin --file request.json"]

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.artifacts.setVersionPin>[0]
    await mgmt.context.artifacts.setVersionPin(request)
    this.print({ success: true }, () => "Set or clear an artifact version pin request completed.")
  }
}
