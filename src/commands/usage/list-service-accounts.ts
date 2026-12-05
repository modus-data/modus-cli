import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class UsageListServiceAccounts extends BaseCommand<typeof UsageListServiceAccounts> {
  static description = 'List service accounts with usage in a time window.'
  static examples = ['<%= config.bin %> usage list-service-accounts --since 2026-05-01T00:00:00Z --until 2026-05-08T00:00:00Z']

  static flags = {
    ...BaseCommand.baseFlags,
    since: Flags.string({ description: 'ISO-8601 start of the window.', required: true }),
    until: Flags.string({ description: 'ISO-8601 end of the window.', required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const report = await mgmt.usage.listServiceAccounts({
      since: this.flags['since'],
      until: this.flags['until'],
    })
    this.print(report, () => JSON.stringify(report, null, 2))
  }
}
