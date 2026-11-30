import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ScopesDescriptionGenerate extends BaseCommand<typeof ScopesDescriptionGenerate> {
  static description = 'Generate a description for a scope.'
  static args = { id: Args.string({ description: 'Scope id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request body.' }), body: Flags.string({ description: "Read a JSON request body from stdin ('-')." }) }

  async run(): Promise<void> {
    const request = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.generateDescription(this.args.id, request as Parameters<typeof mgmt.scopes.generateDescription>[1])
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
