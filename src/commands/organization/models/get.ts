import { BaseCommand } from '../../../base-command.js'

export default class OrganizationModelsGet extends BaseCommand<typeof OrganizationModelsGet> {
  static description = "Get organization model availability."
  static examples = ["<%= config.bin %> organization models get"]

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.users.getModelSettings()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
