import { BaseCommand } from '../../base-command.js'
export default class LlmProviders extends BaseCommand<typeof LlmProviders> {
  static description = 'List credential-free LLM provider metadata.'
  static examples = ['<%= config.bin %> llm providers']
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.llm.listProviders()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
