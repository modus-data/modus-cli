import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class WorkflowsBuild extends BaseCommand<typeof WorkflowsBuild> {
  static description = 'Start a workflow builder turn on a draft.'
  static examples = ['<%= config.bin %> workflows build 42 "Explain the selected step." --node step-1']
  static args = {
    id: Args.integer({ description: 'Workflow ID.', required: true, min: 1 }),
    message: Args.string({ description: 'Builder message.', required: true }),
  }
  static flags = {
    ...BaseCommand.baseFlags,
    node: Flags.string({ description: 'Selected workflow node ID.' }),
    session: Flags.string({ description: 'Continue a builder session.' }),
    json: Flags.boolean({ description: 'Print structured run events.' }),
  }
  async run(): Promise<void> {
    const client = await this.modusClient()
    const stream = client.workflows.runs.createCopilot(this.args.id, {
      message: this.args.message,
      sessionId: this.flags.session,
      selectedNodeId: this.flags.node,
    })
    await this.printRunEvents(stream, this.flags.json)
  }
}
