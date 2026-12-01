import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const HTTP_METHODS = new Set(['get', 'post', 'put', 'patch', 'delete'])
const TEST_DIR = dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = resolve(TEST_DIR, '../../../../../..')
const COMMANDS_DIR = resolve(TEST_DIR, '../../src/commands')
const SURFACE_PATH = resolve(REPO_ROOT, 'distribution/clients/sdk-surface.json')
// Two independent public services, two independent specs — chat/run streaming
// (agent-service) was missed entirely in the CLI's first pass because only
// modus-api's spec was ever audited. Both must be checked here.
const SPEC_PATHS = [
  resolve(REPO_ROOT, 'apps/services/modus-api/openapi/v1.json'),
  resolve(REPO_ROOT, 'apps/services/agent-service/openapi/v1.json'),
]

interface OpenApiSpec {
  paths: Record<string, Record<string, { operationId?: string; deprecated?: boolean }>>
}

type SurfaceOperations = Record<string, { mode: string; cli?: string; ticket?: string }>

const surface = JSON.parse(readFileSync(SURFACE_PATH, 'utf8')) as { operations: SurfaceOperations }

/** operationId -> whether the spec marks it `deprecated: true`. */
function specOperations(spec: OpenApiSpec): [string, boolean][] {
  const ops: [string, boolean][] = []
  for (const pathItem of Object.values(spec.paths)) {
    for (const [method, operation] of Object.entries(pathItem)) {
      if (HTTP_METHODS.has(method) && operation?.operationId) {
        ops.push([operation.operationId, operation.deprecated === true])
      }
    }
  }
  return ops
}

const specDeprecation = new Map(
  SPEC_PATHS.flatMap((path) => specOperations(JSON.parse(readFileSync(path, 'utf8')) as OpenApiSpec)),
)

/** A public operation ships in both SDKs and the CLI, so everything not excluded names its command. */
function operationsWithoutCli(operations: SurfaceOperations): string[] {
  return Object.entries(operations)
    .filter(([, entry]) => entry.mode !== 'excluded' && !entry.cli)
    .map(([id]) => id)
}

/** Only a deprecated operation, on its way out, may stay out of the SDKs and the CLI. */
function exclusionsNotDeprecated(operations: SurfaceOperations, deprecation: Map<string, boolean>): string[] {
  return Object.entries(operations)
    .filter(([id, entry]) => entry.mode === 'excluded' && deprecation.get(id) !== true)
    .map(([id]) => id)
}

describe('CLI operation coverage', () => {
  it('accounts for every public operationId in both public specs (modus-api + agent-service), and nothing else', () => {
    const specIds = new Set(specDeprecation.keys())
    const missing = [...specIds].filter((id) => !(id in surface.operations))
    const stale = Object.keys(surface.operations).filter((id) => !specIds.has(id))
    expect(
      missing,
      `Uncovered operations (add to distribution/clients/sdk-surface.json): ${missing.join(', ')}`,
    ).toEqual([])
    expect(
      stale,
      `Stale entries in sdk-surface.json (operationId removed/renamed in the spec): ${stale.join(', ')}`,
    ).toEqual([])
  })

  it('requires every excluded entry to cite a CU ticket', () => {
    const badExclusions = Object.entries(surface.operations)
      .filter(([, entry]) => entry.mode === 'excluded')
      .filter(([, entry]) => !/^CU-\w+$/.test(entry.ticket ?? ''))
      .map(([id]) => id)
    expect(badExclusions, `Excluded entries missing a well-formed CU-XXXXXXXXX ticket: ${badExclusions.join(', ')}`).toEqual([])
  })

  it('names a cli command for every operation that is not excluded', () => {
    const missing = operationsWithoutCli(surface.operations)
    expect(missing, `Operations with no "cli" command id in sdk-surface.json: ${missing.join(', ')}`).toEqual([])
  })

  it('excludes only operations the spec marks deprecated', () => {
    const bad = exclusionsNotDeprecated(surface.operations, specDeprecation)
    expect(
      bad,
      `Excluded operations that are not deprecated in their public spec (ship them in both SDKs and the CLI): ${bad.join(', ')}`,
    ).toEqual([])
  })

  it('catches a missing cli and an undeprecated exclusion in a mutated copy', () => {
    const [deprecatedId] = [...specDeprecation].find(([, deprecated]) => deprecated) ?? []
    const [liveId] = [...specDeprecation].find(([, deprecated]) => !deprecated) ?? []
    expect(deprecatedId && liveId).toBeTruthy()
    const mutated: SurfaceOperations = {
      ...surface.operations,
      [liveId!]: { mode: 'excluded', ticket: 'CU-abc' },
      [deprecatedId!]: { mode: 'custom' },
    }
    expect(operationsWithoutCli(mutated)).toContain(deprecatedId)
    expect(exclusionsNotDeprecated(mutated, specDeprecation)).toContain(liveId)
  })

  it('backs every cli command id with a command file', () => {
    const missing = Object.entries(surface.operations)
      .filter(([, entry]) => entry.cli)
      .filter(([, entry]) => !existsSync(join(COMMANDS_DIR, `${entry.cli!.split(' ').join('/')}.ts`)))
      .map(([id, entry]) => `${id} (${entry.cli})`)
    expect(missing, `cli command ids with no src/commands file: ${missing.join(', ')}`).toEqual([])
  })
})
