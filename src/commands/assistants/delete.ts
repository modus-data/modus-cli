import { Args } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class AssistantsDelete extends BaseCommand<typeof AssistantsDelete> {
  static description = 'Delete personal assistants.'
  static args = { id: Args.string({ description: 'Assistant id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    await mgmt.scopes.deleteAssistant(this.args.id)
    this.print({ deleted: true, id: this.args.id }, () => `Deleted assistant ${this.args.id}.`)
  }
}
