import { Args } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class PreferencesReset extends BaseCommand<typeof PreferencesReset> {
  static description = "Reset one of the caller's preferences to the system default."
  static examples = ["<%= config.bin %> preferences reset PLACEHOLDER_KEY"]

  static args = {
    key: Args.string({ description: "key for this request.", required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    await mgmt.users.resetPreference(this.args.key)
    this.print({ success: true }, () => "Reset one of the caller's preferences to the system default request completed.")
  }
}
