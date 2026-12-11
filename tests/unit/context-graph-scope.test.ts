import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Config } from '@oclif/core'
import { describe, expect, it, vi } from 'vitest'
import ContextGraphGet from '../../src/commands/context/graph/get.js'
import ContextGraphGetNodeRelations from '../../src/commands/context/graph/get-node-relations.js'

const CLI_ROOT = path.join(fileURLToPath(new URL('../..', import.meta.url)))

describe('graph scope option', () => {
  it('passes the scope ID to the graph SDK read', async () => {
    const get = vi.fn().mockResolvedValue({})
    class Harness extends ContextGraphGet {
      protected override async modusManagement() { return { context: { graph: { get } } } as never }
    }
    await Harness.run(['--scope-id', '7'], await Config.load(CLI_ROOT))
    expect(get).toHaveBeenCalledWith(expect.objectContaining({ scopeId: 7 }))
  })

  it('passes the scope ID to the node-relations SDK read', async () => {
    const getNodeRelations = vi.fn().mockResolvedValue({})
    class Harness extends ContextGraphGetNodeRelations {
      protected override async modusManagement() { return { context: { graph: { getNodeRelations } } } as never }
    }
    await Harness.run(['--uid', 'node-1', '--scope-id', '7'], await Config.load(CLI_ROOT))
    expect(getNodeRelations).toHaveBeenCalledWith(expect.objectContaining({ uid: 'node-1', scopeId: 7 }))
  })
})
