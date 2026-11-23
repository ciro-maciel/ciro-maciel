// The title of every task page of every kit (/books/<slug>/kit/<task>), from the function the
// prerender and the page both call, with the set of shared names each of them passes.
//
// What is proven: no two task pages share a title (the SEO audit of 23/11/2026 found "A lista: o
// prompt pronto para copiar" on three pages of two books), a title that had to carry the chapter
// still fits 65 characters, and a build prompt whose name is its own keeps the title it had.

import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { kitTaskSeo, sharedTaskNames } from '../src/data/seo.js'
import ESC from '../src/data/kit-ia-no-escritorio.js'
import EMP from '../src/data/kit-ia-no-primeiro-trabalho.js'
import ATD from '../src/data/kit-ia-no-atendimento-e-nas-vendas.js'
import SAL from '../src/data/kit-ia-na-sala-de-aula.js'
import CTB from '../src/data/kit-ia-na-contabilidade.js'
import ADV from '../src/data/kit-ia-na-advocacia.js'
import NEG from '../src/data/kit-ia-no-pequeno-negocio.js'
import CCI from '../src/data/kit-construir-com-ia.js'
import FPA from '../src/data/kit-feito-para-agentes.js'
import OPB from '../src/data/kit-one-person-business.js'
import DPV from '../src/data/kit-do-primeiro-visitante-ao-cliente.js'
import DIA from '../src/data/kit-ia-no-dia-a-dia.js'
import IPD from '../src/data/kit-ia-por-dentro.js'

// The same map as scripts/prerender.js and pages/BookKit.jsx.
const KITS = { 'ia-no-dia-a-dia': DIA, 'ia-por-dentro': IPD, 'ia-no-escritorio': ESC, 'ia-no-primeiro-trabalho': EMP, 'ia-no-pequeno-negocio': NEG, 'ia-no-atendimento-e-nas-vendas': ATD, 'ia-na-sala-de-aula': SAL, 'ia-na-contabilidade': CTB, 'ia-na-advocacia': ADV, 'construir-com-ia': CCI, 'feito-para-agentes': FPA, 'one-person-business': OPB, 'do-primeiro-visitante-ao-cliente': DPV }
const SHARED = sharedTaskNames(KITS)
const pages = Object.entries(KITS).flatMap(([slug, kit]) => kit.TASKS.map(task => ({ path: `${slug}/${task.id}`, task, title: kitTaskSeo({ slug, title: slug }, task, SHARED).title })))

describe('the task pages of the kits', () => {
    test('never share a title', () => {
        const byTitle = Map.groupBy(pages, page => page.title)
        const repeated = [...byTitle].filter(([, list]) => list.length > 1).map(([title, list]) => `${title}: ${list.map(page => page.path).join(', ')}`)
        expect(repeated).toEqual([])
    })

    test('a title that carries the chapter fits 65 characters', () => {
        const carried = pages.filter(page => SHARED.has(page.task.name))
        expect(carried.length).toBeGreaterThan(0)
        expect(carried.filter(page => page.title.length > 65).map(page => page.title)).toEqual([])
        expect(pages.find(page => page.path === 'feito-para-agentes/c05-1').title).toBe('A lista, capítulo 5: o prompt pronto para copiar')
    })

    test('a build prompt with a name of its own keeps its title', () => {
        const own = pages.filter(page => !page.task.seo && !page.task.result && !SHARED.has(page.task.name))
        expect(own.length).toBeGreaterThan(0)
        for (const page of own) expect(page.title).toBe(`${page.task.name}: o prompt pronto para copiar`)
    })
})

describe('the pages that call it', () => {
    test('the prerender and the page both pass the shared names, from all the kits', () => {
        for (const file of ['scripts/prerender.js', 'src/pages/KitItem.jsx']) {
            const source = readFileSync(join(import.meta.dir, '..', file), 'utf8')
            const calls = source.match(/kitTaskSeo\([^)]*\)/g) ?? []
            expect(calls.length).toBeGreaterThan(0)
            for (const call of calls) expect(call).toBe('kitTaskSeo(book, task, SHARED_TASK_NAMES)')
            expect(source).toContain('const SHARED_TASK_NAMES = sharedTaskNames(KITS)')
        }
    })
})
