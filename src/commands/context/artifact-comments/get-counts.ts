import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextArtifactCommentsGetCounts extends BaseCommand<typeof ContextArtifactCommentsGetCounts> {
  static description = "Get artifact comment counts."
  static examples = ["<%= config.bin %> context artifact-comments get-counts dashboard PLACEHOLDER_ID"]

  static args = {
    kind: Args.string({ description: "kind for this request.", required: true }),
    id: Args.string({ description: "Artifact ID.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.context.artifactComments.getCounts(this.args.kind, this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
