import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'
import { readJsonBody } from '../../input.js'

export default class AuditEventsExport extends BaseCommand<typeof AuditEventsExport> {
  static description = 'Write an audit export to standard output in the requested CSV or JSON format.'
  static examples = ['<%= config.bin %> audit-events export --file export-request.json > audit.csv']
  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'JSON file with from, to, format and optional filters.' }),
    body: Flags.string({ description: 'Pass - to read the export request from standard input.' }),
  }

  async run(): Promise<void> {
    const client = await this.modusManagement()
    const request = await readJsonBody(this.flags)
    const content = await client.auditEvents.exportFile(request as Parameters<typeof client.auditEvents.exportFile>[0])
    process.stdout.write(content)
  }
}
