import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextArtifactsGetDownload extends BaseCommand<typeof ContextArtifactsGetDownload> {
  static description = "Get an artifact download URL."
  static examples = ["<%= config.bin %> context artifacts get-download PLACEHOLDER_ID"]

  static args = {
    id: Args.string({ description: "Artifact ID.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    'view': Flags.string({ description: "Artifact edition to download." }),
    'include-source-files': Flags.boolean({ description: "Include the source files needed to reopen the working edition. Requires manage access to the artifact.", allowNo: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      view: this.flags["view"],
      includeSourceFiles: this.flags["include-source-files"],
    }
    const result = await mgmt.context.artifacts.getDownload(this.args.id, options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
