import { Args, Flags } from '@oclif/core'
import { BaseCommand } from '../../base-command.js'

export default class SetScopeWriteApproval extends BaseCommand<typeof SetScopeWriteApproval> {
  static description = 'Allow or revoke one tool for you in a scope, including workflows you own. Other users keep their own approvals.'
  static examples = [
    '<%= config.bin %> scopes set-write-approval 42 --tool PLACEHOLDER_TOOL_NAME --allowed true',
    '<%= config.bin %> scopes set-write-approval 42 --tool PLACEHOLDER_TOOL_NAME --allowed false',
  ]
  static args = { id: Args.string({ description: 'Scope id.', required: true }) }
  static flags = {
    ...BaseCommand.baseFlags,
    tool: Flags.string({ description: 'Exact tool name from the approval request.', required: true }),
    operation: Flags.string({ description: 'Exact operation when the tool dispatches multiple actions.' }),
    allowed: Flags.string({ description: 'True remembers this tool with different inputs; false asks again.', options: ['true', 'false'], required: true }),
  }

  async run(): Promise<void> {
    const management = await this.modusManagement()
    const result = await management.scopes.setWriteApproval(this.args.id, {
      tool: { toolName: this.flags.tool, ...(this.flags.operation ? { operation: this.flags.operation } : {}) },
      allowed: this.flags.allowed === 'true',
    })
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
