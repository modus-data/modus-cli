import { Args } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class DirectorySyncUseGroup extends BaseCommand<typeof DirectorySyncUseGroup> {
  static description = 'Attach a directory group and start syncing its members.'
  static examples = ['<%= config.bin %> directory-sync use-group PLACEHOLDER_EXTERNAL_ID']
  static args = { externalId: Args.string({ description: 'Directory group provider ID.', required: true }) }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.directorySync.useGroup(this.args.externalId)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
