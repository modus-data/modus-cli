import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextArtifactsSaveEdition extends BaseCommand<typeof ContextArtifactsSaveEdition> {
  static description = "Save an artifact edition from a conversation."
  static examples = ["<%= config.bin %> context artifacts save-edition PLACEHOLDER_ID --file request.json"]

  static args = {
    id: Args.string({ description: "Artifact ID.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.artifacts.saveEdition>[1]
    const result = await mgmt.context.artifacts.saveEdition(this.args.id, request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
