import { Args, Flags } from '@oclif/core'
import type { UpdateConnectionGroupAccess } from '@getmodus/sdk/management'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'
export default class ConnectionUpdateAccess extends BaseCommand<typeof ConnectionUpdateAccess> {
  static description = 'Update the group access of a connection. Each group gets `use` and `manage`; `manage` includes `use`, so a group with `manage` alone is stored with both.'
  static examples = ['<%= config.bin %> connections update-access CONNECTION_ID --file access.json']
  static args = { id: Args.string({ required: true, description: 'Connection ID.' }) }
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read the request as JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const body = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const management = await this.modusManagement()
    const result = await management.connections.updateAccess(this.args.id, body as unknown as UpdateConnectionGroupAccess)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
