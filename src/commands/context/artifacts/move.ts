import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextArtifactsMove extends BaseCommand<typeof ContextArtifactsMove> {
  static description = "Move an artifact to a folder."
  static examples = ["<%= config.bin %> context artifacts move dashboard PLACEHOLDER_ID --file request.json"]

  static args = {
    kind: Args.string({ description: "Artifact kind.", required: true, options: ['dashboard', 'report', 'presentation'] }),
    id: Args.string({ description: "Artifact ID.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.artifacts.move>[2]
    await mgmt.context.artifacts.move(this.args.kind as 'dashboard' | 'report' | 'presentation', this.args.id, request)
    this.print({ success: true }, () => "Move an artifact to a folder request completed.")
  }
}
