import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'
import { readJsonBody } from '../../../input.js'

export default class WorkflowsRunsApproveStep extends BaseCommand<typeof WorkflowsRunsApproveStep> {
  static description = "Approve a pending workflow step."
  static examples = ["<%= config.bin %> workflows runs approve-step 42 PLACEHOLDER_RUN_ID PLACEHOLDER_STEP_ID --file request.json"]

  static args = {
    id: Args.integer({ description: "Numeric workflow id.", required: true }),
    runId: Args.string({ description: "Temporal workflow id (run identifier).", required: true }),
    stepId: Args.string({ description: "Workflow node id awaiting approval.", required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    file: Flags.string({ description: 'Read the JSON request from this file.' }),
    body: Flags.string({ description: 'Pass - to read the JSON request from standard input.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const input = await readJsonBody(this.flags)
    const request = input as Parameters<typeof mgmt.workflows.approveRunStep>[3]
    const result = await mgmt.workflows.approveRunStep(this.args.id, this.args.runId, this.args.stepId, request)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
