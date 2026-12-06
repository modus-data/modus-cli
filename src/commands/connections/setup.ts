import { Args } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class GetSetup extends BaseCommand<typeof GetSetup> {
  static description = 'Show authentication methods and required input fields for an integration.'
  static examples = ['<%= config.bin %> connections setup PLATFORM']
  static args = { platform: Args.string({ required: true, description: 'Catalog platform key.' }) }
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.connections.getSetup(this.args.platform)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
