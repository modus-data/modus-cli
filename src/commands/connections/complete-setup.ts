import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'

export default class CompleteSetup extends BaseCommand<typeof CompleteSetup> {
  static description = 'Create or reconnect an integration using credentials or a completed authorization session.'
  static examples = ['<%= config.bin %> connections complete-setup PLATFORM --file request.json']
  static args = { platform: Args.string({ required: true, description: 'Catalog platform key.' }) }
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const request = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const result = await management.connections.completeSetup(this.args.platform, request as Parameters<typeof management.connections.completeSetup>[1])
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
