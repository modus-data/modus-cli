import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextArtifactsDelete extends BaseCommand<typeof ContextArtifactsDelete> {
  static description = "Delete an artifact."
  static examples = ["<%= config.bin %> context artifacts delete dashboard PLACEHOLDER_ID"]

  static args = {
    kind: Args.string({ description: "Artifact kind.", required: true, options: ['dashboard', 'report', 'presentation'] }),
    id: Args.string({ description: "Artifact ID.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    await mgmt.context.artifacts.delete(this.args.kind as 'dashboard' | 'report' | 'presentation', this.args.id)
    this.print({ success: true }, () => "Delete an artifact request completed.")
  }
}
