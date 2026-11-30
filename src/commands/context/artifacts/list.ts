import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextArtifactsList extends BaseCommand<typeof ContextArtifactsList> {
  static description = "List artifacts and folders."
  static examples = ["<%= config.bin %> context artifacts list"]

  static flags = {
    ...BaseCommand.baseFlags,
    'page': Flags.integer({ description: "page for this request." }),
    'search': Flags.string({ description: "search for this request." }),
    'folder-id': Flags.string({ description: "folderId for this request." }),
    'kind': Flags.string({ description: "kind for this request." }),
    'selected-id': Flags.string({ description: "selectedId for this request." }),
    'selected-kind': Flags.string({ description: "selectedKind for this request." }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      page: this.flags["page"],
      search: this.flags["search"],
      folderId: this.flags["folder-id"],
      kind: this.flags["kind"],
      selectedId: this.flags["selected-id"],
      selectedKind: this.flags["selected-kind"],
    }
    const result = await mgmt.context.artifacts.list(options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
