import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class ContextArtifactsCreateDraft extends BaseCommand<typeof ContextArtifactsCreateDraft> {
  static description = "Create an artifact draft."
  static examples = ["<%= config.bin %> context artifacts create-draft --file request.json"]

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.context.artifacts.createDraft>[0]
    const result = await mgmt.context.artifacts.createDraft(request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
