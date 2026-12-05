import { BaseCommand } from '../../base-command.js'

export default class AssistantsList extends BaseCommand<typeof AssistantsList> {
  static description = 'List personal assistants.'
  static flags = { ...BaseCommand.baseFlags }
  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const result = await mgmt.scopes.listAssistants()
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
