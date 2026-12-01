import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Config } from '@oclif/core'
import { expect, it, vi } from 'vitest'
import ContextSuggestionsResume from '../../src/commands/context/suggestions/resume.js'

it('requires the pending target for approval and forwards it unchanged', async () => {
  const resumeSuggestion = vi.fn()
  class Harness extends ContextSuggestionsResume {
    protected override async modusClient() {
      return { workflows: { runs: { resumeSuggestion } } } as never
    }

    protected override async printRunEvents() {}
  }
  const config = await Config.load(fileURLToPath(new URL('../..', import.meta.url)))
  const args = ['suggestion-1', 'run-1', '--session', 'session-1', '--decision', 'approve']
  await expect(Harness.run(args, config)).rejects.toThrow('Pass the pending approval target')
  expect(resumeSuggestion).not.toHaveBeenCalled()

  const dir = await mkdtemp(join(tmpdir(), 'modus-cli-'))
  const file = join(dir, 'approval-target.json')
  const approvalTarget = { toolName: 'update_context_for_suggestion', args: { uid: 'item-1', updates: { description: 'Corrected' } } }
  try {
    await writeFile(file, JSON.stringify(approvalTarget))
    await Harness.run([...args, '--file', file, '--interrupt-id', 'pending-1'], config)
    expect(resumeSuggestion).toHaveBeenCalledExactlyOnceWith('suggestion-1', 'run-1', {
      decision: 'approve', sessionId: 'session-1', approvalTarget, interruptId: 'pending-1',
    })
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})
