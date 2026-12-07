import { Flags } from '@oclif/core'
import { pageEnvelope, renderPage } from '../../../output.js'
import { BaseCommand } from '../../../base-command.js'

export default class ContextSuggestionsList extends BaseCommand<typeof ContextSuggestionsList> {
  static description = 'List the context suggestions you can see.'
  static examples = ['<%= config.bin %> context suggestions list']
  static flags = {
    ...BaseCommand.baseFlags,
    'page-size': Flags.integer({ min: 1, max: 200, description: 'Suggestions per page.' }),
    'page-token': Flags.string({ description: 'Continuation token from the previous page.' }),
  }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.context.suggestions.list({
      pageSize: this.flags['page-size'],
      pageToken: this.flags['page-token'],
      includeExtendedOptions: true,
    })
    this.print(pageEnvelope(result), () => renderPage(result, ['id', 'status', 'title']))
  }
}
