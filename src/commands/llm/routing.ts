import { BaseCommand } from '../../base-command.js'
export default class LlmRouting extends BaseCommand<typeof LlmRouting> {
  static description = 'Get model routing configuration.'
  static examples = ['<%= config.bin %> llm routing']
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.llm.getModelRouting()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
