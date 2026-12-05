import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesAccessStatus extends BaseCommand<typeof ScopesAccessStatus> {
  static description = 'Check your access and latest request without reading scope contents.'
  static examples = ['<%= config.bin %> scopes access status 42']
  static args = { id: Args.string({ description: 'Scope id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.accessRequests(this.args.id).get()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
