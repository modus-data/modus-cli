import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextArtifactCommentsReply extends BaseCommand<typeof ContextArtifactCommentsReply> {
  static description = "Reply to an artifact comment thread."
  static examples = ["<%= config.bin %> context artifact-comments reply dashboard PLACEHOLDER_ID PLACEHOLDER_THREAD_ID --file request.json"]

  static args = {
    kind: Args.string({ description: "kind for this request.", required: true }),
    id: Args.string({ description: "Artifact ID.", required: true }),
    threadId: Args.string({ description: "Comment thread ID.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.artifactComments.reply>[3]
    const result = await mgmt.context.artifactComments.reply(this.args.kind, this.args.id, this.args.threadId, request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
