import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextGraphGetScopeMembership extends BaseCommand<typeof ContextGraphGetScopeMembership> {
  static description = 'Find which nodes already loaded in a graph belong to a published scope. Supply scopeId and anchors (uid and dataPath) in a JSON file or stdin.'
  static examples = ['<%= config.bin %> context graph get-scope-membership --file scope-nodes.json --pretty']
  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'JSON file with scopeId and anchors.' }),
    body: Flags.string({ description: "Read the JSON request from stdin ('-')." }),
  }

  async run(): Promise<void> {
    if (!this.flags.file && this.flags.body !== '-') this.error('Pass --file <path> or --body -.', { exit: 3 })
    const body = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const mgmt = await this.modusManagement()
    const result = await mgmt.context.graph.getScopeMembership(body as Parameters<typeof mgmt.context.graph.getScopeMembership>[0])
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
