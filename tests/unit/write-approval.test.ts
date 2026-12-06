import { fileURLToPath } from 'node:url'
import { Config } from '@oclif/core'
import { expect, it, vi } from 'vitest'
import SetScopeWriteApproval from '../../src/commands/scopes/set-write-approval.js'
import RunsResume from '../../src/commands/runs/resume.js'

it('sends consent only for the selected tool and boundary and rejects incomplete flags', async () => {
  const resume = vi.fn()
  class Harness extends RunsResume {
    protected override async modusClient() {
      return { workflows: { runs: { resume } } } as never
    }
    protected override async printRunEvents() {}
  }
  const config = await Config.load(fileURLToPath(new URL('../..', import.meta.url)))
  const args = ['run-1', '--session', 'agent_17_chat', '--decision', 'approve']
  await Harness.run(args, config)
  expect(resume.mock.calls[0][1]).not.toHaveProperty('config.writeApproval')
  await Harness.run(['run-2', '--session', 'agent_0_chat', '--decision', 'approve', '--auto-approve-conversation', '--auto-approve-tool', 'manage_connection', '--auto-approve-operation', 'rename'], config)
  expect(resume.mock.calls[1][1]).toHaveProperty('config.writeApproval', { kind: 'conversation', id: 'agent_0_chat', actions: [{ toolName: 'manage_connection', operation: 'rename' }] })
  await expect(Harness.run([...args, '--auto-approve-conversation'], config)).rejects.toThrow()
  await expect(Harness.run([...args, '--auto-approve-tool', 'send_message'], config)).rejects.toThrow()
  expect(resume).toHaveBeenCalledTimes(2)
})


it('grants and revokes exactly the named tool operation for the authenticated caller', async () => {
  const setWriteApproval = vi.fn().mockResolvedValue({ actions: [] })
  class Harness extends SetScopeWriteApproval {
    protected override async modusManagement() {
      return { scopes: { setWriteApproval } } as never
    }
    protected override print() {}
  }
  const config = await Config.load(fileURLToPath(new URL('../..', import.meta.url)))
  for (const allowed of ['true', 'false']) {
    await Harness.run(['42', '--tool', 'manage_connection', '--operation', 'rename', '--allowed', allowed], config)
  }
  expect(setWriteApproval.mock.calls).toEqual([
    ['42', { tool: { toolName: 'manage_connection', operation: 'rename' }, allowed: true }],
    ['42', { tool: { toolName: 'manage_connection', operation: 'rename' }, allowed: false }],
  ])
})
