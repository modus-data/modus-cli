import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
export default class LlmComplete extends BaseCommand<typeof LlmComplete> {
  static description = 'Generate a text completion.'
  static examples = ['<%= config.bin %> llm complete --prompt "Summarize this"']
  static flags = { ...BaseCommand.baseFlags, prompt: Flags.string({ required: true }), 'system-prompt': Flags.string(), temperature: Flags.string({ description: 'Sampling temperature.' }), 'max-tokens': Flags.integer({ description: 'Maximum generated tokens.' }) }
  async run(): Promise<void> {
    const client = await this.modusClient()
    const result = await client.completions.create({ prompt: this.flags.prompt, systemPrompt: this.flags['system-prompt'], temperature: this.flags.temperature === undefined ? undefined : Number(this.flags.temperature), maxTokens: this.flags['max-tokens'] })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
