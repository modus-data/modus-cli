import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'

export default class AssistantsUpdate extends BaseCommand<typeof AssistantsUpdate> {
  static description = 'Update personal assistants.'
  static args = { id: Args.string({ description: 'Assistant id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'JSON request file.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const request = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.updateAssistant(this.args.id, request as Parameters<typeof mgmt.scopes.updateAssistant>[1])
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
