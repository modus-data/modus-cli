import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextArtifactsRestoreVersion extends BaseCommand<typeof ContextArtifactsRestoreVersion> {
  static description = "Restore an artifact version."
  static examples = ["<%= config.bin %> context artifacts restore-version PLACEHOLDER_ID PLACEHOLDER_VERSION_ID --file request.json"]

  static args = {
    id: Args.string({ description: "Artifact ID.", required: true }),
    versionId: Args.string({ description: "Artifact version ID.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.artifacts.restoreVersion>[2]
    const result = await mgmt.context.artifacts.restoreVersion(this.args.id, this.args.versionId, request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
