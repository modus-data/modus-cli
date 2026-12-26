import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { formatCustomItemsDeletion } from '../../../custom-items-output.js'

export default class CustomItemsPrune extends BaseCommand<typeof CustomItemsPrune> {
  static description =
    'Remove stale entities, fields and samples from one collection. Supply the complete set of external IDs to keep on every page. Use --validate-only to preview.'

  static examples = [
    '<%= config.bin %> context custom-items prune --source-id billing-db --collection-id contracts --external-id-to-keep c-1 --external-id-to-keep c-2 --validate-only',
  ]

  static flags = {
    ...BaseCommand.baseFlags,
    'source-id': Flags.string({ description: 'Source containing the collection.', required: true }),
    'collection-id': Flags.string({ description: 'Collection to prune.', required: true }),
    'external-id-to-keep': Flags.string({
      description: 'Repeat for every external ID to retain. All other entities and their fields and samples are removed.',
      multiple: true,
      required: true,
    }),
    'validate-only': Flags.boolean({ description: 'Preview matching items without deleting them.' }),
    cursor: Flags.string({ description: 'Continuation cursor from the previous page.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.context.customItems.prune(this.flags['source-id'], this.flags['collection-id'], {
      externalIdsToKeep: this.flags['external-id-to-keep'],
      validateOnly: this.flags['validate-only'],
      cursor: this.flags.cursor,
    })
    this.print(result, () => formatCustomItemsDeletion(result))
  }
}
