import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class SecurityOverridesReplace extends BaseCommand<typeof SecurityOverridesReplace> {
  static description = "Replace sensitivity level overrides."
  static examples = ["<%= config.bin %> security overrides replace --file request.json"]

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.security.replaceOverrides>[0]
    const result = await mgmt.security.replaceOverrides(request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
