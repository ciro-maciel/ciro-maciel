// The free guides of the books (src/data/guides.js), each at /books/<book>/guides/<guide>.
//
// What is proven: every guide has its PDF and cover in public/guides, the PDF has the ten pages the page
// promises, each guide has a form of its own and a title that fits the search result, and the book is one
// the site sells (the sitemap and the prerender skip any other). Item 64 of the engineering queue
// (26/11/2026): vol. 10 has a guide whose search title starts with "Vibe coding", the search with
// the most volume of all fifteen books (33,100 a month in Brazil, DataForSEO, 23/11/2026). Item 89 (01/12/2026): vol. 12
// has a guide for "agentes de ia" (8,100 a month, DataForSEO, 30/11/2026) whose first sentence says what an agent does
// in a one-person business and what none does alone, and the home links it (HOME_GUIDE, pages/Home.jsx). Item 38d
// (02/12/2026): vol. 5 has a guide for "como calcular preço de venda" (720 a month, DataForSEO, 23/11/2026) whose first
// sentence gives the sum (divide by what is left after the margin and the fee), not the markup the book's test caught.
// Item 38d (03/12/2026): vol. 11 has a guide for "llms.txt" (590 a month, DataForSEO, 23/11/2026) whose first sentence
// says what the file is, and whose next says it does not make the product found, the promise the book forbids.

import { describe, expect, test } from 'bun:test'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { GUIDES, HOME_GUIDE, guidePath, guidesOfBook } from '../src/data/guides.js'
import { BOOKS } from '../src/data/catalog.js'

const PUBLIC = join(import.meta.dir, '..', 'public', 'guides')
const pageCount = file => (readFileSync(file, 'latin1').match(/\/Type\s*\/Page(?![s\w])/g) ?? []).length

describe('the free guides', () => {
    test.each(GUIDES.map(guide => [guide.slug, guide]))('%s has its PDF of ten pages and its cover', (slug, guide) => {
        expect(existsSync(join(PUBLIC, `${slug}.jpg`))).toBe(true)
        expect(pageCount(join(PUBLIC, `${slug}.pdf`))).toBe(10)
        // One title for each of pages 2 to 9 (the page lists them; the PDF is read by eye when it changes).
        expect(guide.pages).toHaveLength(8)
    })

    test('each guide has its own form and its own address', () => {
        expect(new Set(GUIDES.map(guide => guide.form)).size).toBe(GUIDES.length)
        expect(new Set(GUIDES.map(guidePath)).size).toBe(GUIDES.length)
        for (const guide of GUIDES) expect(guide.form).toMatch(/^f_[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{4}$/)
    })

    test('each search title fits 65 characters and each description 160', () => {
        for (const guide of GUIDES) {
            expect(guide.seo.title.length).toBeLessThanOrEqual(65)
            expect(guide.seo.description.length).toBeLessThanOrEqual(160)
        }
    })

    test('each guide is of a book the site sells', () => {
        for (const guide of GUIDES) expect(BOOKS.some(book => book.slug === guide.book)).toBe(true)
    })

    test('vol. 10 has a guide whose search title starts with "Vibe coding"', () => {
        const guides = guidesOfBook('construir-com-ia')
        expect(guides.some(guide => guide.seo.title.startsWith('Vibe coding'))).toBe(true)
    })

    test('vol. 12 has a guide for "agentes de ia" that answers in its first sentence, and the home links it', () => {
        const guide = guidesOfBook('one-person-business').find(item => item.seo.title.startsWith('Agentes de IA'))
        expect(guide).toBeDefined()
        // The promise is the first sentence the page and the cover show: what the agent does, and what none does alone.
        const first = guide.promise.split(/(?<=\.)\s/)[0]
        expect(first).toContain('faz sozinho o que volta atrás')
        expect(first).toContain('nenhum faz sozinho')
        expect(HOME_GUIDE).toBe(guide)
    })

    test('vol. 5 has a guide for "como calcular preço de venda" whose first sentence divides, not multiplies', () => {
        const guide = guidesOfBook('ia-no-pequeno-negocio').find(item => item.seo.title.startsWith('Como calcular o preço de venda'))
        expect(guide).toBeDefined()
        const [first, second] = guide.promise.split(/(?<=\.)\s/)
        expect(first).toContain('o seu tempo')
        expect(first).toContain('divida pelo que sobra')
        expect(first).toContain('depois da margem e da taxa')
        // Multiplying the cost is the markup the test caught, named as the other sum, never as the way.
        expect(first).not.toMatch(/multipli/i)
        expect(second).toContain('markup')
        // The fee divides the price and is never added to the cost (chapter 3): in the sentence and in the search
        // snippet, the fee only shows after "divida", never among what is summed.
        for (const text of [first, guide.seo.description]) {
            expect(text).toContain('divida pelo que sobra')
            expect(text.split('divida')[0]).not.toContain('taxa')
        }
    })

    test('vol. 11 has a guide for "llms.txt" that says what it is and never that it makes the product found', () => {
        const guide = guidesOfBook('feito-para-agentes').find(item => item.seo.title.startsWith('llms.txt'))
        expect(guide).toBeDefined()
        const [first, second] = guide.promise.split(/(?<=\.)\s/)
        expect(first).toStartWith('O llms.txt é a página do seu produto escrita para o agente')
        expect(first).toContain('/llms.txt')
        expect(second).toContain('não faz o produto ser achado')
        // The book's rule 38 (feito-para-agentes/book.yml): a sentence that has llms.txt doing, helping or improving
        // being found, ranked or cited, without a "não" in it. No robot is obliged to read the file (chapter 3).
        // Wider than the book's rule: "fazer", "encontrado", "recomendado", and the file named once in a title before a
        // colon and the promise after it ("llms.txt: como fazer o seu produto ser achado").
        const promisesFound = /^(?!.*(?<![\wÀ-ÿ])(não|nem|nenhum[ao]?|nunca)(?![\wÀ-ÿ])).*\bllms\.txt\b.*\b(faz|fazer|ajuda|garante|melhora|aparece)\b.*(\bach(ar|ad)|\bencontr(ar|ad)|\branking|\bposiç|\baparec|\bcitad|\brecomendad|\bbusca)/i
        for (const text of [guide.title, guide.promise, guide.tension, guide.seo.title, guide.seo.description, ...guide.pages]) {
            for (const sentence of text.split(/(?<=[.;])\s/)) expect(sentence).not.toMatch(promisesFound)
        }
    })

    test('vol. 16 has a guide with the ten checks in order, none asking for code or a terminal', () => {
        const guide = guidesOfBook('vibe-coding').find(item => item.slug === 'as-dez-conferencias-antes-de-por-o-sistema-no-ar')
        expect(guide).toBeDefined()
        // Every check from 1 to 10 is named once, in order, across pages 2 to 9 (1-2 and 3-4 share a page).
        const named = guide.pages.flatMap(page => [...page.matchAll(/Conferências? (\d+)(?: e (\d+))?/g)].flatMap(m => [m[1], m[2]].filter(Boolean)))
        expect(named.map(Number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
        // The promise the request made: nobody has to read code or open a terminal, and the guide says so.
        expect(guide.promise).toContain('Nenhuma pede ler código, nenhuma pede terminal')
    })
})
