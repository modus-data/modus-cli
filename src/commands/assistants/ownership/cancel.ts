import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class AssistantsOwnershipCancel extends BaseCommand<typeof AssistantsOwnershipCancel> {
  static description = 'Cancel or decline a pending assistant and scope ownership transfer. Neither owner changes.'
  static examples = ['modus assistants ownership cancel 6af0d61e-6e80-46e3-9a2a-5a4378ce5a86']
  static args = { id: Args.string({ description: 'Assistant id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.cancelAssistantOwnershipTransfer(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
