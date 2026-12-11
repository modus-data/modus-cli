import { BaseCommand } from '../../../base-command.js'

export default class LlmModelsGet extends BaseCommand<typeof LlmModelsGet> {
  static description = "Get organization model availability."
  static examples = ["<%= config.bin %> llm models get"]

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.llm.getModelAvailability()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
