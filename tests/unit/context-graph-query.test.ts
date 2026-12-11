import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Config } from '@oclif/core'
import { describe, expect, it, vi } from 'vitest'
import ContextGraphQuery from '../../src/commands/context/graph/query.js'

const CLI_ROOT = path.join(fileURLToPath(new URL('../..', import.meta.url)))

describe('context graph query', () => {
  it.each(['{', '[]', 'null'])('identifies invalid --parameters %s without submitting a query', async parameters => {
    const query = vi.fn()
    class Harness extends ContextGraphQuery {
      protected override async modusManagement() {
        return { context: { graph: { query } } } as never
      }
    }
    await expect(Harness.run(['RETURN $name', '--parameters', parameters], await Config.load(CLI_ROOT)))
      .rejects.toThrow(/--parameters must be a (valid )?JSON object/)
    expect(query).not.toHaveBeenCalled()
  })
})
