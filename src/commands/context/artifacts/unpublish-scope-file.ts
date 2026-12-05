import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextArtifactsUnpublishScopeFile extends BaseCommand<typeof ContextArtifactsUnpublishScopeFile> {
  static description = "Unpublish a file for a scope."
  static examples = ["<%= config.bin %> context artifacts unpublish-scope-file 42 PLACEHOLDER_NAME"]

  static args = {
    id: Args.integer({ description: "Numeric scope id", required: true }),
    name: Args.string({ description: "Published display name", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    await mgmt.context.artifacts.unpublishScopeFile(this.args.id, this.args.name)
    this.print({ success: true }, () => "Unpublish a file for a scope request completed.")
  }
}
