import { Args } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class ScopeWriteApprovals extends BaseCommand<typeof ScopeWriteApprovals> {
  static description = 'List the tools you have always allowed for a scope. Workflows you own use these same approvals.'
  static examples = ['<%= config.bin %> scopes write-approvals 42']
  static args = { id: Args.string({ description: 'Scope id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.scopes.writeApprovals(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
