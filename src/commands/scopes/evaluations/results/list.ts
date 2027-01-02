import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../../../base-command.js'
import { pageEnvelope, renderPage } from '../../../../output.js'

export default class ScopesEvaluationsResultsList extends BaseCommand<typeof ScopesEvaluationsResultsList> {
  static description =
    "List the results of a scope's evaluation runs, one per case per run, newest run first. Use `scopes evaluations runs get` to read a run's answers and judge reasoning."

  static examples = [
    '<%= config.bin %> scopes evaluations results list SCOPE_ID',
    '<%= config.bin %> scopes evaluations results list SCOPE_ID --trigger scheduled --from 2026-12-01T00:00:00Z',
  ]

  static args = {
    id: Args.string({ description: 'Scope id.', required: true }),
  }

  static flags = {
    ...BaseCommand.baseFlags,
    trigger: Flags.option({
      description: 'Only results of runs started this way.',
      options: ['scheduled', 'manual'] as const,
    })(),
    from: Flags.string({ description: 'Only results of runs that started at or after this time (RFC 3339).' }),
    'page-size': Flags.integer({ description: 'Results per page (default 20, max 500).' }),
    'page-token': Flags.string({ description: 'Opaque page token from a previous response.' }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const page = await mgmt.scopes.evaluations(this.args.id).listResults({
      trigger: this.flags.trigger,
      from: this.flags.from,
      pageSize: this.flags['page-size'],
      pageToken: this.flags['page-token'],
    })
    this.print(pageEnvelope(page), () => renderPage(page, ['runId', 'runStartedAt', 'caseId', 'passed', 'score']))
  }
}
