import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextReportingListDataAssets extends BaseCommand<typeof ContextReportingListDataAssets> {
  static description = "List Context data assets."
  static examples = ["<%= config.bin %> context reporting list-data-assets"]

  static flags = {
    ...BaseCommand.baseFlags,
    'include': Flags.string({ description: "`contextTypeCounts` adds `context_type_counts` to each connection: its item count per context type, under the same filters as its `filtered_count`.", multiple: true, options: ['contextTypeCounts'] }),
    'category': Flags.string({ description: "Limit results to one platform category." }),
    'connection-id': Flags.string({ description: "Limit results to one specific connection (UUID). Required with `parentPath`." }),
    'parent-path': Flags.string({ description: "JSON array of at most one path segment under `connectionId`. When set, lists the assets one segment below that path instead of the connection's top-level assets: `[]` lists its first level, `[\"<id>\"]` the assets inside that first-level asset." }),
    'limit': Flags.integer({ description: "limit for this request." }),
    'offset': Flags.integer({ description: "offset for this request." }),
    'search': Flags.string({ description: "Case-insensitive substring search over display_name or path." }),
    'context-types': Flags.string({ description: "contextTypes for this request.", multiple: true }),
    'verification-statuses': Flags.string({ description: "verificationStatuses for this request.", multiple: true }),
    'update-sources': Flags.string({ description: "updateSources for this request.", multiple: true }),
    'user-id': Flags.string({ description: "userId for this request." }),
    'topics': Flags.string({ description: "topics for this request.", multiple: true }),
    'time-bucket': Flags.string({ description: "URL-encoded JSON `{ lowerHours, upperHours }`. `upperHours: null` for open-ended." }),
    'sensitivity-levels': Flags.string({
      description: 'Match any selected level. Non-sensitive items must have a complete inspection.',
      options: ['sensitive', 'flagged', 'non_sensitive'],
      multiple: true,
    }),
    'sensitive-info-types': Flags.string({ description: "sensitiveInfoTypes for this request.", multiple: true }),
    'exclude-context-types': Flags.string({ description: "Leave out items of these context types.", multiple: true }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      include: this.flags["include"],
      category: this.flags["category"],
      connectionId: this.flags["connection-id"],
      parentPath: this.flags["parent-path"],
      limit: this.flags["limit"],
      offset: this.flags["offset"],
      search: this.flags["search"],
      contextTypes: this.flags["context-types"],
      verificationStatuses: this.flags["verification-statuses"],
      updateSources: this.flags["update-sources"],
      userId: this.flags["user-id"],
      topics: this.flags["topics"],
      timeBucket: this.flags["time-bucket"],
      sensitivityLevels: this.flags["sensitivity-levels"],
      sensitiveInfoTypes: this.flags["sensitive-info-types"],
      excludeContextTypes: this.flags["exclude-context-types"],
    }
    const result = await mgmt.context.reporting.listDataAssets(options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
