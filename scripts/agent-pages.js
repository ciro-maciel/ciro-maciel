/**
 * WHAT AGENTS READ, ON EVERY PAGE (29/12/2026). The last writer of `postbuild`, over the finished HTML.
 *
 *   bun scripts/agent-pages.js
 *
 * agent-files.js runs before React draws the pages and turns the prerendered text into Markdown. This runs
 * after everything, tools included, and completes the picture:
 *
 *   every page   its Markdown (a page that still has none gets it from the screen, page-markdown.js), the
 *                <link> that announces it, and /webmcp.js, the tools an agent in the browser can call
 *   the home     its Markdown gains the way in: endpoints, servers, keys and prices (data/developers.js)
 *   the root     /auth.md, /pricing.md, /openapi.json, /books.json, the llms.txt of each part of the site,
 *                the feeds of structured data (/schemamap.xml) and the documents under /.well-known/
 *
 * The API reads /books.json (tools/mcp/src/api/search.js): keep its shape.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

import BOOKS from '../src/data/books.json'
import { BOOK_EXTRAS } from '../src/data/book-extras.js'
import { API, DOCS_MCP, HOME_FOR_AGENTS, REPO, TOOLS_MCP } from '../src/data/developers.js'
import { bookPrice } from '../src/data/prices.js'
import { pricingMarkdown } from '../src/data/pricing.js'
import { SITE } from '../src/data/site.js'
import { addressOf, markdownDocument, pageMeta, skillsIndex, SKILL_MD, SKILL_NAME } from './agent-files.js'
import { AUTH_MD } from './auth-md.js'
import { llmsFiles } from './generate-llms.js'
import { screenToMarkdown } from './page-markdown.js'
import { readSnapshot } from './sync-api.js'

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const URL_OF = path => `${SITE.url}${path}`

function write(path, content) {
    const file = join(DIST, path)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, typeof content === 'string' ? content : `${JSON.stringify(content, null, 2)}\n`)
}

function* htmlFiles(dir = DIST) {
    for (const name of readdirSync(dir)) {
        const path = join(dir, name)
        if (statSync(path).isDirectory()) yield* htmlFiles(path)
        else if (name === 'index.html') yield path
    }
}

const isRedirect = html => /http-equiv="refresh"/i.test(html)
const isNoindex = html => /<meta[^>]*name="robots"[^>]*noindex/i.test(html)

// ─── Every page ───

/** The Markdown of a page from what the screen shows, for the pages agent-files.js could not convert. */
function markdownOfScreen(html, address) {
    // The design system is the whole API of the kit: its own index leads to the full text in one step
    if (address === '/design-system') return markdownDocument(readFileSync(join(DIST, 'llms-design.txt'), 'utf8'), address, pageMeta(html))
    const main = html.match(/<main[\s>][\s\S]*<\/main>/i)?.[0]
    return main ? markdownDocument(screenToMarkdown(main, SITE.url), address, pageMeta(html)) : null
}

export function headOf(address) {
    return [`<link rel="alternate" type="text/markdown" href="${address === '/' ? '' : address}/index.md" title="Esta página em Markdown" />`, '<meta name="is-agentic-site-type" content="content" />', '<script defer src="/webmcp.js"></script>'].join('\n')
}

const THIN = 700
const structured = new Map()

function collectStructuredData(html) {
    for (const [, block] of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
        const data = JSON.parse(block)
        for (const item of Array.isArray(data) ? data : [data]) {
            // The trail of links repeats the sitemap; it is not an object someone looks for
            if (item['@type'] === 'BreadcrumbList') continue
            const line = JSON.stringify({ '@context': 'https://schema.org', ...item })
            structured.set(item['@id'] ? `${item['@type']} ${item['@id']}` : line, line)
        }
    }
}

/**
 * A screen inside a tool (its changelog, its preferences) is a copy of the
 * tool's shell, empty until the app runs, and its canonical is the tool. It
 * stays out of the search, and an agent that lands there reads the tool's page.
 */
export function appScreenHtml(html, address) {
    const robots = '<meta name="robots" content="noindex, follow" />'
    const marked = /<meta[^>]*name="robots"[^>]*>/i.test(html) ? html.replace(/<meta[^>]*name="robots"[^>]*>/i, robots) : html.replace('</head>', `${robots}\n</head>`)
    return marked.includes('type="text/markdown"') ? marked : marked.replace('</head>', `${headOf(address)}\n</head>`)
}

function completeAppScreen({ file, html, address }) {
    const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1]?.replace(SITE.url, '').replace(/\/$/, '')
    if (!canonical || !address.startsWith(`${canonical}/`)) return false
    const tool = join(DIST, canonical, 'index.md')
    if (!existsSync(tool)) return false
    writeFileSync(file.replace(/\.html$/, '.md'), readFileSync(tool, 'utf8'))
    writeFileSync(file, appScreenHtml(html, address))
    return true
}

function everyPage() {
    const counts = { pages: 0, fromScreen: 0 }
    const screens = []
    for (const file of htmlFiles()) {
        let html = readFileSync(file, 'utf8')
        if (isRedirect(html)) continue
        const address = addressOf(file)
        const twin = file.replace(/\.html$/, '.md')
        // Three pages have only a title and a line in the prerender (prerender.js): their text is on the screen
        const isThin = existsSync(twin) && readFileSync(twin, 'utf8').length < THIN
        if (isThin || !existsSync(twin)) {
            const markdown = markdownOfScreen(html, address)
            if (!markdown) {
                screens.push({ file, html, address })
                continue
            }
            writeFileSync(twin, markdown)
            counts.fromScreen++
        }
        if (!isNoindex(html)) collectStructuredData(html)
        if (!html.includes('type="text/markdown"')) {
            html = html.replace('</head>', `${headOf(address)}\n</head>`)
            writeFileSync(file, html)
        }
        counts.pages++
    }
    for (const screen of screens) if (completeAppScreen(screen)) counts.pages++
    return counts
}

// ─── The home ───

function completeHome() {
    const file = join(DIST, 'index.md')
    const text = readFileSync(file, 'utf8')
    const end = text.lastIndexOf('\n---\n\nPágina:')
    if (end < 0) throw new Error('agent-pages: the home Markdown has no closing line')
    if (!text.includes('## For agents')) writeFileSync(file, `${text.slice(0, end)}\n${HOME_FOR_AGENTS}\n${text.slice(end)}`)
}

// ─── /.well-known/ ───

const TRUST = { identity: SITE.url, identityType: 'https' }
const entry = (name, kind, fields) => ({ identifier: `urn:air:ciromaciel.click:${name}:${kind}`, ...fields })

export const CATALOG_ENTRIES = [
    entry('tools', 'mcp', {
        displayName: 'Ciro Cesar Maciel: tools (MCP)',
        type: 'application/mcp-server-card+json',
        url: `${TOOLS_MCP}/server-card`,
        description: 'Free tools with no sign-in: charts from CSV, favicons, text to speech, web page to Markdown, time zones, passwords, backgrounds and mind maps.',
        tags: ['mcp', 'tools', 'free', 'charts', 'text-to-speech', 'markdown'],
        capabilities: ['data_to_chart', 'web_to_markdown', 'text_to_speech', 'compare_timezones', 'generate_favicon', 'generate_password'],
        representativeQueries: ['draw a chart from this CSV', 'read this web page as Markdown', 'turn this text into an MP3 in Portuguese'],
    }),
    entry('docs', 'mcp', {
        displayName: 'Ciro Cesar Maciel: site and docs (MCP)',
        type: 'application/mcp-server-card+json',
        url: `${DOCS_MCP}/server-card`,
        description: 'Searches and reads ciromaciel.click: the books on using AI at work, their free kits, prompts, rules and the API guide.',
        tags: ['mcp', 'docs', 'search', 'books', 'portuguese'],
        capabilities: ['search_docs', 'get_page'],
        representativeQueries: ['qual livro ensina IA para advogado', 'how do I authenticate on the Ciro Cesar Maciel API'],
    }),
    entry('api', 'api', {
        displayName: 'Ciro Cesar Maciel API',
        type: 'application/vnd.oai.openapi+json',
        url: URL_OF('/openapi.json'),
        description: 'The same tools and the search of the site over REST, described in OpenAPI 3.1. No key needed; a free one raises the limit.',
        tags: ['rest', 'openapi', 'free'],
        capabilities: ['run tools', 'search the site', 'list books', 'batch', 'sandbox'],
        representativeQueries: ['REST API to convert a web page to Markdown', 'free API to draw a chart'],
    }),
    entry('ask', 'api', {
        displayName: 'Ask ciromaciel.click (NLWeb)',
        type: 'application/json',
        url: `${API}/ask`,
        description: 'Takes a question in plain words and returns the pages that answer it. NLWeb, with streaming.',
        tags: ['nlweb', 'search'],
        capabilities: ['ask'],
        representativeQueries: ['quero aprender IA para o escritório', 'ferramenta para tirar o fundo de uma foto'],
    }),
    entry('site', 'agent', {
        displayName: 'Ciro Cesar Maciel (A2A agent)',
        type: 'application/a2a-agent-card+json',
        url: URL_OF('/.well-known/agent-card.json'),
        description: 'An agent other agents can message: it says what the site has for a need, with the address of each page.',
        tags: ['a2a', 'search'],
        capabilities: ['find-on-site'],
        representativeQueries: ['what does ciromaciel.click have for a small business'],
    }),
    entry('tools', 'skill', {
        displayName: 'Skill: tools and books of Ciro Cesar Maciel',
        type: 'text/markdown',
        url: URL_OF(`/.well-known/agent-skills/${SKILL_NAME}/SKILL.md`),
        description: 'Teaches an agent when to use these tools and how to recommend the right book.',
        tags: ['skill', 'agent-skills'],
        capabilities: ['tools', 'books'],
        representativeQueries: ['install a skill with free tools', 'recommend a book on AI at work in Portuguese'],
    }),
]

const HOST = { displayName: SITE.name, identifier: SITE.url, documentationUrl: URL_OF('/developers'), logoUrl: URL_OF('/icon.png') }

function wellKnown() {
    const put = (name, data) => write(`.well-known/${name}`, data)
    put('ard.json', { host: HOST, entries: CATALOG_ENTRIES.map(item => ({ ...item, trustManifest: TRUST })) })
    put('ai-catalog.json', { specVersion: '0.9', host: HOST, entries: CATALOG_ENTRIES })
    put('api-catalog', {
        linkset: [
            {
                anchor: URL_OF('/.well-known/api-catalog'),
                item: [
                    { href: `${API}/v1`, title: 'Ciro Cesar Maciel API' },
                    { href: `${API}/ask`, title: 'Ask ciromaciel.click (NLWeb)' },
                    { href: TOOLS_MCP, title: 'Tools (MCP)' },
                    { href: DOCS_MCP, title: 'Site and docs (MCP)' },
                ],
            },
            {
                anchor: `${API}/v1`,
                'service-desc': [{ href: URL_OF('/openapi.json'), type: 'application/vnd.oai.openapi+json' }],
                'service-doc': [{ href: URL_OF('/developers'), type: 'text/html' }, { href: URL_OF('/developers/index.md'), type: 'text/markdown' }],
                status: [{ href: `${API}/health`, type: 'application/json' }],
                'terms-of-service': [{ href: URL_OF('/legal/terms'), type: 'text/html' }],
            },
        ],
    })
    put('agent-card.json', readSnapshot('agent-card.json'))
    put('oauth-protected-resource', readSnapshot('oauth-protected-resource.json'))
    put('oauth-authorization-server', readSnapshot('oauth-authorization-server.json'))
    put('http-message-signatures-directory', readSnapshot('http-message-signatures-directory.json'))
    // The card of the server that does the work; the other one is in the catalogs above
    const card = readSnapshot('mcp-tools-card.json')
    put('mcp/server-card.json', card)
    put('mcp.json', { ...card, servers: [card, readSnapshot('mcp-docs-card.json')] })
    put(`agent-skills/${SKILL_NAME}/SKILL.md`, SKILL_MD)
    put('agent-skills/index.json', skillsIndex(SKILL_MD))
    // RFC 9116. A year from this build: every deploy renews it
    const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString()
    put('security.txt', `Contact: ${URL_OF('/contact')}\nExpires: ${expires}\nPreferred-Languages: pt, en\nPolicy: ${URL_OF('/legal/security')}\nCanonical: ${URL_OF('/.well-known/security.txt')}\n`)
}

// ─── The root ───

export const booksJson = () => ({
    books: BOOKS.map(book => {
        const extras = BOOK_EXTRAS[book.slug] ?? {}
        const kit = book.kit ?? extras.kit
        return {
            slug: book.slug,
            title: book.title,
            subtitle: book.subtitle,
            level: book.level ?? null,
            summary: book.summary,
            audience: book.audience,
            url: URL_OF(`/books/${book.slug}`),
            storeUrl: extras.amazon ?? null,
            price: bookPrice(book),
            kitUrl: kit ? URL_OF(kit.path) : null,
        }
    }),
})

function feeds() {
    write('feeds/schema.jsonl', `${[...structured.values()].join('\n')}\n`)
    write(
        'schemamap.xml',
        `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:sf="http://schema.org/schemas/schemafeed/0.1">
  <url><loc>${URL_OF('/feeds/schema.jsonl')}</loc><sf:contentType>structuredData/schema.org</sf:contentType></url>
  <url><loc>${URL_OF('/feed.xml')}</loc><sf:contentType>structuredData/rss</sf:contentType></url>
</urlset>
`
    )
}

export function buildAgentPages() {
    write('auth.md', AUTH_MD)
    write('pricing.md', pricingMarkdown())
    write('openapi.json', readSnapshot('openapi.json'))
    write('books.json', booksJson())
    const llms = llmsFiles()
    for (const [path, text] of Object.entries(llms)) write(path, text)
    wellKnown()
    const { pages, fromScreen } = everyPage()
    completeHome()
    feeds()
    console.log(`[agent-pages] ${pages} pages announce their Markdown (${fromScreen} from the screen), ${structured.size} structured objects, ${Object.keys(llms).length} llms files, repository ${REPO}`)
}

if (import.meta.main) buildAgentPages()
