import type { ActivateDirectorySync } from '@getmodus/sdk/management'
import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class DirectorySyncActivate extends BaseCommand<typeof DirectorySyncActivate> {
  static description = 'Activate directory synchronization or re-enable the directory tenant already on file.'
  static examples = [
    '<%= config.bin %> directory-sync activate --domain example.com --admin admin@example.com',
    '<%= config.bin %> directory-sync activate --provider PLACEHOLDER_PROVIDER',
  ]
  static flags = {
    ...BaseCommand.baseFlags,
    provider: Flags.string({ description: 'Optional provider ID. Defaults to Google Workspace.' }),
    domain: Flags.string({ description: 'Primary Workspace domain for Google Workspace.' }),
    admin: Flags.string({ description: 'Workspace administrator address for Google Workspace.' }),
    name: Flags.string({ description: 'Optional directory connection name.' }),
  }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.directorySync.activate({
      provider: this.flags.provider as ActivateDirectorySync['provider'],
      name: this.flags.name,
      workspaceDomain: this.flags.domain, bootstrapSubject: this.flags.admin,
    })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
