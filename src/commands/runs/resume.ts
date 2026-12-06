import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class RunsResume extends BaseCommand<typeof RunsResume> {
  static description =
    'Resume a run awaiting approval, a connection, or credential renewal. Replace PLACEHOLDER_RUN_ID and PLACEHOLDER_SESSION_ID with values from the run or `runs list-active`.'

  static examples = [
    '<%= config.bin %> runs resume PLACEHOLDER_RUN_ID --session PLACEHOLDER_SESSION_ID --decision approve',
    '<%= config.bin %> runs resume PLACEHOLDER_RUN_ID --session PLACEHOLDER_SESSION_ID --decision approve --auto-approve-conversation --auto-approve-tool PLACEHOLDER_TOOL_NAME',
    '<%= config.bin %> runs resume PLACEHOLDER_RUN_ID --session PLACEHOLDER_SESSION_ID --decision deny --json',
    '<%= config.bin %> runs resume PLACEHOLDER_RUN_ID --session PLACEHOLDER_SESSION_ID --decision reauthorize --interrupt-id PLACEHOLDER_INTERRUPT_ID',
  ]

  static args = {
    runId: Args.string({ description: 'Run id.', required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    session: Flags.string({ description: "The run's session id.", required: true }),
    'auto-approve-conversation': Flags.boolean({ description: 'For chats without a named scope, limit the selected tool’s auto-approval to this conversation.', dependsOn: ['auto-approve-tool'] }),
    'auto-approve-tool': Flags.string({ description: 'Exact tool name from the approval request. Only this tool is auto-approved, including with different inputs.' }),
    'auto-approve-operation': Flags.string({ description: 'Exact operation from the approval request for a tool that dispatches multiple actions.', dependsOn: ['auto-approve-tool'] }),
    'interrupt-id': Flags.string({ description: 'ID of the pending action to answer. Required for reauthorize; otherwise omit to answer the first pending action.' }),
    decision: Flags.string({
      description: 'Decision that resumes the run.',
      options: ['approve', 'deny', 'connected', 'cancelled', 'reauthorize'],
      required: true,
    }),
    json: Flags.boolean({ description: 'Emit structured SSE-derived events instead of raw streamed text.' }),
  }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const toolName = this.flags['auto-approve-tool']
    if (toolName && !this.flags['auto-approve-conversation']) this.error('Choose --auto-approve-conversation, or save a scope permission with scopes set-write-approval.')
    const actions = toolName ? [{ toolName, ...(this.flags['auto-approve-operation'] ? { operation: this.flags['auto-approve-operation'] } : {}) }] : []
    const stream = client.workflows.runs.resume(this.args.runId, {
      sessionId: this.flags.session,
      ...(this.flags['auto-approve-conversation'] ? { config: { writeApproval: { kind: 'conversation' as const, id: this.flags.session, actions },
      } } : {}),
      interruptId: this.flags['interrupt-id'],
      decision: this.flags.decision as 'approve' | 'deny' | 'connected' | 'cancelled' | 'reauthorize',
    })
    await this.printRunEvents(stream, this.flags.json)
  }
}
