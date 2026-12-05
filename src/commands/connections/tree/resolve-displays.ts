import { Args, Flags } from '@oclif/core'
import type { ResolveWorkspaceTreeDisplays } from '@getmodus/sdk/management'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'
export default class TreeResolveDisplays extends BaseCommand<typeof TreeResolveDisplays> {
  static description = 'Resolve workspace tree display labels.'
  static examples = ['<%= config.bin %> connections tree resolve-displays CONNECTION_ID --file paths.json']
  static args = { id: Args.string({ required: true, description: 'Connection ID.' }) }
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const body = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const management = await this.modusManagement()
    const result = await management.connections.resolveTreeDisplays(this.args.id, body as unknown as ResolveWorkspaceTreeDisplays)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
