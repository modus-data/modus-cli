import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'

export default class PreferencesSet extends BaseCommand<typeof PreferencesSet> {
  static description = "Set one of the caller's preferences."
  static examples = ["<%= config.bin %> preferences set PLACEHOLDER_KEY --file request.json"]

  static args = {
    key: Args.string({ description: "key for this request.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.users.setPreference>[1]
    const result = await mgmt.users.setPreference(this.args.key, request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
