import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextSuggestionsResume extends BaseCommand<typeof ContextSuggestionsResume> {
  static description = 'Approve or deny the proposed change in a Context suggestion discussion.'
  static examples = [
    '<%= config.bin %> context suggestions resume PLACEHOLDER_SUGGESTION_ID PLACEHOLDER_RUN_ID --session review-1 --decision deny',
    '<%= config.bin %> context suggestions resume PLACEHOLDER_SUGGESTION_ID PLACEHOLDER_RUN_ID --session review-1 --decision approve --file approval-target.json',
  ]

  static args = {
    suggestionId: Args.string({ description: 'Context suggestion ID.', required: true }),
    runId: Args.string({ description: 'ID of the interrupted discussion run.', required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    session: Flags.string({ description: 'Session ID of the discussion.', required: true }),
    'interrupt-id': Flags.string({ description: 'ID of the pending action to answer. Omit to answer the first matching action.' }),
    decision: Flags.string({ description: 'Answer to the pending approval.', options: ['approve', 'deny'], required: true }),
    file: Flags.string({ description: 'JSON file containing the pending approval toolName and args. Required for approval unless using --body.' }),
    body: Flags.string({ description: "Pass '-' to read the pending approval target from stdin." }),
    json: Flags.boolean({ description: 'Emit structured events instead of raw streamed text.' }),
  }

  async run(): Promise<void> {
    const decision = this.flags.decision as 'approve' | 'deny'
    let approvalTarget: { toolName: string; args: Record<string, unknown> } | undefined
    if (decision === 'approve' || this.flags.file !== undefined || this.flags.body !== undefined) {
      const { toolName, args } = await readJsonBody(this.flags)
      if (typeof toolName !== 'string' || !toolName || !args || typeof args !== 'object' || Array.isArray(args)) {
        this.error('Pass the pending approval target with --file or --body -. Include toolName and args.')
      }
      approvalTarget = { toolName, args: args as Record<string, unknown> }
    }
    const client = await this.modusClient()
    const stream = client.workflows.runs.resumeSuggestion(this.args.suggestionId, this.args.runId, {
      sessionId: this.flags.session,
      decision,
      approvalTarget,
      interruptId: this.flags['interrupt-id'],
    })
    await this.printRunEvents(stream, this.flags.json)
  }
}
