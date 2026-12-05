import { Args } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class DirectorySyncMapGroup extends BaseCommand<typeof DirectorySyncMapGroup> {
  static description = 'Convert one native member group to a directory-backed group.'
  static examples = ['<%= config.bin %> directory-sync map-group PLACEHOLDER_MEMBER_GROUP_UID PLACEHOLDER_EXTERNAL_ID']
  static args = {
    memberGroupUid: Args.string({ description: 'Native member group UID.', required: true }),
    externalGroupId: Args.string({ description: 'Directory group provider ID.', required: true }),
  }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.directorySync.mapGroup(this.args.memberGroupUid, { externalGroupId: this.args.externalGroupId })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
