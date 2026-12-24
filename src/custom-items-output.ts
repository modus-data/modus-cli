import type { BatchDeleteCustomContextItemsResult } from '@getmodus/sdk'

export function formatCustomItemsDeletion(result: BatchDeleteCustomContextItemsResult): string {
  const uids = result.contextItems?.map(item => item.uid)
  let summary = `Deleted ${result.deletedCount} custom context item(s)`
  if (result.validateOnly) {
    summary = uids ? `Preview matched ${uids.length} custom context item(s)` : 'Preview complete'
  }
  const continuation = result.truncated
    ? `. More remain — run again with --cursor ${result.nextCursor}.`
    : '.'
  return summary + continuation + (uids?.length ? `\n${uids.join('\n')}` : '')
}
