import { Args, Flags } from '@oclif/core'
import type { UpdateConnectionProfiles } from '@getmodus/sdk/management'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'
export default class ConnectionUpdateProfiles extends BaseCommand<typeof ConnectionUpdateProfiles> {
  static description = 'Update a connection.'
  static examples = ['<%= config.bin %> connections update-profiles CONNECTION_ID --file request.json']
  static args = { id: Args.string({ required: true, description: 'Connection ID.' }) }
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const body = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const management = await this.modusManagement()
    const result = await management.connections.updateProfiles(this.args.id, body as unknown as UpdateConnectionProfiles)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
