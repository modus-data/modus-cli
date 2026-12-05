import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class AssistantsOwnershipAccept extends BaseCommand<typeof AssistantsOwnershipAccept> {
  static description = 'Accept ownership of an assistant and its connected scope together. Run as the incoming owner.'
  static examples = ['modus assistants ownership accept 6af0d61e-6e80-46e3-9a2a-5a4378ce5a86']
  static args = { id: Args.string({ description: 'Assistant id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.acceptAssistantOwnershipTransfer(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
