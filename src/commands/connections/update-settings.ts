import { Args, Flags } from '@oclif/core'
import type { UpdateConnectionSettings } from '@getmodus/sdk/management'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'
export default class ConnectionUpdateSettings extends BaseCommand<typeof ConnectionUpdateSettings> {
  static description = 'Update settings for a connection.'
  static examples = ['<%= config.bin %> connections update-settings CONNECTION_ID --file request.json']
  static args = { id: Args.string({ required: true, description: 'Connection ID.' }) }
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const body = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const management = await this.modusManagement()
    const result = await management.connections.updateSettings(this.args.id, body as unknown as UpdateConnectionSettings)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
