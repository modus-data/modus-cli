import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesConversationsFinalizeUpload extends BaseCommand<typeof ScopesConversationsFinalizeUpload> {
  static description = 'Finalize a conversation file upload.'
  static args = {
    threadId: Args.string({ description: 'Thread id.', required: true }),
    uploadId: Args.string({ description: 'Upload id.', required: true }),
    fileName: Args.string({ description: 'File name returned by upload-url.', required: true }),
  }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const result = await client.scopes.finalizeUpload(this.args.threadId, this.args.uploadId, { fileName: this.args.fileName })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
