import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextGraphQuery extends BaseCommand<typeof ContextGraphQuery> {
  static description = 'Run read-only openCypher over your organization’s graph. Returns rows and a graph of the returned nodes, relationships, and paths.'
  static examples = ['<%= config.bin %> context graph query "MATCH p=(:DataAsset)-[:READS]->(:DataAsset) RETURN p LIMIT 20" --pretty']
  static args = { cypher: Args.string({ description: 'One read-only openCypher statement.', required: true }) }
  static flags = {
    ...BaseCommand.baseFlags,
    'scope-id': Flags.integer({ description: 'Mark the nodes belonging to this published scope in meta.scope without filtering the graph.', min: 1 }),
    parameters: Flags.string({ description: 'Query parameters as a JSON object.', default: '{}' }),
    'max-rows': Flags.integer({ description: 'Maximum result rows (default 200).', min: 1, max: 500 }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    let parameters: unknown
    try { parameters = JSON.parse(this.flags.parameters) }
    catch { this.error('--parameters must be a valid JSON object.') }
    if (typeof parameters !== 'object' || parameters === null || Array.isArray(parameters)) this.error('--parameters must be a JSON object.')
    const result = await mgmt.context.graph.query({ scopeId: this.flags['scope-id'], cypher: this.args.cypher, parameters: parameters as Record<string, unknown>, maxRows: this.flags['max-rows'] })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
