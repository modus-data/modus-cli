import { Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class RunsBrowserDraft extends BaseCommand<typeof RunsBrowserDraft> {
  static description = 'Propose replacement text for a field using published scopes.'
  static examples = [
    '<%= config.bin %> runs browser-draft --scope-id 42 --field reply --value "Thanks for your notes." --message "Make this a short reply." --json',
  ]

  static flags = {
    ...BaseCommand.baseFlags,
    'scope-id': Flags.integer({ description: 'Published scope ID. Repeat to use more than one scope.', required: true, multiple: true, min: 1 }),
    field: Flags.string({ description: 'Identifier of the field you want to draft for.', required: true }),
    value: Flags.string({ description: 'Current field text.', default: '' }),
    label: Flags.string({ description: 'Optional display label for the field.' }),
    message: Flags.string({ description: 'Instructions for the draft.', required: true }),
    session: Flags.string({ description: 'Session ID to reuse for follow-up turns.' }),
    json: Flags.boolean({ description: 'Emit structured events, including the proposed field text.' }),
  }

  async run(): Promise<void> {
    const client = await this.modusClient()
    const stream = client.workflows.runs.createBrowserDraft({
      sessionId: this.flags.session,
      message: this.flags.message,
      subordinateSkillIds: this.flags['scope-id'],
      target: { id: this.flags.field, value: this.flags.value, label: this.flags.label },
    })
    await this.printRunEvents(stream, this.flags.json)
  }
}
