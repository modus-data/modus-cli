import { BaseCommand } from '../../base-command.js'

export default class SupportTicketsList extends BaseCommand<typeof SupportTicketsList> {
  static description = "List support tickets for the active org."
  static examples = ["<%= config.bin %> support-tickets list"]

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.users.listSupportTickets()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
