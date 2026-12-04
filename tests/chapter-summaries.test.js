import { expect, test } from 'bun:test'
import BOOKS from '../src/data/books.json'
import { CHAPTER_SUMMARIES } from '../src/data/chapter-summaries.js'

// The summaries are listed by position under the chapters, so one missing shifts every summary after it.
test('every book with summaries has one per chapter, none empty, no price', () => {
    for (const [slug, summaries] of Object.entries(CHAPTER_SUMMARIES)) {
        const book = BOOKS.find(entry => entry.slug === slug)
        expect(book, slug).toBeDefined()
        expect(summaries.length, slug).toBe(book.chapters.length)
        for (const summary of summaries) {
            expect(summary.trim().length).toBeGreaterThan(80)
            expect(summary).not.toMatch(/US\$|preço do (e-)?book|Amazon|KDP|ISBN/i)
        }
    }
})
