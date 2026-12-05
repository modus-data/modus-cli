import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class UsageGetUserActivity extends BaseCommand<typeof UsageGetUserActivity> {
  static description = 'Get user activity over a time window.'
  static examples = ['<%= config.bin %> usage user-activity --since 2026-05-01T00:00:00Z --until 2026-05-08T00:00:00Z']

  static flags = {
    ...BaseCommand.baseFlags,
    'window-since': Flags.string({ description: 'Start of the custom user ranking window.' }),
    'window-until': Flags.string({ description: 'End of the custom user ranking window.' }),
    'sa-window-since': Flags.string({ description: 'Start of the service-account ranking window.' }),
    'sa-window-until': Flags.string({ description: 'End of the service-account ranking window.' }),
    'include-modus-employees': Flags.boolean({ description: 'Include employee activity when the caller has permission.' }),
    since: Flags.string({ description: 'ISO-8601 start of the window.', required: true }),
    until: Flags.string({ description: 'ISO-8601 end of the window.', required: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const report = await mgmt.usage.getUserActivity({
      since: this.flags['since'],
      until: this.flags['until'],
      window_since: this.flags['window-since'],
      window_until: this.flags['window-until'],
      sa_window_since: this.flags['sa-window-since'],
      sa_window_until: this.flags['sa-window-until'],
      include_modus_employees: this.flags['include-modus-employees'],
    })
    this.print(report, () => JSON.stringify(report, null, 2))
  }
}
