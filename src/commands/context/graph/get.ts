import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextGraphGet extends BaseCommand<typeof ContextGraphGet> {
  static description = "Get a filtered Context graph."
  static examples = ["<%= config.bin %> context graph get"]

  static flags = {
    ...BaseCommand.baseFlags,
    'scope-id': Flags.integer({ description: 'Mark the nodes belonging to this published scope in meta.scope without filtering the graph.', min: 1 }),
    'platforms': Flags.string({ description: "platforms for this request.", multiple: true }),
    'object-types': Flags.string({ description: "objectTypes for this request.", multiple: true }),
    'relationship-types': Flags.string({ description: "relationshipTypes for this request.", multiple: true }),
    'entity-types': Flags.string({ description: "entityTypes for this request.", multiple: true }),
    'include-entities': Flags.boolean({ description: "includeEntities for this request.", allowNo: true }),
    'include-facets': Flags.boolean({ description: "includeFacets for this request.", allowNo: true }),
    'node-limit': Flags.integer({ description: "nodeLimit for this request." }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      scopeId: this.flags['scope-id'],
      platforms: this.flags["platforms"],
      objectTypes: this.flags["object-types"],
      relationshipTypes: this.flags["relationship-types"],
      entityTypes: this.flags["entity-types"],
      includeEntities: this.flags["include-entities"],
      includeFacets: this.flags["include-facets"],
      nodeLimit: this.flags["node-limit"],
    }
    const result = await mgmt.context.graph.get(options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
