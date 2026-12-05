import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextArtifactCommentsCreate extends BaseCommand<typeof ContextArtifactCommentsCreate> {
  static description = "Add an artifact comment."
  static examples = ["<%= config.bin %> context artifact-comments create dashboard PLACEHOLDER_ID --file request.json"]

  static args = {
    kind: Args.string({ description: "kind for this request.", required: true }),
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
    const request = input as Parameters<typeof mgmt.context.artifactComments.create>[2]
    const result = await mgmt.context.artifactComments.create(this.args.kind, this.args.id, request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
