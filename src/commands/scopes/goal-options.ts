import { Args } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class ScopesGoalOptions extends BaseCommand<typeof ScopesGoalOptions> {
  static description = 'Suggest goals for a scope from connections you can use.'
  static args = { id: Args.string({ description: 'Scope id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.getGoalOptions(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
