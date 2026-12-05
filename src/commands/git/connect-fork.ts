import { Args, Flags } from '@oclif/core'
import type { ConnectGitFork } from '@getmodus/sdk/management'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'

export default class GitConnectFork extends BaseCommand<typeof GitConnectFork> {
  static description = 'Connect the detected organization fork.'
  static examples = ['<%= config.bin %> git connect-fork CONNECTION_ID']
  static args = { connectionId: Args.string({ description: 'Git connection ID.', required: true }) }
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read the request as JSON from stdin ('-')." }) }

  async run(): Promise<void> {
    const body = this.flags.file || this.flags.body ? await readJsonBody({ file: this.flags.file, body: this.flags.body }) : {}
    const management = await this.modusManagement()
    const result = await management.git.connectFork(this.args.connectionId, body as unknown as ConnectGitFork)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
