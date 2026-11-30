import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'
export default class ConnectionsRead extends BaseCommand<typeof ConnectionsRead> {
  static description = 'Run a platform-declared read on a connection.'
  static examples = ['<%= config.bin %> connections read CONNECTION_ID query --file input.json']
  static args = { id: Args.string({ required: true }), operation: Args.string({ required: true }) }
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const input = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const client = await this.modusClient()
    const result = await client.connections.read(this.args.id, this.args.operation, input)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
