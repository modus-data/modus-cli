import { BaseCommand } from '../../../base-command.js'

export default class SecurityOverridesList extends BaseCommand<typeof SecurityOverridesList> {
  static description = "List sensitivity level overrides."
  static examples = ["<%= config.bin %> security overrides list"]

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.security.listOverrides()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
