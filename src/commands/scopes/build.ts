import { randomUUID } from 'node:crypto'
import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class ScopesBuild extends BaseCommand<typeof ScopesBuild> {
  static description = 'Run a scope builder turn.'
  static args = {
    id: Args.string({ description: 'Scope id.', required: true }),
    message: Args.string({ description: 'Builder message.', required: true }),
  }
  static flags = { ...BaseCommand.baseFlags, thread: Flags.string({ description: 'Continue an existing builder session.' }), json: Flags.boolean({ description: 'Print structured run events.' }) }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const sessionId = this.flags.thread ?? randomUUID()
    const chat = client.scopes.build(this.args.id, this.args.message, { threadId: sessionId })
    if (this.flags.json) {
      this.log(JSON.stringify({ type: 'builder_session', sessionId }))
      for await (const event of chat.eventStream()) this.log(JSON.stringify(event))
    } else {
      for await (const token of chat.textStream()) process.stdout.write(token)
      process.stdout.write('\n')
      const result = await chat
      if (result.approval) this.log(JSON.stringify({ runId: result.runId, sessionId, approval: result.approval }))
    }
  }
}
