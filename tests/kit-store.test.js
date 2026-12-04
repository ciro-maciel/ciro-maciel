// The kit store tells every part of the page that reads a key when that key is
// written. Without it, the system typed once at the top of a build kit only
// reached the prompts below on the next load (found on 04/12/2026).
//
// What is proven: a write reaches every listener of the same key, in the same
// kit; another key or another kit hears nothing; an unsubscribed listener hears
// nothing; and the write is told even when storage is blocked (bun has no
// localStorage, which is the blocked case).

import { describe, expect, test } from 'bun:test'
import { makeStore } from '../src/lib/kit-store.js'

describe('kit store', () => {
    test('a write reaches every part reading the same key', () => {
        const a = makeStore('kit-test')
        const b = makeStore('kit-test')
        const heard = []
        const offA = a.subscribe('system', v => heard.push(['a', v]))
        const offB = b.subscribe('system', v => heard.push(['b', v]))
        a.set('system', { system: 'a agenda da barbearia' })
        expect(heard).toEqual([
            ['a', { system: 'a agenda da barbearia' }],
            ['b', { system: 'a agenda da barbearia' }],
        ])
        offA()
        offB()
    })

    test('another key or another kit hears nothing', () => {
        const heard = []
        const off1 = makeStore('kit-test').subscribe('fields', v => heard.push(v))
        const off2 = makeStore('kit-other').subscribe('system', v => heard.push(v))
        makeStore('kit-test').set('system', 1)
        expect(heard).toEqual([])
        off1()
        off2()
    })

    test('an unsubscribed part hears nothing', () => {
        const heard = []
        const store = makeStore('kit-test')
        const off = store.subscribe('ticks', v => heard.push(v))
        off()
        store.set('ticks', { c01: true })
        expect(heard).toEqual([])
    })

    test('reading without storage gives the fallback', () => {
        expect(makeStore('kit-test').get('nothing', 'x')).toBe('x')
    })
})
