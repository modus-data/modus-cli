import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesAccessRequest extends BaseCommand<typeof ScopesAccessRequest> {
  static description = 'Request Use or Manage access from the scope owner. Repeats retry the owner notification safely.'
  static examples = ['<%= config.bin %> scopes access request 42 --permission use --message "Support review"', '<%= config.bin %> scopes access request 42 --permission manage --duration-minutes 60']
  static args = { id: Args.string({ description: 'Scope id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags,
    permission: Flags.string({ description: 'Access to request. The owner chooses the final grant.', options: ['use', 'manage'], required: true }),
    'duration-minutes': Flags.integer({ description: 'Temporary access duration in minutes from approval (1–525600). Omit for permanent access.', min: 1, max: 525600 }),
    message: Flags.string({ description: 'Optional reason shared with the owner.' }),
  }
  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.accessRequests(this.args.id).create({ permission: this.flags.permission as 'use' | 'manage', ...(this.flags['duration-minutes'] !== undefined ? { durationMinutes: this.flags['duration-minutes'] } : {}), ...(this.flags.message ? { message: this.flags.message } : {}) })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
