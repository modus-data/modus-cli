import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextArtifactsListScopePublishedFiles extends BaseCommand<typeof ContextArtifactsListScopePublishedFiles> {
  static description = "List published files for a scope."
  static examples = ["<%= config.bin %> context artifacts list-scope-published-files 42"]

  static args = {
    id: Args.integer({ description: "Numeric scope id", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.context.artifacts.listScopePublishedFiles(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
