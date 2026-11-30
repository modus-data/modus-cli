import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextArtifactsGetPublishedFile extends BaseCommand<typeof ContextArtifactsGetPublishedFile> {
  static description = "Get a published file."
  static examples = ["<%= config.bin %> context artifacts get-published-file PLACEHOLDER_NAME"]

  static args = {
    name: Args.string({ description: "Published display name", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.context.artifacts.getPublishedFile(this.args.name)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
