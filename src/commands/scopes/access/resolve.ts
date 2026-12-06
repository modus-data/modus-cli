import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesAccessResolve extends BaseCommand<typeof ScopesAccessResolve> {
  static description = 'Grant individual access on any scope, dismiss as owner, or withdraw your request. Existing access for other people and groups is preserved.'
  static examples = ['<%= config.bin %> scopes access resolve 42 00000000-0000-4000-a000-000000000001 --status granted --permission use', '<%= config.bin %> scopes access resolve 42 00000000-0000-4000-a000-000000000001 --status dismissed']
  static args = { id: Args.string({ description: 'Scope id.', required: true }), requestId: Args.string({ description: 'Access request id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags,
    status: Flags.string({ description: 'Request outcome. Granted immediately adds individual access. Owner decisions require scopes:write.', options: ['granted', 'dismissed', 'withdrawn'], required: true }),
    permission: Flags.string({ description: 'Use or Manage; required when granting.', options: ['use', 'manage'] }),
    message: Flags.string({ description: 'Optional reply sent to the requester.' }),
  }
  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.accessRequests(this.args.id).resolve(this.args.requestId, {
      status: this.flags.status as 'granted' | 'dismissed' | 'withdrawn',
      ...(this.flags.permission ? { permission: this.flags.permission as 'use' | 'manage' } : {}),
      ...(this.flags.message ? { message: this.flags.message } : {}),
    })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
