import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'

export default class ScopesBuildResume extends BaseCommand<typeof ScopesBuildResume> {
  static description = 'Answer a scope builder publish approval.'
  static args = { id: Args.string({ description: 'Scope id.', required: true }), runId: Args.string({ description: 'Builder run id.', required: true }) }
  static flags = {
    ...BaseCommand.baseFlags,
    session: Flags.string({ description: 'Builder session id.', required: true }),
    decision: Flags.string({ description: 'Approval decision.', options: ['approve', 'deny'], required: true }),
    file: Flags.string({ description: 'JSON file containing the approval target.' }),
    body: Flags.string({ description: "Read the approval target from stdin ('-')." }),
    json: Flags.boolean({ description: 'Print structured run events.' }),
  }
  async run(): Promise<void> {
    const target = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    if (typeof target.toolName !== 'string' || !target.args || typeof target.args !== 'object' || Array.isArray(target.args)) {
      this.error('Approval target must contain toolName and args.')
    }
    const client = await this.modusClient()
    const chat = client.scopes.resumeBuild(this.args.id, this.args.runId, {
      sessionId: this.flags.session, decision: this.flags.decision as 'approve' | 'deny',
      approvalTarget: { toolName: target.toolName as string, args: target.args as Record<string, unknown> },
    })
    if (this.flags.json) for await (const event of chat.eventStream()) this.log(JSON.stringify(event))
    else { for await (const token of chat.textStream()) process.stdout.write(token); process.stdout.write('\n') }
  }
}
