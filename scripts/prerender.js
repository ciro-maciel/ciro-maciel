/**
 * The pages that bring people from search, each written as its own HTML.
 *
 *   bun scripts/prerender.js        (run by `postbuild`, after prerender-legal)
 *
 * The site is a single-page app: without JavaScript, every address is the
 * same shell, with the home's title and an empty <div id="root">. A crawler
 * that does not run JavaScript, or the preview of a link shared in a chat,
 * sees nothing of the book it was sent to. So, after the build, each page
 * below is written to dist/<path>/index.html: the shell with that page's
 * title, description, canonical, Open Graph and Twitter tags, its JSON-LD,
 * and its text inside #root. The Hoster serves that file for the address, and
 * React replaces the text with the page as soon as it loads — the same
 * pattern as scripts/prerender-legal.js.
 *
 * The words come from the same modules the pages read (src/data/seo.js,
 * books.json, book-extras.js, the kit data, public/tools.json), so the HTML a
 * crawler reads and the page a reader sees say the same thing.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import BOOKS_JSON from '../src/data/books.json'
import { BOOK_EXTRAS, SERIES, amazonSearch, volumeLabel } from '../src/data/book-extras.js'
import { GUIDES, guidePath } from '../src/data/guides.js'
import { CHAPTER_SUMMARIES } from '../src/data/chapter-summaries.js'
import { AUTHOR, SITE_URL, guideSeo, guideLd, bookLd, bookSeo, booksSeo, breadcrumbLd, clip, kitLd, kitSeo, kitTaskSeo, sharedTaskNames, seriesLd, snippetIndexSeo, snippetLd, snippetSeo, alternativeSeo, alternativesIndexSeo, awesomeSeo, awesomeListSeo, appLd, faqLd, itemListLd, mcpIndexSeo, mcpSeo, mcpLd } from '../src/data/seo.js'
import { KITS, PROFESSION_KITS } from '../src/data/kits.js'
import { bookHome, standInBook } from '../src/data/kit-book.js'
import { PROMPTS } from '../src/data/prompts.js'
import { RULES } from '../src/data/rules.js'
import { AGENTS } from '../src/data/agents.js'
import { ALTERNATIVES, alternativesByApp } from '../src/data/alternatives.js'
import { AWESOME, listOfBook } from '../src/data/awesome.js'
import { readFileSync as readAwesome } from 'node:fs'
const AWESOME_LISTS = JSON.parse(readAwesome(new URL('../src/data/awesome-lists.json', import.meta.url), 'utf8'))
import { LINE_TOOLS } from '../src/data/line-tools.js'
import { MCP, mcpSiblings } from '../src/data/mcp.js'
import { CCM_STACK } from '../src/data/ccm-stack.js'
import { VSCODE } from '../src/data/vscode.js'
import { ASSISTANT_NAVIGATION } from '../src/data/assistant-navigation.js'
import { LANDINGS } from '../src/data/vscode-landings.js'
import { HERO, HOME_BOOKS, LINES, MCP_HOME, SHIFT, TOOLS } from '../src/data/site.js'
import { DEVELOPERS } from '../src/data/developers.js'
import { PRICING } from '../src/data/pricing.js'

// A kit the book.yml does not print (volumes 1 and 2) comes from BOOK_EXTRAS,
// as in data/catalog.js, so its pages are written like the others.
const BOOKS = BOOKS_JSON.map(book => ({ ...book, kit: book.kit ?? BOOK_EXTRAS[book.slug]?.kit ?? null }))
const SHARED_TASK_NAMES = sharedTaskNames(KITS)

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')

const escape = text =>
    String(text ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')

const STYLE = 'max-width:960px;margin:0 auto;padding:48px 20px;font-family:Montserrat,sans-serif;line-height:1.6;color:#4B5563'
const main = body => `<main class="prerender-static" style="${STYLE}">${body}</main>`
const link = (href, text) => `<a href="${escape(href)}">${escape(text)}</a>`
const list = items => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`

const HOME_CRUMB = { name: AUTHOR, path: '/' }
const BOOKS_CRUMB = { name: 'Livros', path: '/books' }

/** The shell with one page's head and body. */
function render(shell, { seo, ld = [], body }) {
    const url = `${SITE_URL}${seo.url}`
    const title = `${seo.title} — ${AUTHOR}`
    const image = seo.image ?? `${SITE_URL}/opengraph.webp`
    const meta = (attr, key, value) => [new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`), `$1${escape(value)}$2`]

    const replacements = [
        [/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`],
        meta('name', 'description', seo.description),
        [/(<link rel="canonical" href=")[^"]*(")/, `$1${escape(seo.canonical ?? url)}$2`],
        meta('property', 'og:type', seo.type ?? 'website'),
        meta('property', 'og:url', url),
        meta('property', 'og:title', title),
        meta('property', 'og:description', seo.description),
        meta('property', 'og:image', image),
        meta('name', 'twitter:url', url),
        meta('name', 'twitter:title', title),
        meta('name', 'twitter:description', seo.description),
        meta('name', 'twitter:image', image),
    ]

    let html = shell
    for (const [pattern, value] of replacements) {
        if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in dist/index.html`)
        html = html.replace(pattern, value)
    }
    // A cover is portrait, not the 1200 × 630 of the default card: drop the
    // fixed size so no network reads it wrong.
    if (seo.image && !seo.image.includes('/og/')) html = html.replace(/\s*<meta property="og:image:width" content="1200" \/>\s*<meta property="og:image:height" content="630" \/>/, '')

    const scripts = ld.map(data => `<script type="application/ld+json">${JSON.stringify(data)}</script>`).join('\n')
    html = html.replace('</head>', `${scripts}\n</head>`)
    if (!html.includes('<div id="root"></div>')) throw new Error('prerender: <div id="root"></div> not found')
    return html.replace('<div id="root"></div>', `<div id="root">${main(body)}</div>`)
}

// The pages written in English say so on <html>: a screen reader and a search engine read the language there.
const ENGLISH = /^\/(vscode|assistant-navigation|developers)(\/|$)/

async function write(path, page) {
    const html = ENGLISH.test(path) ? page.replace(/<html([^>]*)\slang="pt-BR"/, '<html$1 lang="en"') : page
    const file = path === '/' ? join(DIST, 'index.html') : join(DIST, path, 'index.html')
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, html)
    console.log(`[prerender] ${file.replace(DIST, 'dist')}`)
}

// ─── The pages ────────────────────────────────────────────────────────────

const storeOf = book => BOOK_EXTRAS[book.slug]?.amazon ?? amazonSearch(book)

function booksPage() {
    return {
        seo: booksSeo(),
        ld: [seriesLd(), breadcrumbLd([HOME_CRUMB, BOOKS_CRUMB])],
        body: [
            `<p>Livros · ${escape(SERIES.name)}</p>`,
            `<h1>${escape(SERIES.title)}</h1>`,
            `<p>${escape(SERIES.description)}</p>`,
            ...SERIES.levels.map(({ level, text }) => {
                const books = BOOKS.filter(book => book.level === level)
                return `<section><h2>Nível ${level}</h2><p>${escape(text)}</p>${books.length ? list(books.map(book => `${link(`/books/${book.slug}`, book.title)}: ${escape(book.subtitle)}`)) : ''}</section>`
            }),
            `<section><h2>Guias independentes</h2>${list(BOOKS.filter(book => !book.level).map(book => `${link(`/books/${book.slug}`, book.title)}: ${escape(book.subtitle)}`))}</section>`,
            `<p>${escape(SERIES.aiNote)}</p>`,
        ].join(''),
    }
}

function bookPage(book) {
    const others = BOOKS.filter(other => other.slug !== book.slug)
    return {
        seo: bookSeo(book),
        ld: [bookLd(book), breadcrumbLd([HOME_CRUMB, BOOKS_CRUMB, { name: book.title, path: `/books/${book.slug}` }])],
        body: [
            `<p>${book.volume ? `${escape(SERIES.name)} · Volume ${book.volume} · Nível ${book.level}, ${escape(book.levelName)}` : volumeLabel(book)}</p>`,
            `<h1>${escape(book.title)}</h1>`,
            `<p><em>${escape(book.subtitle)}</em></p>`,
            `<p><strong>${escape(book.hook)}</strong></p>`,
            `<p>${escape(book.summary)}</p>`,
            `<p>${link(storeOf(book), 'Ver na Amazon')}${book.kit ? ` · ${link(book.kit.path, 'Abrir o kit online')}` : ''}</p>`,
            listOfBook(book.slug) ? `<p>${link(`${AWESOME.path}/${listOfBook(book.slug).slug}`, `As fontes e ferramentas do livro, sempre atualizadas: ${listOfBook(book.slug).title}`)}</p>` : '',
            `<h2>Para quem é</h2><p>${escape(book.audience)}</p>`,
            `<h2>O que você leva</h2>${list(book.bullets.map(escape))}`,
            `<h2>O que tem dentro</h2><p>${escape(book.thisVolume)}</p><ol>${book.chapters.map((chapter, index) => `<li>${escape(chapter)}${CHAPTER_SUMMARIES[book.slug] ? `<p>${escape(CHAPTER_SUMMARIES[book.slug][index])}</p>` : ''}</li>`).join('')}</ol>`,
            `<h2>Como foi feito</h2>${list(SERIES.promises.map(escape))}<p>${escape(SERIES.aiNote)}</p>`,
            `<h2>${book.volume ? 'Na' : 'A'} série ${escape(SERIES.name)}</h2>${list(others.map(other => `${link(`/books/${other.slug}`, other.title)}: ${escape(other.subtitle)}`))}`,
        ].join(''),
    }
}

// The crumbs down to a kit: the book's page, or only /books while the book is
// not on sale (data/kit-book.js).
const kitCrumbs = book => [HOME_CRUMB, BOOKS_CRUMB, ...(book.isOnSale === false ? [] : [{ name: book.title, path: `/books/${book.slug}` }])]

function kitPage(book) {
    if (PROFESSION_KITS[book.slug]) return professionKitPage(book)
    // No fallback: until 22/12/2026 a kit missing from the map was written with another book's prompts.
    if (!KITS[book.slug]) throw new Error(`prerender: ${book.slug} has a kit and is not in src/data/kits.js`)
    const { TASKS, TEMPLATES, TRAIL, thing = 'sistema' } = KITS[book.slug]
    const home = bookHome(book)
    return {
        seo: kitSeo(book),
        ld: [kitLd(book), breadcrumbLd([...kitCrumbs(book), { name: 'Kit online', path: `/books/${book.slug}/kit` }])],
        body: [
            `<p>${link(home, `${book.kit.label} · ${book.title} · ${volumeLabel(book)}`)}</p>`,
            `<h1>O kit do ${escape(book.title)}</h1>`,
            TRAIL
                ? `<p>O seu ${thing} preenchido uma vez, e os prompts do livro saem prontos para ele; a trilha dos passos, com o que conferir em cada um.</p><h2>A trilha</h2>${list(TRAIL.map((step, index) => `${escape(step.title)}: ${escape(step.step)}${list(TASKS.filter(task => task.group === index + 1).map(task => link(`/books/${book.slug}/kit/${task.id}`, task.name)))}`))}`
                : `<p>Os pedidos do livro para preencher e copiar, os checklists de conferência, os modelos de planilha e de texto, e o que muda mais rápido do que um livro.</p><h2>Os pedidos, um por tarefa</h2>${list(TASKS.map(task => `${link(`/books/${book.slug}/kit/${task.id}`, task.name)} (${escape(task.chap)}): ${escape(clip(task.result, 200))}`))}`,
            TEMPLATES.length ? `<h2>Modelos para colar</h2>${list(TEMPLATES.map(template => `${escape(template.title)} (${escape(template.chap)})`))}` : '',
            `<p>Este kit acompanha o livro ${link(home, book.title)}, de ${escape(AUTHOR)}.</p>`,
        ].join(''),
    }
}

// The kit of a profession book (pages/ProfessionKit.jsx): the documents of its chapters and the resources.
function professionKitPage(book) {
    const kit = PROFESSION_KITS[book.slug]
    const home = bookHome(book)
    const documents = kit.parts.flatMap(part => part.chapters).filter(chapter => chapter.document)
    return {
        seo: kitSeo(book),
        ld: [kitLd(book), breadcrumbLd([...kitCrumbs(book), { name: 'Kit online', path: `/books/${book.slug}/kit` }])],
        body: [
            `<p>${link(home, `${book.kit.label} · ${book.title} · ${volumeLabel(book)}`)}</p>`,
            `<h1>O kit do ${escape(book.title)}</h1>`,
            '<p>Os documentos do livro, um por capítulo, para preencher no navegador e levar ao cliente ou ao time.</p>',
            `<h2>Os documentos</h2>${list(documents.map(chapter => `${escape(chapter.document.name)} (Capítulo ${chapter.number}): ${escape(chapter.purpose)}`))}`,
            `<h2>Os recursos, conferidos em ${escape(kit.checkedOn)}</h2>${list(kit.resources.map(resource => escape(resource.title)))}`,
            `<p>Este kit acompanha o livro ${link(home, book.title)}, de ${escape(AUTHOR)}.</p>`,
        ].join(''),
    }
}

// One task of a kit on its own page (pages/KitItem.jsx).
function kitTaskPage(book, task) {
    const { TASKS, testedNote, TRAIL, noun = 'pedido', resultLabel = 'No teste do livro', itemLead } = KITS[book.slug]
    const seo = kitTaskSeo(book, task, SHARED_TASK_NAMES)
    const kitPath = `/books/${book.slug}/kit`
    // A build kit (TRAIL) has no test result and lists the prompts of the same step.
    const others = TASKS.filter(other => other.id !== task.id && (!TRAIL || other.group === task.group))
    return {
        seo,
        ld: [snippetLd(seo), breadcrumbLd([...kitCrumbs(book), { name: 'Kit online', path: kitPath }, { name: task.name, path: seo.url }])],
        body: [
            `<p>${link(kitPath, `Kit online · ${book.title}`)}</p>`,
            `<h1>${escape(seo.title)}</h1>`,
            `<p>${escape(itemLead ?? `O ${noun} do livro ${book.title} para esta tarefa, pronto para preencher e copiar.`)}</p>`,
            task.result ? `<h2>${escape(resultLabel)}</h2><p>${escape(task.result)}</p><p>${escape(testedNote)}</p>` : '',
            `<h2>O ${noun}</h2><pre>${escape(task.add ? `${task.tpl}\n\n${task.add}` : task.tpl)}</pre>`,
            task.fields.length ? `<h2>O que preencher</h2>${list(task.fields.map(field => `${escape(field.label)}${field.hint ? `: ${escape(field.hint)}` : ''}`))}` : '',
            task.checks.length ? `<h2>Confira</h2>${list(task.checks.map(escape))}` : '',
            task.privacy ? `<h2>Atenção</h2><p>${escape(task.privacy)}</p>` : '',
            others.length ? `<h2>${TRAIL ? `Os outros ${noun}s deste passo` : `Os outros ${noun}s do kit`}</h2>${list(others.map(other => link(`${kitPath}/${other.id}`, other.name)))}` : '',
            `<p>Este ${noun} vem do livro ${link(bookHome(book), book.title)}, de ${escape(AUTHOR)}.</p>`,
        ].join(''),
    }
}

// /prompts, /rules and /agents (pages/Snippet.jsx).
function snippetIndexPage(collection) {
    const seo = snippetIndexSeo(collection)
    return {
        seo,
        ld: [snippetLd(seo), breadcrumbLd([HOME_CRUMB, { name: collection.eyebrow, path: collection.path }])],
        body: [
            `<p>${escape(collection.eyebrow)}</p>`,
            `<h1>${escape(collection.title)}</h1>`,
            `<p>${escape(collection.description)}</p>`,
            collection.about ? `<p>${escape(collection.about.text)} ${link(collection.about.href, collection.about.label)}</p>` : '',
            collection.bundle ? `<h2>${escape(collection.bundleLabel)}</h2><pre>${escape(collection.bundle)}</pre>` : '',
            list(collection.items.map(item => `${link(`${collection.path}/${item.slug}`, item.label)}: ${escape(item.lead)}`)),
        ].join(''),
    }
}

function snippetPage(collection, item) {
    const seo = snippetSeo(collection, item)
    const others = collection.items.filter(entry => entry.slug !== item.slug)
    return {
        seo,
        ld: [snippetLd(seo), breadcrumbLd([HOME_CRUMB, { name: collection.eyebrow, path: collection.path }, { name: item.label, path: seo.url }])],
        body: [
            `<p>${link(collection.path, collection.eyebrow)}</p>`,
            `<h1>${escape(item.title)}</h1>`,
            `<p>${escape(item.lead)}</p>`,
            `<h2>${escape(collection.codeLabel)}</h2><pre>${escape(item.code)}</pre>`,
            item.never ? `<h2>O que ele nunca faz sozinho</h2>${list(item.never.map(escape))}` : `<h2>Confira</h2>${list(item.checks.map(escape))}`,
            `<h2>${item.test ? 'No teste' : 'De onde veio'}</h2><p>${escape(item.test ?? item.story)}</p>`,
            item.source ? `<p>${escape(item.source)}</p>` : '',
            `<h2>${escape(collection.more)}</h2>${list(others.map(entry => link(`${collection.path}/${entry.slug}`, entry.label)))}`,
        ].join(''),
    }
}

// /alternatives and /alternatives/<slug> (pages/Alternatives.jsx).
const ALTERNATIVES_CRUMB = { name: ALTERNATIVES.eyebrow, path: ALTERNATIVES.path }

function alternativesIndexPage() {
    const seo = alternativesIndexSeo()
    return {
        seo,
        ld: [snippetLd(seo), breadcrumbLd([HOME_CRUMB, ALTERNATIVES_CRUMB])],
        body: [
            `<p>${escape(ALTERNATIVES.eyebrow)}</p>`,
            `<h1>${escape(ALTERNATIVES.title)}</h1>`,
            `<p>${escape(ALTERNATIVES.description)}</p>`,
            ...alternativesByApp().map(({ app, items }) => `<h2>${escape(app.name)}</h2><p>${escape(app.line)}</p>${list(items.map(item => `${link(`${ALTERNATIVES.path}/${item.slug}`, `Alternativa ao ${item.competitor}`)}: ${escape(item.card)}`))}`),
            `<p>${escape(ALTERNATIVES.note)}</p>`,
        ].join(''),
    }
}

// /awesome (pages/Awesome.jsx).
function awesomePage() {
    const seo = awesomeSeo()
    return {
        seo,
        ld: [snippetLd(seo), breadcrumbLd([HOME_CRUMB, { name: AWESOME.eyebrow, path: AWESOME.path }])],
        body: [
            `<p>${escape(AWESOME.eyebrow)}</p>`,
            `<h1>${escape(AWESOME.title)}</h1>`,
            `<p>${escape(AWESOME.description)}</p>`,
            ...AWESOME.groups.map(group => `<h2>${escape(group.title)}</h2><p>${escape(group.line)}</p>${list(group.lists.map(item => `<a href="${item.url}?ref=site-awesome">${escape(item.title)}</a>: ${escape(item.description)}`))}`),
            `<p>${escape(AWESOME.note)} <a href="${AWESOME.feed.href}">${escape(AWESOME.feed.label)}</a> · <a href="${AWESOME.support.href}">${escape(AWESOME.support.label)}</a>: ${escape(AWESOME.support.note)}</p>`,
            `<h2>${escape(AWESOME.how.title)}</h2><p>${escape(AWESOME.how.description)}</p>${list(AWESOME.how.items.map(item => `<strong>${escape(item.title)}</strong>: ${escape(item.description)}`))}`,
            `<h2>${escape(AWESOME.closing.title)}</h2><p>${escape(AWESOME.closing.description)}</p><p><a href="${AWESOME.closing.cta.href}">${escape(AWESOME.closing.cta.label)}</a></p>`,
        ].join(''),
    }
}

// /awesome/<slug> (pages/AwesomeList.jsx): the list in Portuguese, every item through its short link.
const AWESOME_TAGS = { oficial: 'oficial', 'codigo-aberto': 'código aberto', gratis: 'grátis', pago: 'pago', api: 'API', sdk: 'SDK' }
function awesomeListPage(data) {
    const seo = awesomeListSeo(data)
    const entry = AWESOME.groups.flatMap(group => group.lists).find(item => item.slug === data.slug)
    const tags = item => [item.ours ? 'do autor' : '', ...item.tags.map(tag => AWESOME_TAGS[tag] ?? tag)].filter(Boolean)
    return {
        seo,
        ld: [snippetLd(seo), breadcrumbLd([HOME_CRUMB, { name: AWESOME.eyebrow, path: AWESOME.path }, { name: data.title, path: seo.url }])],
        body: [
            `<p>${escape(AWESOME.eyebrow)} · ${escape(entry?.kind ?? '')} · ${data.count} itens</p>`,
            `<h1>${escape(data.title)}</h1>`,
            `<p>${escape(data.intro || data.description)}</p>`,
            `<p><a href="${entry?.url ?? ''}">Abrir no GitHub</a></p>`,
            ...data.categories.map(category => `<h2 id="${category.id}">${escape(category.title)}</h2>${category.description ? `<p>${escape(category.description)}</p>` : ''}${list(category.items.map(item => `<a href="${item.link}">${escape(item.name)}</a>: ${escape(item.description)}${tags(item).length ? ` (${escape(tags(item).join(', '))})` : ''}`))}`),
            `<p>${escape(AWESOME.note)}</p>`,
        ].join(''),
    }
}

// /ccm-stack (pages/CcmStack.jsx): the same words the page shows, from data/ccm-stack.js.
function ccmStackPage() {
    const page = CCM_STACK
    const seo = { title: page.seo.title, description: page.seo.description, url: page.path }
    const { free, pro } = page.plans
    return {
        seo,
        ld: [snippetLd(seo), breadcrumbLd([HOME_CRUMB, { name: 'CCM Stack', path: page.path }]), faqLd({ faq: page.faq.questions })],
        body: [
            `<p>${escape(page.hero.subtitle)}</p>`,
            `<h1>${escape(page.hero.title)}</h1>`,
            `<p>${escape(page.hero.description)}</p>`,
            `<h2>${escape(page.problem.title)}</h2><p>${escape(page.problem.description)}</p>`,
            `<h3>${escape(page.problem.before.title)}</h3>${list(page.problem.before.items.map(escape))}`,
            `<h3>${escape(page.problem.after.title)}</h3>${list(page.problem.after.items.map(escape))}`,
            `<h2>${escape(page.how.title)}</h2><p>${escape(page.how.description)}</p>`,
            ...page.how.items.map(item => `<h3>${escape(item.title)}</h3><p>${escape(item.description)}</p>`),
            `<h2>${escape(page.proof.title)}</h2>${list(page.proof.stats.map(stat => `${escape(stat.value)} ${escape(stat.label)}`))}<p>${escape(page.proof.note)}</p>`,
            `<h2>${escape(page.start.title)}</h2>`,
            ...page.start.steps.map(step => `<h3>${escape(step.title)}</h3><p>${escape(step.description)}</p><pre>${escape(step.code)}</pre>`),
            `<h2>${escape(page.plans.title)}</h2><p>${escape(page.plans.description)}</p>`,
            `<h3>${escape(free.name)}: ${escape(free.priceText)}</h3>${list(free.features.map(escape))}`,
            `<h3>${escape(pro.name)}: R$ ${pro.priceDisplay.whole},${pro.priceDisplay.fraction}, ${escape(pro.period)}</h3>${list(pro.features.map(escape))}<p>${escape(pro.note)}</p>`,
            `<h2>${escape(page.faq.title)}</h2>`,
            ...page.faq.questions.map(entry => `<h3>${escape(entry.question)}</h3><p>${escape(entry.answer)}</p>`),
            `<p>${link(page.repo, 'O CCM Stack no GitHub')}</p>`,
        ].join(''),
    }
}

// /vscode (pages/Vscode.jsx): the same words, from data/vscode.js. The price is not here: the page
// reads it from Payments, so the crawler reads that Pro is a monthly plan in US dollars.
function vscodePage() {
    const page = VSCODE
    const seo = { title: page.seo.title, description: page.seo.description, url: page.path }
    return {
        seo,
        ld: [snippetLd(seo), breadcrumbLd([HOME_CRUMB, { name: 'VS Code extensions', path: page.path }]), faqLd({ faq: page.faq })],
        body: [
            `<p>${escape(page.hero.eyebrow)}</p>`,
            `<h1>${escape(page.hero.title)}</h1>`,
            `<p>${escape(page.hero.description)}</p>`,
            `<h2>${escape(page.how.title)}</h2>`,
            ...page.how.items.map(item => `<h3>${escape(item.title)}</h3><p>${escape(item.description)}</p>`),
            ...page.extensions.map(e => `<h2 id="${e.id}">${escape(e.name)}</h2><p>${escape(e.summary)}</p><h3>Free</h3>${list(e.free.map(escape))}${e.pro ? `<h3>Pro, a monthly plan in US dollars</h3>${list([...e.pro, `${page.model}, up to ${page.dailyRequests} AI requests a day`].map(escape))}` : e.freeOnly ? `<p>${escape(e.freeOnly)}</p>` : ''}<p>${link(e.openVsx, 'Install from Open VSX')} · ${link(e.marketplace, 'VS Code Marketplace')}</p>`),
            `<h2>Questions</h2>`,
            ...page.faq.map(entry => `<h3>${escape(entry.question)}</h3><p>${escape(entry.answer)}</p>`),
        ].join(''),
    }
}

// /vscode/<id> (pages/Vscode.jsx, VscodeExtension): one page per extension, the same words as its row on /vscode.
function vscodeExtensionPage(e) {
    const page = VSCODE
    const l = LANDINGS[e.id]
    if (l) {
        const seo = { title: l.seo.title, description: l.seo.description, url: e.path }
        return {
            seo,
            ld: [snippetLd(seo), breadcrumbLd([HOME_CRUMB, { name: 'VS Code extensions', path: page.path }, { name: e.name, path: e.path }]), faqLd({ faq: l.faq.map(([question, answer]) => ({ question, answer })) })],
            body: [
                `<p>${escape(l.hero.eyebrow)}</p>`, `<h1>${escape(l.hero.title)}</h1>`, `<p>${escape(l.hero.lead)}</p>`,
                `<p>${link(e.marketplace, 'Install free')} · ${link(e.openVsx, 'Open VSX')}</p>`,
                `<h2>${escape(l.problem.title)}</h2>${l.problem.text.map(t => `<p>${escape(t)}</p>`).join('')}`,
                `<h2>${escape(l.steps.title)}</h2>${list(l.steps.items.map(([t, x]) => `<strong>${escape(t)}</strong>: ${escape(x)}`))}`,
                ...l.showcase.map(s => `<h3>${escape(s.title)}</h3><p>${escape(s.text)}</p>${s.input ? `<pre><code>${escape(s.input)}</code></pre>` : ''}${s.output ? `<pre><code>${escape(s.output)}</code></pre>` : ''}`),
                `<h2>${escape(l.features.title)}</h2>${list(l.features.items.map(([t, x]) => `<strong>${escape(t)}</strong>: ${escape(x)}`))}`,
                l.pricing.pro ? `<h2>Free and Pro</h2><h3>Free</h3>${list(l.pricing.free.map(escape))}<h3>Pro, a monthly plan in US dollars</h3>${list([...l.pricing.pro, `${page.model}, up to ${page.dailyRequests} AI requests a day`].map(escape))}` : `<h2>Price</h2><p>${escape(l.pricing.freeNote || 'Free.')}</p>${list(l.pricing.free.map(escape))}${l.next ? `<p>${escape(l.next.text)} ${link(l.next.href, l.next.label)}</p>` : ''}`,
                `<h2>Questions</h2>${l.faq.map(([q, a]) => `<h3>${escape(q)}</h3><p>${escape(a)}</p>`).join('')}`,
                `<p>${link(page.path, `All ${page.extensions.length} extensions`)}</p>`,
            ].join(''),
        }
    }
    const seo = { title: `${e.name} for VS Code`, description: e.summary, url: e.path }
    return {
        seo,
        ld: [snippetLd(seo), breadcrumbLd([HOME_CRUMB, { name: 'VS Code extensions', path: page.path }, { name: e.name, path: e.path }])],
        body: [
            `<p>VS Code extension</p>`,
            `<h1>${escape(e.name)}</h1>`,
            `<p>${escape(e.summary)}</p>`,
            `<h2>Free</h2>${list(e.free.map(escape))}`,
            e.pro ? `<h2>Pro, a monthly plan in US dollars</h2>${list([...e.pro, `${page.model}, up to ${page.dailyRequests} AI requests a day`].map(escape))}` : e.freeOnly ? `<p>${escape(e.freeOnly)}</p>` : '',
            `<p>${link(e.openVsx, 'Install from Open VSX')} · ${link(e.marketplace, 'VS Code Marketplace')}</p>`,
            e.next ? `<h2>Next step</h2><p>${escape(e.next.text)}</p><p>${link(e.next.href, e.next.label)}</p>` : '',
            `<p>${link(page.path, `All ${page.extensions.length} extensions`)}</p>`,
        ].join(''),
    }
}

// /assistant-navigation (pages/AssistantNavigation.jsx): the same words, from data/assistant-navigation.js.
function assistantNavigationPage() {
    const page = ASSISTANT_NAVIGATION
    const seo = { title: page.seo.title, description: page.seo.description, url: page.path }
    return {
        seo,
        ld: [snippetLd(seo), breadcrumbLd([HOME_CRUMB, { name: 'Assistant Navigation', path: page.path }])],
        body: [
            `<p>${escape(page.hero.eyebrow)}</p>`,
            `<h1>${escape(page.hero.title)}</h1>`,
            `<p>${escape(page.hero.description)}</p>`,
            `<h2>${escape(page.why.title)}</h2><p>${escape(page.why.text)}</p>${list(page.why.items.map(escape))}`,
            `<h2>${escape(page.install.title)}</h2>${list(page.install.steps.map(escape))}<pre><code>${escape(page.install.command)}</code></pre><p>${escape(page.install.note)}</p>`,
            `<h2>${escape(page.tools.title)}</h2>${list(page.tools.items.map(([n, w, r]) => `${escape(n)}: ${escape(w)} (${r})`))}<p>${escape(page.tools.note)}</p>`,
            `<h2>Next step</h2><p>${escape(page.next.text)}</p><p>${link(page.next.href, page.next.label)}</p>`,
            `<p>${link(page.repo, 'The code on GitHub')}</p>`,
        ].join(''),
    }
}

// /mcp and /mcp/<id> (pages/Mcp.jsx).
const MCP_CRUMB = { name: 'Conectores MCP', path: MCP.path }

function mcpIndexPage() {
    const seo = mcpIndexSeo()
    return {
        seo,
        ld: [snippetLd(seo), breadcrumbLd([HOME_CRUMB, MCP_CRUMB]), faqLd(MCP)],
        body: [
            `<p>${escape(MCP.eyebrow)} · ${MCP.count} conectores</p>`,
            `<h1>${escape(MCP.title)}</h1>`,
            `<p>${escape(MCP.lead)}</p>`,
            `<h2>${escape(MCP.explain.title)}</h2>${list(MCP.explain.steps.map(step => `<strong>${escape(step.title)}</strong>: ${escape(step.text)}`))}`,
            ...MCP.groups.map(group => `<h2>${escape(group.title)}</h2><p>${escape(group.text)}</p>${list(group.items.map(item => `${link(`${MCP.path}/${item.id}`, item.title)}: ${escape(item.description)}`))}`),
            `<h2>Você no controle</h2>${list(MCP.trust.map(cell => `<strong>${escape(cell.title)}</strong>: ${escape(cell.text)}`))}`,
            `<h2>Perguntas</h2>${MCP.faq.map(entry => `<h3>${escape(entry.question)}</h3><p>${escape(entry.answer)}</p>`).join('')}`,
            `<p>${link(MCP.directory, 'Todos os conectores em mcp.myagents.click')}</p>`,
        ].join(''),
    }
}

function mcpPage(item) {
    const seo = mcpSeo(item)
    const { details } = item
    const siblings = mcpSiblings(item)
    return {
        seo,
        ld: [snippetLd(seo), mcpLd(item), breadcrumbLd([HOME_CRUMB, MCP_CRUMB, { name: item.title, path: seo.url }])],
        body: [
            `<p>${link(MCP.path, 'Conectores MCP')}</p>`,
            `<p>${escape(item.title)} · ${escape(item.line === 'Agents' ? 'Serviço' : item.line)}</p>`,
            `<h1>${escape(details.headline)}</h1>`,
            `<p>${escape(details.lede)}</p>`,
            `<p>Endereço MCP: <code>${escape(item.address)}</code> · ${escape(details.signIn.label)} · ${item.toolCount} ferramentas</p>`,
            details.asks.length ? `<h2>O que perguntar</h2>${list(details.asks.map(ask => escape(ask)))}` : '',
            `<h2>Ferramentas</h2>${list(details.tools.map(tool => `<code>${escape(tool.name)}</code> <strong>${escape(tool.title)}</strong>: ${escape(tool.text)}`))}`,
            `<h2>Os seus dados</h2>${list(details.data.map(cell => `<strong>${escape(cell.title)}</strong>: ${escape(cell.text)}`))}`,
            `<p>${link(item.homepage, 'Página do conector')} · ${link(`${item.homepage}/privacy`, 'Privacidade')} · ${link(`${item.homepage}/terms`, 'Termos')}</p>`,
            siblings.length ? `<h2>Conecte também</h2>${list(siblings.map(other => `${link(`${MCP.path}/${other.id}`, other.title)}: ${escape(other.description)}`))}` : '',
        ].join(''),
    }
}

function alternativePage(item) {
    const seo = alternativeSeo(item)
    const app = ALTERNATIVES.apps[item.app]
    const others = ALTERNATIVES.items.filter(entry => entry.slug !== item.slug && entry.app === item.app)
    const rows = item.compare.map(row => `<li><strong>${escape(row.name)}</strong>: ${escape(app.name)}, ${escape(row.ours)} ${escape(item.competitor)}, ${escape(row.theirs)}</li>`).join('')
    return {
        seo,
        ld: [snippetLd(seo), appLd(app), faqLd(item), breadcrumbLd([HOME_CRUMB, ALTERNATIVES_CRUMB, { name: `Alternativa ao ${item.competitor}`, path: seo.url }])],
        body: [
            `<p>${link(ALTERNATIVES.path, ALTERNATIVES.eyebrow)}</p>`,
            `<h1>${escape(item.title)}</h1>`,
            `<p>${escape(item.lead)}</p>`,
            `<h2>Para quem é</h2><p>${escape(item.forWhom)}</p>`,
            `<h2>O ${escape(app.name)}, em poucas linhas</h2><p>${escape(item.ourApp)}</p>`,
            `<p>${link(`${app.toolPath}#baixar`, `Baixar o ${app.name}`)} · ${link(app.repo, 'Ver o código no GitHub')}</p>`,
            `<p>${escape(app.requirements)}</p>`,
            `<h2>${escape(app.name)} e ${escape(item.competitor)}, lado a lado</h2><ul>${rows}</ul>`,
            `<h2>Onde o ${escape(item.competitor)} é melhor</h2><p>${escape(item.better)}</p>`,
            `<h2>Perguntas</h2>${item.faq.map(entry => `<h3>${escape(entry.question)}</h3><p>${escape(entry.answer)}</p>`).join('')}`,
            `<p>Fonte e data: ${escape(item.sources.note)} ${item.sources.links.map(source => link(source.href, source.label)).join(' · ')}</p>`,
            others.length ? `<h2>O ${escape(app.name)} também substitui</h2>${list(others.map(entry => link(`${ALTERNATIVES.path}/${entry.slug}`, `Alternativa ao ${entry.competitor}`)))}` : '',
            `<p>${link(ALTERNATIVES.path, 'Ver todas as alternativas para Mac')}</p>`,
        ].join(''),
    }
}

async function toolsPage() {
    const registry = await readFile(join(ROOT, 'public', 'tools.json'), 'utf-8')
        .then(JSON.parse)
        .catch(() => ({ tools: [] }))
    const tools = registry.tools ?? []
    const pt = value => (typeof value === 'string' ? value : value?.['pt-BR'] ?? '')
    return {
        seo: { title: TOOLS.subtitle, description: clip(`${TOOLS.title} ${TOOLS.description}`), url: '/tools' },
        ld: [
            {
                '@context': 'https://schema.org',
                '@type': 'ItemList',
                name: TOOLS.title,
                itemListElement: tools.map((tool, index) => ({ '@type': 'ListItem', position: index + 1, name: pt(tool.title), url: `${SITE_URL}/tools/${tool.id}` })),
            },
            breadcrumbLd([HOME_CRUMB, { name: TOOLS.subtitle, path: '/tools' }]),
        ],
        body: [
            `<p>${escape(TOOLS.subtitle)}</p>`,
            `<h1>${escape(TOOLS.title)}</h1>`,
            `<p>${escape(TOOLS.description)}</p>`,
            list(tools.map(tool => `${link(`/tools/${tool.id}`, pt(tool.title))}: ${escape(pt(tool.description))}`)),
            // The lines' free tools (data/line-tools.js), in the HTML a crawler reads before any script.
            `<h2>Nas linhas</h2>`,
            ...LINE_TOOLS.map(group => `<h3>${escape(group.line)}</h3>` + list(group.tools.map(tool => `${link(tool.url, tool.name)}: ${escape(tool.text)}`))),
        ].join(''),
    }
}

// The home keeps the head written in index.html (its title and description
// are the founder's): only the text and the series JSON-LD go in.
function homePage(shell) {
    const page = {
        ld: [seriesLd(), itemListLd('Livros e páginas de Ciro Cesar Maciel', [...BOOKS.filter(book => HOME_BOOKS.includes(book.slug)).map(book => ({ name: book.title, path: `/books/${book.slug}` })), { name: 'Ferramentas', path: '/tools' }, { name: 'CCM Stack', path: '/ccm-stack' }, { name: 'Conectores MCP', path: '/mcp' }])],
        body: [
            `<h1>${HERO.titleLines.map(escape).join(' ')}</h1>`,
            `<p>${escape(HERO.description)}</p>`,
            // Desligado em 21/10/2026 com a seção "O que eu vejo" da Home (pages/Home.jsx, SEÇÕES DESLIGADAS)
            // `<h2>${escape(SHIFT.title)}</h2><p>${escape(SHIFT.description)}</p>`,
            `<h2>Livros: ${escape(SERIES.name)}</h2>${list(BOOKS.map(book => `${link(`/books/${book.slug}`, book.title)}: ${escape(book.subtitle)}`))}`,
            `<h2>Infrastructure</h2><p>${link('https://myinfrastructure.click', 'myinfrastructure.click')}</p>`,
            `<h2>${escape(LINES.title)}</h2>${list(LINES.items.map(l => `${link(l.href, l.name)}: ${escape(l.sentence)}`))}`,
            `<h2>${escape(TOOLS.home.title)}</h2><p>${escape(TOOLS.home.description)} ${link('/tools', 'Ver as ferramentas')}</p>`,
            `<h2>${escape(MCP_HOME.home.title)}</h2><p>${escape(MCP_HOME.home.description)} ${link(MCP_HOME.home.cta.href, MCP_HOME.home.cta.label)}</p>`,
            `<h2>API e preços</h2><p>${link('/developers', 'A documentação da API e dos servidores MCP')}, sem cadastro. ${link('/pricing', 'O que é grátis e quanto custa o resto')}.</p>`,
        ].join(''),
    }
    const scripts = page.ld.map(data => `<script type="application/ld+json">${JSON.stringify(data)}</script>`).join('\n')
    return shell.replace('</head>', `${scripts}\n</head>`).replace('<div id="root"></div>', `<div id="root">${main(page.body)}</div>`)
}

const table = (head, rows) => `<table><tr>${head.map(cell => `<th>${escape(cell)}</th>`).join('')}</tr>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</table>`
const code = text => `<code>${escape(text)}</code>`

// /developers (pages/Developers.jsx).
function developersPage() {
    const { path, hero, quickstart, mcp, operations, authentication, reliability, errors, agents, closing } = DEVELOPERS
    const seo = { ...DEVELOPERS.seo, url: path }
    const open = part => `<h2 id="${part.id}">${escape(part.eyebrow)}: ${escape(part.title)}</h2>${part.text ? `<p>${escape(part.text)}</p>` : ''}`
    return {
        seo,
        ld: [
            { ...snippetLd(seo), '@type': 'TechArticle', headline: seo.title, inLanguage: 'en' },
            { '@context': 'https://schema.org', '@type': 'WebAPI', name: 'Ciro Cesar Maciel API', description: seo.description, documentation: `${SITE_URL}${path}`, url: 'https://api.ciromaciel.click', provider: { '@id': `${SITE_URL}/#person`, '@type': 'Person', name: AUTHOR }, isAccessibleForFree: true },
            breadcrumbLd([HOME_CRUMB, { name: 'Developers', path }]),
        ],
        body: [
            `<p>${escape(hero.eyebrow)}</p><h1>${escape(hero.title)}</h1><p>${escape(hero.description)}</p>`,
            `<p>${link(hero.cta.href, hero.cta.label)} · ${link(hero.contract.href, hero.contract.label)}</p>`,
            open(quickstart),
            ...quickstart.samples.map(sample => `<h3>${escape(sample.label)}</h3><pre>${escape(sample.code)}</pre>`),
            open(mcp),
            list(mcp.servers.map(server => `<strong>${escape(server.name)}</strong>, ${link(server.url, server.url)}: ${escape(server.what)}`)),
            `<pre>${escape(mcp.command)}</pre><p>${escape(mcp.note)}</p>`,
            open(operations),
            table(['Method', 'Path', 'What it does'], operations.items.map(op => [op.method, code(op.path), escape(op.summary)])),
            open(authentication),
            `<pre>${escape(authentication.code)}</pre>`,
            table(['Scope', 'What it allows'], authentication.scopes.map(([scope, what]) => [code(scope), escape(what)])),
            `<p>${link(authentication.link.href, authentication.link.label)}</p>`,
            open(reliability),
            ...reliability.items.map(item => `<h3>${escape(item.title)}</h3><p>${escape(item.text)}</p>`),
            open(errors),
            table(['Status', 'Code', 'What to do'], errors.items.map(item => [String(item.status), code(item.id), escape(item.action)])),
            open(agents),
            list(agents.links.map(item => `${link(item.href, item.label)}: ${escape(item.what)}`)),
            `<h2>${escape(closing.title)}</h2><p>${escape(closing.text)} ${link(closing.link.href, closing.link.label)}</p>`,
        ].join(''),
    }
}

// /pricing (pages/Pricing.jsx), with each price as a schema.org Offer.
function pricingPage() {
    const { path, hero, free, books, plans, lines, faq, closing } = PRICING
    const seo = { ...PRICING.seo, url: path }
    const offer = (price, url, availability = 'InStock') => ({ '@type': 'Offer', price: price.amount, priceCurrency: price.currency, url, availability: `https://schema.org/${availability}` })
    const products = [
        ...books.groups.flatMap(group => group.items).map(book => ({ '@type': 'Book', '@id': `${SITE_URL}${book.page}#book`, name: book.name, url: `${SITE_URL}${book.page}`, bookFormat: 'https://schema.org/EBook', author: { '@type': 'Person', name: AUTHOR, url: SITE_URL }, offers: offer(book.price, book.store) })),
        ...plans.items.map(plan => ({ '@type': 'SoftwareApplication', name: plan.name, applicationCategory: 'DeveloperApplication', url: `${SITE_URL}${plan.href}`, offers: offer(plan.price, `${SITE_URL}${plan.href}`, plan.availability) })),
    ]
    const open = part => `<h2 id="${part.id}">${escape(part.title)}</h2>${part.text ? `<p>${escape(part.text)}</p>` : ''}`
    return {
        seo,
        ld: [snippetLd(seo), { '@context': 'https://schema.org', '@type': 'ItemList', name: seo.title, numberOfItems: products.length, itemListElement: products.map((item, index) => ({ '@type': 'ListItem', position: index + 1, item })) }, faqLd({ faq: faq.questions }), breadcrumbLd([HOME_CRUMB, { name: hero.eyebrow, path }])],
        body: [
            `<p>${escape(hero.eyebrow)}</p><h1>${escape(hero.title)}</h1><p>${escape(hero.description)}</p>`,
            open(free),
            list(free.items.map(item => `<strong>${escape(item.name)}</strong>: ${escape(item.text)} ${link(item.href, item.label)}`)),
            open(books),
            ...books.groups.map(group => `<h3>${escape(group.title)}</h3>${table(['Livro', 'Preço', 'Comprar'], group.items.map(book => [link(book.page, book.name), escape(book.priceText), link(book.store, 'Amazon')]))}`),
            open(plans),
            list(plans.items.map(plan => `<strong>${escape(plan.name)}</strong>: ${escape(plan.priceText)}. ${escape(plan.text)} ${link(plan.href, plan.label)}`)),
            open(lines),
            list(lines.items.map(line => link(line.href, line.name))),
            open(faq),
            ...faq.questions.map(item => `<h3>${escape(item.question)}</h3><p>${escape(item.answer)}</p>`),
            `<p>${escape(closing.title)} ${escape(closing.text)} ${link(closing.link.href, closing.link.label)}</p>`,
        ].join(''),
    }
}

/** A free guide of a book (pages/Guide.jsx): what it is, the ten pages, and the form, which only the browser shows. */
function guidePage(guide) {
    const book = BOOKS.find(item => item.slug === guide.book)
    return {
        seo: guideSeo(guide),
        ld: [guideLd(guide), breadcrumbLd([HOME_CRUMB, BOOKS_CRUMB, { name: book.title, path: `/books/${book.slug}` }, { name: guide.title, path: guidePath(guide) }])],
        body: [
            `<p>${link(`/books/${book.slug}`, `Do livro ${book.title} · ${volumeLabel(book)}`)}</p>`,
            `<h1>${escape(guide.title)}</h1>`,
            `<p><strong>${escape(guide.promise)}</strong></p>`,
            `<p>${escape(guide.tension)}</p>`,
            `<p>Guia gratuito em PDF, dez páginas. ${escape(guide.forWhom)}</p>`,
            `<h2>O que tem dentro</h2>${list([guide.promise, ...guide.pages, 'O que o livro ensina a seguir, e as fontes de cada fato'].map(escape))}`,
            `<p>O guia foi feito a partir do livro ${link(`/books/${book.slug}`, book.title)}, de ${escape(AUTHOR)}.</p>`,
        ].join(''),
    }
}

// ─── Write ────────────────────────────────────────────────────────────────

const shell = await readFile(join(DIST, 'index.html'), 'utf8')
if (!shell.includes('<div id="root"></div>')) throw new Error('prerender: dist/index.html is not the clean shell; run the build first')

await write('/books', render(shell, booksPage()))
for (const book of BOOKS) {
    await write(`/books/${book.slug}`, render(shell, bookPage(book)))
    if (book.kit) await write(book.kit.path, render(shell, kitPage(book)))
    // Only live books are in BOOKS, so a kit of a book not yet on sale never
    // gets a page here (brand/arquitetura.md).
    for (const task of book.kit ? (KITS[book.slug]?.TASKS ?? []) : []) {
        await write(`/books/${book.slug}/kit/${task.id}`, render(shell, kitTaskPage(book, task)))
    }
}
// The kits open by their address before their book is on sale: the kit and
// its tasks, never a book page (data/kit-book.js).
for (const [slug, kit] of Object.entries(KITS)) {
    const book = !BOOKS.some(onSale => onSale.slug === slug) && kit.open && standInBook(slug, kit)
    if (!book) continue
    await write(book.kit.path, render(shell, kitPage(book)))
    for (const task of kit.TASKS) await write(`${book.kit.path}/${task.id}`, render(shell, kitTaskPage(book, task)))
}
for (const guide of GUIDES) if (BOOKS.some(book => book.slug === guide.book)) await write(guidePath(guide), render(shell, guidePage(guide)))
for (const collection of [PROMPTS, RULES, AGENTS]) {
    await write(collection.path, render(shell, snippetIndexPage(collection)))
    for (const item of collection.items) await write(`${collection.path}/${item.slug}`, render(shell, snippetPage(collection, item)))
}
await write(ALTERNATIVES.path, render(shell, alternativesIndexPage()))
for (const item of ALTERNATIVES.items) await write(`${ALTERNATIVES.path}/${item.slug}`, render(shell, alternativePage(item)))
await write(AWESOME.path, render(shell, awesomePage()))
for (const list of Object.values(AWESOME_LISTS)) await write(`${AWESOME.path}/${list.slug}`, render(shell, awesomeListPage(list)))
await write(DEVELOPERS.path, render(shell, developersPage()))
await write(PRICING.path, render(shell, pricingPage()))
await write(CCM_STACK.path, render(shell, ccmStackPage()))
await write(VSCODE.path, render(shell, vscodePage()))
for (const e of VSCODE.extensions) await write(e.path, render(shell, vscodeExtensionPage(e)))
await write(ASSISTANT_NAVIGATION.path, render(shell, assistantNavigationPage()))
await write(MCP.path, render(shell, mcpIndexPage()))
for (const item of MCP.items) await write(`${MCP.path}/${item.id}`, render(shell, mcpPage(item)))
await write('/tools', render(shell, await toolsPage()))
// Three pages the router draws with no head of their own until 31/10/2026: they carried the home's
// canonical and description. Each gets its own head and an h1 with what it is.
for (const page of [
    { url: '/branding', title: 'Marca', description: 'Logotipo, símbolo, cores e tipografia — os arquivos e as regras para exibir a marca Ciro Cesar Maciel do jeito certo.' },
    { url: '/design-system', title: 'Design system', description: 'O design system que este site usa: princípios, tokens, a API dos componentes e o prompt para agentes.' },
    { url: '/search', isNoindex: true, title: 'Busca', description: 'Procure em tudo o que o site tem: livros, kits, pedidos prontos, regras, agentes, ferramentas e conectores MCP.' },
    { url: '/legal/security', title: 'Segurança', description: 'Como este site é operado e o que fazer ao encontrar uma vulnerabilidade.' },
]) {
    const html = render(shell, { seo: page, body: `<h1>${escape(page.title)}</h1><p>${escape(page.description)}</p>` })
    // The results page repeats the others (pages/Search.jsx, useNoIndex): the static HTML says it too
    await write(page.url, page.isNoindex ? html.replace('</head>', '<meta name="robots" content="noindex" />\n</head>') : html)
}
// The home last: dist/index.html is the shell every other page was made from.
await write('/', homePage(shell))
