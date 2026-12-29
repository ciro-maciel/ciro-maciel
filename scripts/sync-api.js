/**
 * THE API, BROUGHT IN (29/12/2026). Runs before every build (package.json, prebuild).
 *
 *   bun scripts/sync-api.js
 *
 * The API (https://api.ciromaciel.click) and its two MCP servers publish their own contract and cards. This
 * keeps a copy of each in agent-snapshot/, which the build serves on this domain at the addresses agents look
 * at first (scripts/agent-pages.js), and writes the short table of operations that /developers draws. One
 * source: what the API announces. An address that does not answer keeps the committed copy.
 */
import { readFileSync, writeFileSync } from 'node:fs'

export const API = 'https://api.ciromaciel.click'
const FOLDER = new URL('../agent-snapshot/', import.meta.url).pathname
const TABLE = new URL('../src/data/api-operations.json', import.meta.url).pathname

export const SNAPSHOTS = {
    'openapi.json': `${API}/openapi.json`,
    'agent-card.json': `${API}/.well-known/agent-card.json`,
    'oauth-protected-resource.json': `${API}/.well-known/oauth-protected-resource`,
    'oauth-authorization-server.json': `${API}/.well-known/oauth-authorization-server`,
    'http-message-signatures-directory.json': `${API}/.well-known/http-message-signatures-directory`,
    'mcp-docs-card.json': `${API}/docs/mcp/server-card`,
    'mcp-tools-card.json': 'https://mcp.tools.ciromaciel.click/mcp/server-card',
}

export const readSnapshot = name => JSON.parse(readFileSync(`${FOLDER}${name}`, 'utf8'))

const save = (path, data) => writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`)

export function operationsOf(spec) {
    return Object.entries(spec.paths).flatMap(([path, methods]) =>
        Object.entries(methods)
            .filter(([method]) => ['get', 'post', 'delete', 'put', 'patch'].includes(method))
            .map(([method, op]) => ({ method: method.toUpperCase(), path, id: op.operationId, summary: op.summary }))
    )
}

if (import.meta.main) {
    await Promise.all(
        Object.entries(SNAPSHOTS).map(async ([name, url]) => {
            try {
                const response = await fetch(url, { signal: AbortSignal.timeout(15000) })
                if (!response.ok) throw new Error(`HTTP ${response.status}`)
                save(`${FOLDER}${name}`, await response.json())
            } catch (error) {
                console.warn(`! ${url}: ${error.message}, kept the committed copy`)
            }
        })
    )
    const operations = operationsOf(readSnapshot('openapi.json'))
    save(TABLE, operations)
    console.log(`✓ sync-api: ${operations.length} operations, ${Object.keys(SNAPSHOTS).length} documents`)
}
