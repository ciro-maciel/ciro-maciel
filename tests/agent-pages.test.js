import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { auditPage } from '../scripts/agent-audit.js'
import { htmlToMarkdown, markdownDocument } from '../scripts/agent-files.js'
import { CATALOG_ENTRIES, appScreenHtml, booksJson, headOf } from '../scripts/agent-pages.js'
import { llmsFiles } from '../scripts/generate-llms.js'
import { redirectsFile } from '../scripts/redirect-pages.js'
import { screenToMarkdown } from '../scripts/page-markdown.js'
import { readSnapshot } from '../scripts/sync-api.js'
import { DEVELOPERS } from '../src/data/developers.js'

const site = 'https://ciromaciel.click'
const screen = html => screenToMarkdown(html, site)

describe('the Markdown of a drawn page', () => {
    test('keeps the words and drops the controls', () => {
        expect(screen('<main><h1>Senha</h1><p>Um <b>texto</b>.</p><button>Copiar</button><label>Tamanho</label><svg><title>x</title></svg></main>')).toBe('# Senha\n\nUm texto.')
    })
    test('leaves out the result of the visit: a password must never be in a file', () => {
        expect(screen('<div><div aria-live="polite">xdx70{,NJD2</div><p>Forte</p></div>')).toBe('Forte')
    })
    test('reads a closed question with its answer', () => {
        expect(screen('<button class="mantine-Accordion-control"><span>É grátis?</span></button><div role="region" aria-hidden="true"><p>É.</p></div>')).toBe('### É grátis?\n\nÉ.')
    })
    test('makes links absolute, and tables and lists valid', () => {
        expect(screen('<a href="/tools"><div>Ver</div></a>')).toBe(`[Ver](${site}/tools)`)
        expect(screen('<ul><li><p>um</p></li><li>dois</li></ul>')).toBe('- um\n- dois')
        expect(screen('<table><tr><th>A</th><th>B</th></tr><tr><td>1</td><td>2</td></tr></table>')).toBe('| A | B |\n|---|---|\n| 1 | 2 |')
        expect(htmlToMarkdown('<table><tr><th>A</th></tr><tr><td><code>x|y</code></td></tr></table>')).toBe('| A |\n|---|\n| `x\\|y` |')
    })
})

describe('the audit that stops a deploy', () => {
    const text = 'Uma página com texto de verdade, para uma pessoa e para um agente. '.repeat(5)
    const html = `<html lang="pt-BR"><head><title>T</title><meta name="description" content="d"/><link rel="canonical" href="${site}/x"/>${['title', 'description', 'image', 'type'].map(key => `<meta property="og:${key}" content="v"/>`).join('')}<meta property="og:url" content="${site}/x"/><script type="application/ld+json">{}</script>${headOf('/x')}</head><body><main><h1>T</h1><p>${text}</p></main></body></html>`
    const page = { path: '/x', html, markdown: markdownDocument(`# T\n\n${text}`, '/x', { title: 'T' }) }
    test('lets a right page through', () => expect(auditPage(page)).toEqual([]))
    for (const [name, change] of Object.entries({
        'no Markdown': { markdown: null },
        'Markdown not announced': { html: html.replace(/<link rel="alternate"[^>]*>/, '') },
        'two h1': { html: html.replace('<p>', '<h1>B</h1><p>') },
        'another canonical': { html: html.replace(`href="${site}/x"`, `href="${site}/y"`) },
        'a button with no name': { html: html.replace('<p>', '<button><svg></svg></button><p>') },
        'no text without JavaScript': { html: html.replace(text, '') },
    }))
        test(`stops ${name}`, () => expect(auditPage({ ...page, ...change }).length).toBeGreaterThan(0))
})

test('the root llms.txt fits in one read and links every section', () => {
    const files = llmsFiles([])
    expect(files['llms.txt'].length).toBeLessThan(30_000)
    for (const path of Object.keys(files).filter(name => name !== 'llms.txt' && !/^books\/.+\//.test(name))) expect(files['llms.txt']).toContain(`${site}/${path}`)
})

test('every error the API can answer has its line on /developers', () => {
    const codes = readSnapshot('openapi.json').components.schemas.Problem.properties.code.enum
    expect(DEVELOPERS.errors.items.map(item => item.id).sort()).toEqual([...codes].sort())
})

test('each catalog entry is whole, and named once', () => {
    for (const entry of CATALOG_ENTRIES) {
        expect(entry.identifier).toMatch(/^urn:air:ciromaciel\.click:[a-z-]+:[a-z]+$/)
        expect(Boolean(entry.url) !== Boolean(entry.data)).toBe(true)
        expect(entry.displayName && entry.type).toBeTruthy()
    }
    expect(new Set(CATALOG_ENTRIES.map(entry => entry.identifier)).size).toBe(CATALOG_ENTRIES.length)
})

test('a book with a store has a price, and one without has none', () => {
    for (const book of booksJson().books) expect(Boolean(book.price)).toBe(Boolean(book.storeUrl))
})

test('the browser tools say what they are, and the ones that act do not call themselves read-only', () => {
    const tools = {}
    new Function('document', 'navigator', 'location', readFileSync(new URL('../public/webmcp.js', import.meta.url), 'utf8'))({ modelContext: { registerTool: tool => (tools[tool.name] = tool) } }, {}, { origin: site, pathname: '/' })
    expect(Object.keys(tools).length).toBe(8)
    for (const tool of Object.values(tools)) {
        expect(tool.description.length).toBeGreaterThan(40)
        expect(typeof tool.execute).toBe('function')
        for (const property of Object.values(tool.inputSchema.properties)) expect(property.description).toBeTruthy()
    }
    for (const name of ['open_page', 'update_view', 'create_chart']) expect(tools[name].annotations.readOnlyHint).toBe(false)
    expect(tools.convert_page_to_markdown.annotations.untrustedContentHint).toBe(true)
})

test('a screen inside a tool stays out of the search and still announces its Markdown', () => {
    const html = appScreenHtml('<html><head><meta name="robots" content="index, follow" /></head><body></body></html>', '/tools/explore-s3/changelog')
    expect(html).toContain('<meta name="robots" content="noindex, follow" />')
    expect(html).not.toContain('content="index, follow"')
    expect(html).toContain('href="/tools/explore-s3/changelog/index.md"')
    expect(appScreenHtml(html, '/tools/explore-s3/changelog')).toBe(html)
})

test('every moved address has one rule the server reads, and /ask keeps the POST', () => {
    const rules = redirectsFile().trim().split('\n').map(line => line.split(' '))
    for (const [from, to, status] of rules) {
        expect(from).toStartWith('/')
        expect(to).toMatch(/^(\/(?!\/)|https:\/\/)/)
        expect(['301', '307']).toContain(status)
    }
    expect(new Set(rules.map(([from]) => from)).size).toBe(rules.length)
    expect(rules).toContainEqual(['/ask', 'https://api.ciromaciel.click/ask', '307'])
})
