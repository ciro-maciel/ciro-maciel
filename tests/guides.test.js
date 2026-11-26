// The free guides of the books (src/data/guides.js), each at /books/<book>/guides/<guide>.
//
// What is proven: every guide has its PDF and cover in public/guides, the PDF has the ten pages the page
// promises, each guide has a form of its own and a title that fits the search result, and the book is one
// the site sells (the sitemap and the prerender skip any other). Item 64 of the engineering queue
// (26/11/2026): vol. 10 has a guide whose search title starts with "Vibe coding", the search with
// the most volume of all fifteen books (33,100 a month in Brazil, DataForSEO, 23/11/2026).

import { describe, expect, test } from 'bun:test'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { GUIDES, guidePath, guidesOfBook } from '../src/data/guides.js'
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
})
