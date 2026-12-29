/**
 * The HTML of a drawn page → Markdown, for the pages whose text nobody wrote apart: the tools (each is its own
 * app, scripts/prerender-tools.js) and the ones React alone draws (/branding, /legal/security).
 *
 * agent-files.js converts the plain HTML of the prerender; this one walks a real screen, where a paragraph may
 * be a <div> and the controls sit between the words. The controls leave: a button or a field says nothing to
 * who only reads.
 */
const DROPPED = new Set(['script', 'style', 'svg', 'button', 'input', 'select', 'textarea', 'label', 'noscript', 'canvas', 'nav', 'iframe', 'template'])
const VOID = new Set(['input', 'br', 'img', 'hr', 'meta', 'link', 'source', 'wbr', 'col', 'area', 'track', 'embed'])
const BLOCK = new Set(['p', 'div', 'section', 'article', 'header', 'footer', 'main', 'figure', 'figcaption', 'blockquote', 'dl', 'dt', 'dd', 'details', 'summary', 'ul', 'ol', 'table', 'thead', 'tbody', 'aside'])
const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

export const decode = text => text.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (all, hex, dec, name) => (hex ? String.fromCodePoint(parseInt(hex, 16)) : dec ? String.fromCodePoint(Number(dec)) : (NAMED[name] ?? all)))
const attribute = (tag, name) => decode(tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1] ?? '')

export function screenToMarkdown(html, origin) {
    const tokens = html.replace(/<!--[\s\S]*?-->/g, '').match(/<\/?[a-z][^>]*>|[^<]+/gi) ?? []
    let out = ''
    let dropped = null // { name, depth } while inside a control
    let isCode = false
    const links = []
    const lists = []
    const block = () => {
        out = out.replace(/[ \t]+$/, '')
        if (out && !out.endsWith('\n\n')) out += out.endsWith('\n') ? '\n' : '\n\n'
    }

    for (const token of tokens) {
        const tag = token.match(/^<(\/?)([a-z][\w-]*)/i)
        const name = tag?.[2].toLowerCase()
        const isClose = tag?.[1] === '/'
        if (dropped) {
            if (name === dropped.name && !VOID.has(name)) dropped.depth += isClose ? -1 : 1
            if (dropped.depth === 0) dropped = null
            continue
        }
        if (!tag) {
            const text = decode(token)
            if (isCode) out += text
            else {
                const flat = text.replace(/\s+/g, ' ')
                out += /\s$/.test(out) || !out ? flat.trimStart() : flat
            }
            continue
        }
        if (isCode && name !== 'pre') {
            if (name === 'br') out += '\n'
            continue
        }
        // A closed question of an accordion is a button and a hidden panel, and both are the page's text
        if (name === 'button' && (isClose || /Accordion-control/.test(token))) {
            block()
            if (!isClose) out += '### '
            continue
        }
        // aria-live is a result of this visit (a password, a clock), not what the page says
        const isHidden = /\saria-hidden="true"/.test(token) && !/Accordion-panel|role="region"/.test(token)
        if (!isClose && (DROPPED.has(name) || isHidden || /\saria-live="/.test(token))) {
            if (!VOID.has(name) && !token.endsWith('/>')) dropped = { name, depth: 1 }
            continue
        }
        if (/^h[1-6]$/.test(name)) {
            block()
            if (!isClose) out += `${'#'.repeat(Number(name[1]))} `
        } else if (name === 'pre') {
            if (!isClose) block()
            out = isClose ? `${out.replace(/\n+$/, '')}\n\`\`\`\n\n` : `${out}\`\`\`\n`
            isCode = !isClose
        } else if (name === 'li') {
            if (isClose) continue
            out = `${out.replace(/\s+$/, '')}\n${'  '.repeat(Math.max(0, lists.length - 1))}${lists.at(-1)?.isOrdered ? `${++lists.at(-1).count}.` : '-'} `
        } else if (name === 'tr') {
            if (isClose) out = `${out.trimEnd()}\n`
            else out = `${out.replace(/\n+$/, '\n')}| `
        } else if (name === 'td' || name === 'th') {
            if (isClose) out = `${out.trimEnd()} | `
        } else if (name === 'br') out += '\n'
        else if (name === 'a') {
            if (!isClose) {
                links.push({ href: attribute(token, 'href'), at: out.length })
                continue
            }
            const link = links.pop()
            if (!link) continue
            const text = out.slice(link.at).replace(/^#+ /gm, '').replace(/\s+/g, ' ').trim()
            out = out.slice(0, link.at)
            if (!text) continue
            if (out && !/\s$/.test(out)) out += ' '
            out += /^(https?:|\/)/.test(link.href) ? `[${text}](${link.href.startsWith('/') ? origin + link.href : link.href}) ` : `${text} `
        } else if (BLOCK.has(name)) {
            if (name === 'ul' || name === 'ol') isClose ? lists.pop() : lists.push({ isOrdered: name === 'ol', count: 0 })
            // Inside a list item or a link, the blocks are only layout: the words go on
            if (links.length || (lists.length && name !== 'ul' && name !== 'ol')) {
                if (out && !/\s$/.test(out)) out += ' '
            } else block()
        } else if (name === 'span' && isClose && /[^\s]$/.test(out) && !links.length) out += ' '
    }
    return withTableRules(out)
        .replace(/ +([.,;:!?])(?=\s|$)/g, '$1')
        .replace(/(https?:\/\/) (?=\S)/g, '$1')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .replace(/^#+ *$/gm, '')
        .trim()
}

// Markdown needs a rule under the first row of a table
function withTableRules(text) {
    const lines = text.split('\n')
    return lines
        .flatMap((line, index) => {
            const isRow = value => /^\| .* \|$/.test(value?.trimEnd() ?? '')
            const isFirst = isRow(line) && !isRow(lines[index - 1])
            return isFirst ? [line, `|${'---|'.repeat(line.trimEnd().split(' | ').length)}`] : [line]
        })
        .join('\n')
}
