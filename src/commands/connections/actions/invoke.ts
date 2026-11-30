import { Args, Flags } from '@oclif/core'
import type { InvokeConnectionAction } from '@getmodus/sdk'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'
export default class ConnectionActionsInvoke extends BaseCommand<typeof ConnectionActionsInvoke> {
  static description = 'Invoke an action on a connection.'
  static examples = ['<%= config.bin %> connections actions invoke CONNECTION_ID OPERATION --file request.json']
  static args = { id: Args.string({ required: true }), operation: Args.string({ required: true }) }
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const body = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const client = await this.modusClient()
    const result = await client.connections.invokeAction(this.args.id, this.args.operation, body as unknown as InvokeConnectionAction)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
