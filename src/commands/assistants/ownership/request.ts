import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class AssistantsOwnershipRequest extends BaseCommand<typeof AssistantsOwnershipRequest> {
  static description = 'Request ownership transfer of an assistant and its connected scope. Both remain yours until the recipient accepts.'
  static examples = ['modus assistants ownership request 6af0d61e-6e80-46e3-9a2a-5a4378ce5a86 --new-owner user_recipient']
  static args = { id: Args.string({ description: 'Assistant id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags , 'new-owner': Flags.string({ description: 'Organization member who will own the assistant and scope.', required: true }) }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.requestAssistantOwnershipTransfer(this.args.id, { newOwnerUserId: this.flags['new-owner'] })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
