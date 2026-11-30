import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class DirectorySyncMapGroups extends BaseCommand<typeof DirectorySyncMapGroups> {
  static description = 'Convert native member groups to groups backed by the organization’s directory.'
  static examples = ['<%= config.bin %> directory-sync map-groups --mapping PLACEHOLDER_MEMBER_GROUP_UID=PLACEHOLDER_EXTERNAL_ID']
  static flags = {
    ...BaseCommand.baseFlags,
    mapping: Flags.string({ description: 'One member-group UID and directory-group ID joined by =. Repeat to map several.', required: true, multiple: true }),
  }

  async run(): Promise<void> {
    const mappings = this.flags.mapping.map(mapping => {
      const separator = mapping.indexOf('=')
      if (separator < 1 || separator === mapping.length - 1) this.error('Each --mapping must be MEMBER_GROUP_UID=EXTERNAL_ID.')
      return { memberGroupUid: mapping.slice(0, separator), externalGroupId: mapping.slice(separator + 1) }
    })
    const management = await this.modusManagement()
    const result = await management.directorySync.mapGroups({ mappings })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
