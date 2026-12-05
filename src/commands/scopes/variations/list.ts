import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesVariationsList extends BaseCommand<typeof ScopesVariationsList> {
  static description = 'List saved versions of a scope.'

  static args = { id: Args.string({ description: 'Scope id.', required: true }) }
  static flags = {
    ...BaseCommand.baseFlags,
    limit: Flags.integer({ description: 'Maximum number of versions to return.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const versions = await mgmt.scopes.listVariations(this.args.id, { limit: this.flags.limit })
    this.print(versions, () => JSON.stringify(versions, null, 2))
  }
}
