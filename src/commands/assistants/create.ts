import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'

export default class AssistantsCreate extends BaseCommand<typeof AssistantsCreate> {
  static description = 'Create personal assistants.'
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'JSON request file.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const request = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.createAssistant(request as Parameters<typeof mgmt.scopes.createAssistant>[0])
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
