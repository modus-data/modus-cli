import { Args } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesConversationsUploadContent extends BaseCommand<typeof ScopesConversationsUploadContent> {
  static description = 'Get a URL for the parsed content of an uploaded file.'
  static args = {
    threadId: Args.string({ description: 'Thread id.', required: true }),
    uploadId: Args.string({ description: 'Upload id.', required: true }),
    fileName: Args.string({ description: 'Uploaded file name.', required: true }),
  }
  static flags = { ...BaseCommand.baseFlags }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const result = await client.scopes.getUploadContentUrl(this.args.threadId, this.args.uploadId, { fileName: this.args.fileName })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
