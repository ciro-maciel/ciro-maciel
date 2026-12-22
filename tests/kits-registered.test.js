// Every book with a kit is in the one map of kits (src/data/kits.js), and the build scripts read that map.
//
// What is proven: a kit left out of the map fails here instead of going live with another book's prompts, as vols.
// 14, 15 and 16 did until 22/12/2026; and every book on the Amazon has the address where its reader writes a review.

import { expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import BOOKS from '../src/data/books.json'
import { BOOK_EXTRAS, reviewUrl, volumeLabel } from '../src/data/book-extras.js'
import { KITS, PROFESSION_KITS } from '../src/data/kits.js'

test('every book with a kit is in the map, and the kit is its own', () => {
    for (const book of BOOKS) {
        if (!(book.kit ?? BOOK_EXTRAS[book.slug]?.kit)) continue
        const kit = KITS[book.slug] ?? PROFESSION_KITS[book.slug]
        expect(kit, book.slug).toBeDefined()
        expect(kit.slug ?? kit.KIT?.slug ?? book.slug).toBe(book.slug)
    }
})

test('no page or script keeps a map of its own', () => {
    for (const file of ['src/pages/BookKit.jsx', 'src/pages/ProfessionKit.jsx', 'scripts/prerender.js', 'scripts/generate-sitemap.js', 'scripts/generate-llms.js']) {
        const source = readFileSync(join(import.meta.dir, '..', file), 'utf8')
        expect(source, file).not.toMatch(/const (PROFESSION_)?KITS = \{/)
        expect(source, file).toContain('data/kits')
    }
})

test('a book outside the series says so, and the others keep their volume', () => {
    expect(volumeLabel(BOOKS.find(book => book.slug === 'claude-de-ponta-a-ponta'))).toBe('Guia independente')
    expect(volumeLabel(BOOKS.find(book => book.slug === 'vibe-coding'))).toBe('Volume 16')
})

test('every book on the Amazon has its review address', () => {
    for (const book of BOOKS) expect(reviewUrl(book), book.slug).toMatch(/^https:\/\/www\.amazon\.com\.br\/review\/create-review\?asin=B0[A-Z0-9]{8}$/)
})
