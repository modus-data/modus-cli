import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextGraphGetNodeRelations extends BaseCommand<typeof ContextGraphGetNodeRelations> {
  static description = "Get relations for a Context graph node."
  static examples = ["<%= config.bin %> context graph get-node-relations --uid \"ITEM_ID\""]

  static flags = {
    ...BaseCommand.baseFlags,
    'scope-id': Flags.integer({ description: 'Mark the nodes belonging to this published scope in meta.scope without filtering the graph.', min: 1 }),
    'uid': Flags.string({ description: "uid for this request.", required: true }),
    'include-entities': Flags.boolean({ description: "includeEntities for this request.", allowNo: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      scopeId: this.flags['scope-id'],
      uid: this.flags["uid"],
      includeEntities: this.flags["include-entities"],
    }
    const result = await mgmt.context.graph.getNodeRelations(options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
