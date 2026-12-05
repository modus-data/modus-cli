import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ScopesConversationsUploadUrl extends BaseCommand<typeof ScopesConversationsUploadUrl> {
  static description = 'Create an upload URL for a conversation file.'
  static args = { threadId: Args.string({ description: 'Thread id.', required: true }) }
  static flags = {
    ...BaseCommand.baseFlags,
    'file-name': Flags.string({ description: 'Original file name.', required: true }),
    'content-type': Flags.string({ description: 'File MIME type.', required: true }),
    'file-size': Flags.integer({ description: 'File size in bytes.', required: true }),
  }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const result = await client.scopes.createUploadUrl(this.args.threadId, {
      fileName: this.flags['file-name'], contentType: this.flags['content-type'], fileSize: this.flags['file-size'],
    })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
