import { Args } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class ScopesSelectableCallTargets extends BaseCommand<typeof ScopesSelectableCallTargets> {
  static description = 'List scopes this scope may call.'
  static args = { id: Args.string({ description: 'Scope id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.listSelectableCallTargets(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
