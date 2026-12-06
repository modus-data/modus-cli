import { createServer } from 'node:http'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { Config } from '@oclif/core'
import { expect, it } from 'vitest'
import CompleteSetup from '../../src/commands/connections/complete-setup.js'

it('sends credential JSON intact through the CLI and SDK, printing only the saved connection', async () => {
  const privateKey = '-----BEGIN PRIVATE KEY-----\nexample\n-----END PRIVATE KEY-----'
  const body = { method: 'key_pair', mode: 'workspace', submission: { inputs: { privateKey, username: 'reader' } } }
  const response = { success: true, connectionId: '11111111-2222-4333-8444-555555555555', isNew: true, connectionMode: 'workspace', method: 'key_pair' }
  let received: unknown
  let route: unknown
  let output = ''
  const server = createServer(async (req, res) => {
    const chunks: Buffer[] = []
    for await (const chunk of req) chunks.push(Buffer.from(chunk))
    received = JSON.parse(Buffer.concat(chunks).toString())
    route = { method: req.method, path: req.url, authorization: req.headers.authorization }
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify(response))
  })
  const dir = await mkdtemp(path.join(tmpdir(), 'connection-setup-'))
  try {
    await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve))
    const address = server.address()
    if (!address || typeof address === 'string') throw new Error('Missing test server address')
    const baseUrl = `http://127.0.0.1:${address.port}`
    class Command extends CompleteSetup {
      protected override async resolveAuth() { return { apiKey: 'modus_test_token', baseUrl } }
      override log(message: string) { output += message }
    }
    const file = path.join(dir, 'credentials.json')
    await writeFile(file, JSON.stringify(body))
    const config = await Config.load(path.resolve(import.meta.dirname, '../..'))
    await Command.run(['warehouse', '--file', file], config)
    expect(route).toEqual({ method: 'POST', path: '/api/v1/connections/lifecycle/warehouse/complete', authorization: 'Bearer modus_test_token' })
    expect(received).toEqual(body)
    expect(JSON.parse(output)).toEqual(response)
    expect(output).not.toContain(privateKey)
  } finally {
    server.closeAllConnections()
    await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()))
    await rm(dir, { recursive: true, force: true })
  }
})
