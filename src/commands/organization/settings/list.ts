import { BaseCommand } from '../../../base-command.js'

export default class OrganizationSettingsList extends BaseCommand<typeof OrganizationSettingsList> {
  static description = "List the organization's settings."
  static examples = ["<%= config.bin %> organization settings list"]

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.users.listOrganizationSettings()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
