import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Config } from '@oclif/core'
import { expect, it } from 'vitest'
import CustomItemsBatchDelete from '../../src/commands/context/custom-items/batch-delete.js'
import CustomItemsPrune from '../../src/commands/context/custom-items/prune.js'
import CustomItemsDeleteRelations from '../../src/commands/context/custom-items/delete-relations.js'
import CustomItemsDeleteByUids from '../../src/commands/context/custom-items/delete-by-uids.js'

it('lets --validate-only force a preview and preserves a preview requested in the file', async () => {
  const requests: unknown[] = []
  class Harness extends CustomItemsDeleteByUids {
    protected override async modusManagement() {
      return {
        context: { customItems: { deleteByUids: async (body: unknown) => requests.push(body) } },
      } as never
    }
    protected override print() {}
  }
  const config = await Config.load(fileURLToPath(new URL('../..', import.meta.url)))
  const dir = await mkdtemp(path.join(tmpdir(), 'modus-cli-'))
  const file = path.join(dir, 'delete.json')
  const selection = { uids: ['first', 'second'], cascade: true }
  try {
    await writeFile(file, JSON.stringify({ ...selection, validateOnly: false }))
    await Harness.run(['--file', file, '--validate-only'], config)
    await writeFile(file, JSON.stringify({ ...selection, validateOnly: true }))
    await Harness.run(['--file', file], config)
    await writeFile(file, JSON.stringify(selection))
    await Harness.run(['--file', file], config)
    expect(requests).toEqual([{ ...selection, validateOnly: true }, { ...selection, validateOnly: true }, selection])
  } finally {
    await rm(dir, { recursive: true })
  }
})

it('prints the count and cursor for a batch delete without preview fields', async () => {
  let text = ''
  class Harness extends CustomItemsBatchDelete {
    protected override async modusClient() {
      const result = { deletedCount: 2, truncated: true, nextCursor: 'next-page' }
      return { context: { customItems: { batchDelete: async () => result } } } as never
    }
    protected override print(_value: unknown, render: () => string) { text = render() }
  }
  const config = await Config.load(fileURLToPath(new URL('../..', import.meta.url)))
  await Harness.run(['--source-id', 'billing'], config)
  expect(text).toContain('Deleted 2 custom context item(s)')
  expect(text).toContain('--cursor next-page')
})

it('previews cleanup with every retained ID and preserves the continuation cursor', async () => {
  const requests: unknown[] = []
  let text = ''
  class Harness extends CustomItemsPrune {
    protected override async modusManagement() {
      return { context: { customItems: { prune: async (...args: unknown[]) => {
        requests.push(args)
        return { deletedCount: 0, validateOnly: true, contextItems: [{ uid: 'stale' }], truncated: true, nextCursor: 'next-page' }
      } } } } as never
    }
    protected override print(_value: unknown, render: () => string) { text = render() }
  }
  const config = await Config.load(fileURLToPath(new URL('../..', import.meta.url)))
  await Harness.run([
    '--source-id', 'billing', '--collection-id', 'contracts', '--validate-only',
    '--external-id-to-keep', 'a', '--external-id-to-keep', 'b', '--cursor', 'prev',
  ], config)
  expect(requests).toEqual([['billing', 'contracts', {
    validateOnly: true, externalIdsToKeep: ['a', 'b'], cursor: 'prev',
  }]])
  expect(text).toContain('stale')
  expect(text).toContain('--cursor next-page')
})

it('sends the directed keys to the dedicated relation deletion command', async () => {
  const requests: unknown[] = []
  let response: unknown
  class Harness extends CustomItemsDeleteRelations {
    protected override async modusManagement() {
      return { context: { customItems: { deleteRelations: async (input: unknown) => {
        requests.push(input)
        return { deletedCount: 1 }
      } } } } as never
    }
    protected override print(value: unknown) { response = value }
  }
  const config = await Config.load(fileURLToPath(new URL('../..', import.meta.url)))
  const dir = await mkdtemp(path.join(tmpdir(), 'modus-cli-'))
  const file = path.join(dir, 'relations.json')
  const relations = [{ fromUid: 'a', toUid: 'b', relationType: 'depends_on' }]
  try {
    await writeFile(file, JSON.stringify({ relations }))
    await Harness.run(['--file', file], config)
    expect(response).toEqual({ deletedCount: 1 })
    expect(requests).toEqual([{ relations }])
  } finally {
    await rm(dir, { recursive: true })
  }
})
