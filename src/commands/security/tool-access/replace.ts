import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class SecurityToolAccessReplace extends BaseCommand<typeof SecurityToolAccessReplace> {
  static description = 'Replace organization tool exclusions for workspace and personal connections. Applies to existing scopes too. Send {"exclusions":[]} to allow every tool.'
  static examples = ['<%= config.bin %> security tool-access replace --file request.json']
  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const result = await mgmt.security.replaceToolExclusions(input as Parameters<typeof mgmt.security.replaceToolExclusions>[0])
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
