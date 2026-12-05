import { BaseCommand } from '../../../base-command.js'

export default class WorkflowsRunsReportedIssues extends BaseCommand<typeof WorkflowsRunsReportedIssues> {
  static description = "List workflows whose last 3 runs reported an issue."
  static examples = ["<%= config.bin %> workflows runs reported-issues"]

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.workflows.listReportedIssueStreaks()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
