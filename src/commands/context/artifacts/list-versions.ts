import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextArtifactsListVersions extends BaseCommand<typeof ContextArtifactsListVersions> {
  static description = "List artifact versions."
  static examples = ["<%= config.bin %> context artifacts list-versions PLACEHOLDER_ID"]

  static args = {
    id: Args.string({ description: "Artifact ID.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.context.artifacts.listVersions(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
