// /rules answers "exemplos de regras para colocar no CLAUDE.md" (item 122 of the engineering queue, 14/12/2026).
//
// What is proven: the title and the first sentence carry the words of the question, the page gives the ten rules in
// one block to paste, one line each with the link to its own page, and the prerendered HTML a crawler reads has
// the same title, sentence and block. The ten lines are read from each rule, so a rule added without its line fails.

import { describe, expect, test } from 'bun:test'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { RULES } from '../src/data/rules.js'

const QUESTION = 'Exemplos de regras para colocar no CLAUDE.md'
const HTML = join(import.meta.dir, '..', 'dist', 'rules', 'index.html')

describe('/rules', () => {
    test('the title is the question and the first sentence answers it', () => {
        expect(RULES.title).toBe(QUESTION)
        expect(RULES.description.startsWith(`Dez ${QUESTION.toLowerCase().replace('claude.md', 'CLAUDE.md')}`)).toBe(true)
        expect(RULES.description.length).toBeLessThanOrEqual(158)
    })

    test('the block has every rule in one line, with the link to its page', () => {
        // the description and the block label say "dez"
        expect(RULES.items).toHaveLength(10)
        const lines = RULES.bundle.split('\n').filter(line => line.startsWith('- '))
        expect(lines).toHaveLength(RULES.items.length)
        for (const [index, rule] of RULES.items.entries()) {
            expect(rule.line?.length).toBeGreaterThan(20)
            expect(lines[index]).toContain(rule.line)
            expect(lines[index].endsWith(`https://ciromaciel.click/rules/${rule.slug}`)).toBe(true)
        }
    })

    test('what CLAUDE.md is links to the official documentation', () => {
        expect(RULES.about.href).toBe('https://code.claude.com/docs/en/memory')
    })

    test.skipIf(!existsSync(HTML))('the prerendered page has the title, the answer and the block (after bun run build)', () => {
        const html = readFileSync(HTML, 'utf8')
        expect(html).toContain(`<title>${QUESTION}`)
        expect(html).toContain(`content="${RULES.description}"`)
        for (const rule of RULES.items) expect(html).toContain(`https://ciromaciel.click/rules/${rule.slug}`)
        expect(html).toContain('code.claude.com/docs/en/memory')
    })
})
