import { Args, Flags } from '@oclif/core'
import type { UpdateWorkspaceAccess } from '@getmodus/sdk/management'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'
export default class ConnectionUpdateWorkspaceAccess extends BaseCommand<typeof ConnectionUpdateWorkspaceAccess> {
  static description = 'Update a connection.'
  static examples = ['<%= config.bin %> connections update-workspace-access CONNECTION_ID --file request.json']
  static args = { id: Args.string({ required: true, description: 'Connection ID.' }) }
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const body = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const management = await this.modusManagement()
    const result = await management.connections.updateWorkspaceAccess(this.args.id, body as unknown as UpdateWorkspaceAccess)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
