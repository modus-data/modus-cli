import { Flags } from '@oclif/core'
import type { ReplaceModelRouting } from '@getmodus/sdk/management'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'
export default class LlmReplaceRouting extends BaseCommand<typeof LlmReplaceRouting> {
  static description = 'Replace model routing configuration.'
  static examples = ['<%= config.bin %> llm replace-routing --file routing.json']
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const body = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const management = await this.modusManagement()
    const result = await management.llm.replaceModelRouting(body as unknown as ReplaceModelRouting)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
