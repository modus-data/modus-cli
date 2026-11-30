import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextArtifactsGetVersionDownload extends BaseCommand<typeof ContextArtifactsGetVersionDownload> {
  static description = "Get an artifact version download URL."
  static examples = ["<%= config.bin %> context artifacts get-version-download PLACEHOLDER_ID PLACEHOLDER_VERSION_ID"]

  static args = {
    id: Args.string({ description: "Artifact ID.", required: true }),
    versionId: Args.string({ description: "Artifact version ID.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.context.artifacts.getVersionDownload(this.args.id, this.args.versionId)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
