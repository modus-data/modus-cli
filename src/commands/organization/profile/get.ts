import { BaseCommand } from '../../../base-command.js'

export default class OrganizationProfileGet extends BaseCommand<typeof OrganizationProfileGet> {
  static description = "Get the active organization company profile."
  static examples = ["<%= config.bin %> organization profile get"]

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.users.getOrganizationProfile()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
