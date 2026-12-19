import { Flags } from '@oclif/core'
import { BaseCommand } from '../../../base-command.js'

export default class ContextReportingGetFilterCounts extends BaseCommand<typeof ContextReportingGetFilterCounts> {
  static description = "Get filtered Context facet counts."
  static examples = ["<%= config.bin %> context reporting get-filter-counts"]

  static flags = {
    ...BaseCommand.baseFlags,
    'facets': Flags.string({ description: "facets for this request.", multiple: true }),
    'context-types': Flags.string({ description: "contextTypes for this request.", multiple: true }),
    'verification-statuses': Flags.string({ description: "verificationStatuses for this request.", multiple: true }),
    'update-sources': Flags.string({ description: "updateSources for this request.", multiple: true }),
    'user-id': Flags.string({ description: "userId for this request." }),
    'topics': Flags.string({ description: "topics for this request.", multiple: true }),
    'topic-limit': Flags.integer({ description: "topicLimit for this request." }),
    'topic-offset': Flags.integer({ description: "topicOffset for this request." }),
    'topic-search': Flags.string({ description: "topicSearch for this request." }),
    'data-assets': Flags.string({ description: "URL-encoded JSON array of `{ connection_id, path?, database?, schema?, contextTypes? }`. Used to cross-filter facet counts by selected data assets. `contextTypes`: Only this connection's items of these context types (1-200). Allowed on a whole-connection entry (no path) when no entry in the same list has a path." }),
    'time-bucket': Flags.string({ description: "URL-encoded JSON `{ lowerHours, upperHours }`. `upperHours: null` for open-ended." }),
    'created-within-hours': Flags.integer({ description: "Count only items created in the last N hours." }),
    'sensitivity-levels': Flags.string({
      description: 'Match any selected level. Non-sensitive items must have a complete inspection.',
      options: ['sensitive', 'flagged', 'non_sensitive'],
      multiple: true,
    }),
    'sensitive-info-types': Flags.string({ description: "sensitiveInfoTypes for this request.", multiple: true }),
    'sensitive-info-type-limit': Flags.integer({ description: "sensitiveInfoTypeLimit for this request." }),
    'sensitive-info-type-offset': Flags.integer({ description: "sensitiveInfoTypeOffset for this request." }),
    'sensitive-info-type-search': Flags.string({ description: "sensitiveInfoTypeSearch for this request." }),
    'exclude-context-types': Flags.string({ description: "Leave out items of these context types.", multiple: true }),
    'source-kinds': Flags.string({ description: "Also match items people added (uploads) or Modus learned (learnings), in addition to the selected dataAssets.", multiple: true, options: ['uploads', 'learnings'] }),
    'source-kind-context-types': Flags.string({ description: "JSON `{ uploads?: string[]; learnings?: string[] }`. Narrows a source kind named in sourceKinds to these context types (1-200 per kind), without narrowing the selected dataAssets." }),
  }

  async run(): Promise<void> {
    const mgmt = await this.modusManagement()
    const options = {
      facets: this.flags["facets"],
      contextTypes: this.flags["context-types"],
      verificationStatuses: this.flags["verification-statuses"],
      updateSources: this.flags["update-sources"],
      userId: this.flags["user-id"],
      topics: this.flags["topics"],
      topicLimit: this.flags["topic-limit"],
      topicOffset: this.flags["topic-offset"],
      topicSearch: this.flags["topic-search"],
      dataAssets: this.flags["data-assets"],
      timeBucket: this.flags["time-bucket"],
      createdWithinHours: this.flags["created-within-hours"],
      sensitivityLevels: this.flags["sensitivity-levels"],
      sensitiveInfoTypes: this.flags["sensitive-info-types"],
      sensitiveInfoTypeLimit: this.flags["sensitive-info-type-limit"],
      sensitiveInfoTypeOffset: this.flags["sensitive-info-type-offset"],
      sensitiveInfoTypeSearch: this.flags["sensitive-info-type-search"],
      excludeContextTypes: this.flags["exclude-context-types"],
      sourceKinds: this.flags["source-kinds"],
      sourceKindContextTypes: this.flags["source-kind-context-types"],
    }
    const result = await mgmt.context.reporting.getFilterCounts(options)
    this.print(result, () => JSON.stringify(result, null, 2))
  }
}
