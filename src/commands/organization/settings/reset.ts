import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class OrganizationSettingsReset extends BaseCommand<typeof OrganizationSettingsReset> {
  static description = "Reset one of the organization's settings to its default."
  static examples = ["<%= config.bin %> organization settings reset PLACEHOLDER_KEY"]

  static args = {
    key: Args.string({ description: "key for this request.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    await mgmt.users.resetOrganizationSetting(this.args.key)
    this.print({ success: true }, () => "Reset one of the organization's settings to its default request completed.")
  }
}
