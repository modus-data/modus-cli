import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'

export default class RecordAdminConsent extends BaseCommand<typeof RecordAdminConsent> {
  static description = 'Record the provider callback for a pending admin-consent session.'
  static examples = ['<%= config.bin %> connections record-admin-consent --file request.json']
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const management = await this.modusManagement()
    const request = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const result = await management.connections.recordAdminConsent(request as Parameters<typeof management.connections.recordAdminConsent>[0])
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
