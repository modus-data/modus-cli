import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextSuggestionsDiscuss extends BaseCommand<typeof ContextSuggestionsDiscuss> {
  static description = 'Start or continue a discussion for a Context suggestion. Use --json to see the pending approval tool name and arguments, and review the proposed edit before approving it.'
  static examples = [
    '<%= config.bin %> context suggestions discuss PLACEHOLDER_SUGGESTION_ID --session review-1 --message "Explain the proposed change." --json',
  ]

  static args = {
    suggestionId: Args.string({ description: 'Context suggestion ID.', required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    session: Flags.string({ description: 'Session ID to reuse for follow-up turns.', required: true }),
    message: Flags.string({ description: 'Message to the suggestion assistant.', required: true }),
    json: Flags.boolean({ description: 'Emit structured events instead of raw streamed text.' }),
  }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const stream = client.workflows.runs.createSuggestion(this.args.suggestionId, {
      sessionId: this.flags.session,
      message: this.flags.message,
    })
    await this.printRunEvents(stream, this.flags.json)
  }
}
