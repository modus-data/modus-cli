import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Config } from '@oclif/core'
import { describe, expect, it, vi } from 'vitest'
import WorkflowsDuplicate from '../../src/commands/workflows/duplicate.js'

const CLI_ROOT = path.join(fileURLToPath(new URL('../..', import.meta.url)))

describe('workflows duplicate', () => {
  const duplicate = vi.fn().mockResolvedValue({ id: 43, name: 'Copy of Daily report' })
  const printed: string[] = []

  class Harness extends WorkflowsDuplicate {
    protected override async modusManagement() {
      return { workflows: { duplicate } } as never
    }

    override log(message?: string): void {
      printed.push(String(message))
    }
  }

  it('sends the new name and prints the copy', async () => {
    await Harness.run(['42', '--name', 'Copy of Daily report'], await Config.load(CLI_ROOT))
    expect(duplicate).toHaveBeenCalledWith('42', { name: 'Copy of Daily report' })
    expect(JSON.parse(printed.join(''))).toEqual({ id: 43, name: 'Copy of Daily report' })
  })

  it('exits with 3 when no name is given', async () => {
    duplicate.mockClear()
    await expect(Harness.run(['42'], await Config.load(CLI_ROOT))).rejects.toMatchObject({ oclif: { exit: 3 } })
    expect(duplicate).not.toHaveBeenCalled()
  })
})
