import { Args, Flags } from '@oclif/core'
import type { DuplicateWorkflow } from '@getmodus/sdk/management'
import { BaseCommand } from '../../base-command.js'
import { mergeJsonBody, readJsonBody } from '../../input.js'

export default class WorkflowsDuplicate extends BaseCommand<typeof WorkflowsDuplicate> {
  static description =
    'Copy a workflow. The copy is unpublished and turned off. It is yours and private unless the body sets accessConfig; one made with a service account token is shared with the organization instead. Requires manage access to the workflow and to every connection it uses.'

  static examples = [
    '<%= config.bin %> workflows duplicate 42 --name "Copy of Daily report"',
    '<%= config.bin %> workflows duplicate 42 --file duplicate.json',
  ]

  static args = {
    id: Args.string({ description: 'Id of the workflow to copy.', required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    name: Flags.string({ description: 'Display name of the copy.' }),
    file: Flags.string({ description: 'Path to a JSON file with the full body: name and an optional accessConfig.' }),
    body: Flags.string({ description: "Read the full body as JSON from stdin ('-')." }),
  }

  async run(): Promise<void> {
    const fileBody = await readJsonBody({ file: this.flags.file, body: this.flags.body })
    const body = mergeJsonBody(fileBody, { name: this.flags.name })
    if (typeof body.name !== 'string' || !body.name) {
      this.error('A name is required — pass --name or include "name" via --file/--body.', { exit: 3 })
    }

    const mgmt = await this.modusManagement()
    const workflow = await mgmt.workflows.duplicate(this.args.id, body as unknown as DuplicateWorkflow)
    this.print(workflow, () => JSON.stringify(workflow, null, 2))
  }
}
