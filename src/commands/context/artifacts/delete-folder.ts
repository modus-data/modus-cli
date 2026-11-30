import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextArtifactsDeleteFolder extends BaseCommand<typeof ContextArtifactsDeleteFolder> {
  static description = "Delete an artifact folder."
  static examples = ["<%= config.bin %> context artifacts delete-folder PLACEHOLDER_FOLDER_ID"]

  static args = {
    folderId: Args.string({ description: "Artifact folder ID.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    await mgmt.context.artifacts.deleteFolder(this.args.folderId)
    this.print({ success: true }, () => "Delete an artifact folder request completed.")
  }
}
