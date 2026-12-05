import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesDescriptionGetGenerated extends BaseCommand<typeof ScopesDescriptionGetGenerated> {
  static description = 'Get the generated description of a scope.'
  static args = { id: Args.string({ description: 'Scope id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags, 'variation-id': Flags.string({ description: 'Variation UUID.' }) }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.getGeneratedDescription(this.args.id, { variationId: this.flags['variation-id'] })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
