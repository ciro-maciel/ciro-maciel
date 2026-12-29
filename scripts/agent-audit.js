/**
 * EVERY PAGE, READ THE WAY AN AGENT READS IT (29/12/2026).
 *
 *   bun scripts/agent-audit.js            dist/, the last step of `postbuild`: a page that fails stops the deploy
 *   bun scripts/agent-audit.js --live     the site on the air, plus what only the server does (headers, 404)
 *
 * is-agentic.com scans the home and a sample of five pages. This checks the
 * same things on all of them, so a new kind of page cannot arrive without its
 * Markdown, its heading or its structured data. A redirect (meta refresh) and
 * a page marked noindex on purpose are left out.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const SITE = 'https://ciromaciel.click'
const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
// Agents cut a page that is too long; ora measures the text, about four characters a token
const MAX_MARKDOWN = 100_000
const MIN_TEXT = 200

const attribute = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*"([^"]*)"`, 'i'))?.[1]
const metaOf = (html, key) => (html.match(/<meta\s[^>]*>/gi) ?? []).map(tag => ((attribute(tag, 'name') ?? attribute(tag, 'property')) === key ? attribute(tag, 'content') : null)).find(Boolean)
const linkOf = (html, rel, type) => (html.match(/<link\s[^>]*>/gi) ?? []).filter(tag => attribute(tag, 'rel') === rel && (!type || attribute(tag, 'type') === type)).map(tag => attribute(tag, 'href'))[0]
const textOf = html => html.replace(/<(script|style|svg|noscript)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

/** What is wrong with one page: a list of sentences, empty when nothing is. */
export function auditPage({ path, html, markdown, isInSitemap = true }) {
    const wrong = []
    const need = (isRight, sentence) => isRight || wrong.push(sentence)
    const address = `${SITE}${path === '/' ? '/' : path}`
    const same = url => url?.replace(/\/$/, '') === address.replace(/\/$/, '')

    need(/<html[^>]*\slang="[a-z]{2}/i.test(html), 'no language on <html>')
    need(html.match(/<title>([^<]+)<\/title>/)?.[1]?.trim(), 'no title')
    need(metaOf(html, 'description'), 'no description')
    // A copy says so: its canonical, and its card, point to the page it repeats (/privacy, a connector with its own address)
    const isCopy = !isInSitemap && !same(linkOf(html, 'canonical'))
    need(linkOf(html, 'canonical'), 'no canonical')
    need(isCopy || same(linkOf(html, 'canonical')), `canonical is ${linkOf(html, 'canonical')}`)
    for (const key of ['og:title', 'og:description', 'og:image', 'og:type', 'og:url']) need(metaOf(html, key), `no ${key}`)
    need(isCopy || same(metaOf(html, 'og:url')), `og:url is ${metaOf(html, 'og:url')}`)

    const blocks = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map(match => match[1])
    need(blocks.length, 'no JSON-LD')
    for (const block of blocks) {
        try {
            JSON.parse(block)
        } catch {
            wrong.push('JSON-LD that does not parse')
        }
    }

    const body = html.replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, '')
    const levels = [...body.matchAll(/<h([1-6])[\s>]/gi)].map(match => Number(match[1]))
    need(levels.filter(level => level === 1).length === 1, `${levels.filter(level => level === 1).length} h1`)
    need((body.match(/<main[\s>]/gi) ?? []).length === 1, `${(body.match(/<main[\s>]/gi) ?? []).length} <main>`)
    need(textOf(html).length >= MIN_TEXT, 'no text without JavaScript')
    for (const [tag] of body.matchAll(/<img\s[^>]*>/gi)) if (attribute(tag, 'alt') === undefined && !/\salt(\s|>|\/)/.test(tag)) wrong.push(`image without alt: ${attribute(tag, 'src')}`)
    for (const [, open, inside] of body.matchAll(/<(button\b[^>]*)>([\s\S]*?)<\/button>/gi)) if (!/aria-hidden="true"|\shidden(=|\s|$)/.test(open) && !attribute(`<${open}`, 'aria-label') && !attribute(`<${open}`, 'aria-labelledby') && !attribute(`<${open}`, 'title') && !textOf(inside) && !/alt="[^"]+"|aria-label="[^"]+"/.test(inside)) wrong.push('button without a name')

    const twin = path === '/' ? '/index.md' : `${path}/index.md`
    need(linkOf(html, 'alternate', 'text/markdown') === twin, `the Markdown is not announced (${twin})`)
    if (!markdown) wrong.push('no Markdown twin')
    else {
        need(/^---\n[\s\S]*?\n---\n/.test(markdown), 'Markdown without frontmatter')
        need(/^# \S/m.test(markdown), 'Markdown without a heading')
        need((markdown.match(/^```/gm) ?? []).length % 2 === 0, 'Markdown with an open code fence')
        need(markdown.length <= MAX_MARKDOWN, `Markdown with ${markdown.length} characters`)
        need(markdown.replace(/^---\n[\s\S]*?\n---\n/, '').length >= MIN_TEXT, 'Markdown almost empty')
    }
    return wrong
}

const isLeftOut = html => /http-equiv="refresh"/i.test(html) || /noindex/.test(metaOf(html, 'robots') ?? '')

const addressesOf = sitemap => new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1].replace(SITE, '').replace(/\/$/, '') || '/'))

function* pagesOfDist(dir = DIST, listed = addressesOf(readFileSync(join(DIST, 'sitemap.xml'), 'utf8'))) {
    for (const name of readdirSync(dir)) {
        const file = join(dir, name)
        if (statSync(file).isDirectory()) yield* pagesOfDist(file, listed)
        else if (name === 'index.html') {
            const html = readFileSync(file, 'utf8')
            const twin = file.replace(/\.html$/, '.md')
            const path = `/${relative(DIST, dirname(file))}`
            yield { path, isInSitemap: listed.has(path), html, markdown: existsSync(twin) ? readFileSync(twin, 'utf8') : null }
        }
    }
}

async function inParallel(items, size, run) {
    const queue = [...items]
    await Promise.all(Array.from({ length: size }, async () => {
        while (queue.length) await run(queue.shift())
    }))
}

async function pagesLive() {
    const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text()
    const paths = [...addressesOf(sitemap)]
    const pages = []
    await inParallel(paths, 24, async path => {
        const url = `${SITE}${path}`
        const [page, twin, agent, mode] = await Promise.all([
            fetch(url, { headers: { accept: 'text/html' } }),
            fetch(url, { headers: { accept: 'text/markdown' } }),
            fetch(url, { headers: { accept: '*/*', 'user-agent': 'Claude-User/1.0' } }),
            fetch(`${url}?mode=agent`),
        ])
        const isMarkdown = response => response.headers.get('content-type')?.startsWith('text/markdown')
        const server = []
        if (page.status !== 200) server.push(`status ${page.status}`)
        if (!/rel="alternate"; type="text\/markdown"/.test(page.headers.get('link') ?? '')) server.push('no Link header to the Markdown')
        if (!isMarkdown(twin)) server.push('Accept: text/markdown gets HTML')
        if (!isMarkdown(agent)) server.push('Claude-User gets HTML')
        if (!isMarkdown(mode)) server.push('?mode=agent gets HTML')
        const [html, markdown] = await Promise.all([page.text(), isMarkdown(twin) ? twin.text() : null, agent.body?.cancel(), mode.body?.cancel()])
        pages.push({ path, html, markdown, server })
    })
    return pages
}

async function main() {
    const isLive = process.argv.includes('--live')
    const pages = isLive ? await pagesLive() : [...pagesOfDist()]
    const byProblem = new Map()
    let checked = 0
    for (const page of pages) {
        if (isLeftOut(page.html)) continue
        checked++
        for (const sentence of [...(page.server ?? []), ...auditPage(page)]) {
            const kind = sentence.replace(/https?:\S+|\/\S*index\.md|\d+/g, '…').replace(/image without alt: .*/, 'image without alt')
            if (!byProblem.has(kind)) byProblem.set(kind, [])
            byProblem.get(kind).push(`${page.path} (${sentence})`)
        }
    }
    for (const [kind, where] of [...byProblem].sort((a, b) => b[1].length - a[1].length)) console.log(`  ${where.length} × ${kind}\n${where.slice(0, 4).map(line => `      ${line}`).join('\n')}`)
    console.log(`[agent-audit] ${checked} pages, ${byProblem.size ? `${byProblem.size} kinds of problem` : 'every one reads right'}`)
    if (byProblem.size) process.exit(1)
}

if (import.meta.main) await main()
