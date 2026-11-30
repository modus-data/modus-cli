import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextSuggestionsDismiss extends BaseCommand<typeof ContextSuggestionsDismiss> {
  static description = 'Dismiss an open context suggestion.'
  static examples = ['<%= config.bin %> context suggestions dismiss SUGGESTION_ID']
  static flags = { ...BaseCommand.baseFlags }

  static args = {
    id: Args.string({ description: 'Suggestion identifier.', required: true }),
  }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.context.suggestions.dismiss(this.args.id)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
