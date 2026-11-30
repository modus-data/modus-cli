import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class AssistantsHistory extends BaseCommand<typeof AssistantsHistory> {
  static description = 'Read your assistant conversation history.'
  static args = { threadId: Args.string({ description: 'Assistant conversation thread id.', required: true }) }
  static flags = { ...BaseCommand.baseFlags, before: Flags.integer({ description: 'Read messages before this index.' }) }
  async run(): Promise<void> {
    const client = await this.modusClient()
    const result = await client.scopes.getAssistantHistory(this.args.threadId, { beforeMessageIndex: this.flags.before })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
