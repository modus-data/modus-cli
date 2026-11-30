import { BaseCommand } from '../../base-command.js'

export default class PreferencesList extends BaseCommand<typeof PreferencesList> {
  static description = "List the caller's preferences."
  static examples = ["<%= config.bin %> preferences list"]

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.users.listPreferences()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
