import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'

export default class SupportTicketsCreate extends BaseCommand<typeof SupportTicketsCreate> {
  static description = "Create a support ticket for the active org."
  static examples = ["<%= config.bin %> support-tickets create --file request.json"]

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.users.createSupportTicket>[0]
    const result = await mgmt.users.createSupportTicket(request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
