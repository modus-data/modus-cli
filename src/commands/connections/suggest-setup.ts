import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
export default class SuggestSetup extends BaseCommand<typeof SuggestSetup> {
  static description = 'Get connection setup suggestions.'
  static args = { platform: Args.string({ required: true }) }
  static flags = { ...BaseCommand.baseFlags, method: Flags.string({ required: true }), mode: Flags.string({ options: ['workspace', 'personal'], required: true }) }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.suggestSetup(this.args.platform, { method: this.flags.method, mode: this.flags.mode as 'workspace' | 'personal' })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
