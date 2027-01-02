import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesContextCheckMembership extends BaseCommand<typeof ScopesContextCheckMembership> {
  static description =
    "Check which context items are in a scope's draft or published context. Items that are unknown, deleted, not visible to you or outside the context are left out."

  static examples = [
    '<%= config.bin %> scopes context check-membership 42 --item-id item_1 --item-id item_2',
    '<%= config.bin %> scopes context check-membership 42 --item-id item_1 --version published',
  ]

  static args = {
    id: Args.string({ description: 'Scope id.', required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    'item-id': Flags.string({
      description: 'Context item id to check (repeat for more, up to 200).',
      multiple: true,
      required: true,
    }),
    version: Flags.option({
      options: ['draft', 'published'] as const,
      description: 'Scope version to check. Defaults to the draft when one exists, otherwise the published version.',
    })(),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const membership = await mgmt.scopes.context(this.args.id).checkMembership({
      itemIds: this.flags['item-id'],
      version: this.flags.version,
    })
    this.print(membership, () => JSON.stringify(membership, null, 2))
  }
}
