import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextSuggestionsUndo extends BaseCommand<typeof ContextSuggestionsUndo> {
  static description = 'Undo a resolution and reopen its context suggestion.'
  static examples = ['<%= config.bin %> context suggestions undo SUGGESTION_ID']
  static flags = { ...BaseCommand.baseFlags }

  static args = {
    id: Args.string({ description: 'Suggestion identifier.', required: true }),
  }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.context.suggestions.undo(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
