import { Flags } from '@oclif/core'
import type { ConnectGitFork } from '@getmodus/sdk/management'
import { BaseCommand } from '../../base-command.js'
import { mergeJsonBody, readJsonBody } from '../../input.js'

export default class GitConnectFork extends BaseCommand<typeof GitConnectFork> {
  static description = 'Connect the detected organization fork.'
  static examples = ['<%= config.bin %> git connect-fork --connection-id CONNECTION_ID']
  static flags = { ...BaseCommand.baseFlags, 'connection-id': Flags.string({ description: 'Git connection ID.' }), file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read the request as JSON from stdin ('-')." }) }

  async run(): Promise<void> {
    const body = mergeJsonBody(await readJsonBody({ file: this.flags.file, body: this.flags.body }), { connectionId: this.flags['connection-id'] })
    if (typeof body.connectionId !== 'string' || !body.connectionId) this.error('A connection ID is required.', { exit: 3 })
    const management = await this.modusManagement()
    const result = await management.git.connectFork(body as unknown as ConnectGitFork)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
