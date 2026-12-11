import { Flags } from '@oclif/core'
import type { UpdateModelRouting } from '@getmodus/sdk/management'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'
export default class LlmUpdateRouting extends BaseCommand<typeof LlmUpdateRouting> {
  static description = 'Update model routing configuration.'
  static examples = ['<%= config.bin %> llm update-routing --file routing.json']
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const body = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const management = await this.modusManagement()
    const result = await management.llm.updateModelRouting(body as unknown as UpdateModelRouting)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
