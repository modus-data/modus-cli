import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextSuggestionsApprove extends BaseCommand<typeof ContextSuggestionsApprove> {
  static description = 'Apply a resolution option to an open context suggestion.'
  static examples = [
    '<%= config.bin %> context suggestions approve SUGGESTION_ID 0',
    '<%= config.bin %> context suggestions approve SUGGESTION_ID 0 --accept-changed-sources',
  ]
  static flags = {
    ...BaseCommand.baseFlags,
    'accept-changed-sources': Flags.boolean({ description: 'Apply the option although text the suggestion quotes has changed.', default: false }),
  }

  static args = {
    id: Args.string({ description: 'Suggestion identifier.', required: true }),
    optionIndex: Args.integer({ description: 'Zero-based resolution option index.', required: true, min: 0 }),
  }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.context.suggestions.approve(this.args.id, {
      optionIndex: this.args.optionIndex,
      ...(this.flags['accept-changed-sources'] ? { acceptChangedSources: true } : {}),
    })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
