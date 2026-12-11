import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextArtifactCommentsUpdate extends BaseCommand<typeof ContextArtifactCommentsUpdate> {
  static description = 'Assign or resolve a comment thread, or edit your own message. For a message edit, send message.id, message.expectedBody (the exact current text), and message.body. Edits preserve the pin, clear mention tags, and return 409 if the text changed.'
  static examples = [
    '<%= config.bin %> context artifact-comments update dashboard PLACEHOLDER_ID PLACEHOLDER_THREAD_ID --file request.json',
    `echo '{"message":{"id":"PLACEHOLDER_MESSAGE_ID","expectedBody":"Review Q3","body":"Review Q4"}}' | <%= config.bin %> context artifact-comments update dashboard PLACEHOLDER_ID PLACEHOLDER_THREAD_ID --body -`,
  ]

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
    const request = input as Parameters<typeof mgmt.context.artifactComments.update>[3]
    await mgmt.context.artifactComments.update(this.args.kind, this.args.id, this.args.threadId, request)
    this.print({ success: true }, () => "Update an artifact comment thread request completed.")
  }
}
