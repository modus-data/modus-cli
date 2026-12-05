import { Flags } from '@oclif/core'
import type { CategorizeIntegrationActions } from '@getmodus/sdk'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'
export default class IntegrationActionsCategorize extends BaseCommand<typeof IntegrationActionsCategorize> {
  static description = 'Categorize actions for an integration app.'
  static examples = ['<%= config.bin %> connections apps categorize --file actions.json']
  static flags = { ...BaseCommand.baseFlags, file: Flags.string({ description: 'Path to a JSON request.' }), body: Flags.string({ description: "Read JSON from stdin ('-')." }) }
  async run(): Promise<void> {
    const body = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const client = await this.modusClient()
    const result = await client.connections.categorizeActions(body as unknown as CategorizeIntegrationActions)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
