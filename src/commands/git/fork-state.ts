import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class GitForkState extends BaseCommand<typeof GitForkState> {
  static description = 'Find the organization fork for a Git connection.'
  static examples = ['<%= config.bin %> git fork-state --connection-id CONNECTION_ID']
  static flags = { ...BaseCommand.baseFlags, 'connection-id': Flags.string({ required: true, description: 'Git connection ID.' }) }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.git.getForkState({ connectionId: this.flags['connection-id'] })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
