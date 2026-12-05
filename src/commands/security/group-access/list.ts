import { BaseCommand } from '../../../base-command.js'

export default class SecurityGroupAccessList extends BaseCommand<typeof SecurityGroupAccessList> {
  static description = "List group sensitivity access."
  static examples = ["<%= config.bin %> security group-access list"]

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.security.listGroupAccess()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
