import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextSuggestionsApprove extends BaseCommand<typeof ContextSuggestionsApprove> {
  static description = 'Apply a resolution option to an open context suggestion.'
  static examples = ['<%= config.bin %> context suggestions approve SUGGESTION_ID 0']
  static flags = { ...BaseCommand.baseFlags }

  static args = {
    id: Args.string({ description: 'Suggestion identifier.', required: true }),
    optionIndex: Args.integer({ description: 'Zero-based resolution option index.', required: true, min: 0 }),
  }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.context.suggestions.approve(this.args.id, { optionIndex: this.args.optionIndex })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
