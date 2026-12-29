/**
 * EVERY PRICE OF THE SITE, IN ONE PLACE: /pricing, /pricing.md, llms.txt and /books.json read from here.
 *
 * Plain data, no React: the build scripts import it. The e-book price follows the level (the books' PUBLICAR.md
 * §4.1) and is the one registered on Amazon Brazil; the store may run a promotion, so the page says that the
 * price of the day is Amazon's. Until 29/12/2026 the prices were in llms.txt only (decision of 03/12/2026); the
 * agents that visited the site could not find them on a page, so they have one now. The book pages still show none.
 */
import BOOKS from './books.json'
import { BOOK_EXTRAS } from './book-extras.js'
import { CCM_STACK } from './ccm-stack.js'

const BY_LEVEL = { 1: '14.90', 2: '24.90', 3: '29.90', 4: '31.99' }
// A guide outside the series (learning/claude-de-ponta-a-ponta/KDP.md)
const SOLO = '29.90'

/** The e-book price of a book on sale, as schema.org writes it, or null. */
export function bookPrice(book) {
    if (!BOOK_EXTRAS[book.slug]?.amazon) return null
    return { amount: book.level ? BY_LEVEL[book.level] : SOLO, currency: 'BRL' }
}

export const reais = price => `R$ ${price.amount.replace('.', ',')}`

export const VSCODE_PRO = { amount: '3.00', currency: 'USD', text: 'US$ 3 por mês', extensions: ['Stack Trace Triage', 'SQLite Editor'] }

const pro = CCM_STACK.plans.pro
export const CCM_STACK_PRO = {
    amount: `${pro.priceDisplay.whole}.${pro.priceDisplay.fraction}`,
    currency: 'BRL',
    text: `${pro.priceDisplay.currency} ${pro.priceDisplay.whole},${pro.priceDisplay.fraction}, ${pro.period}`,
    href: pro.cta.href,
}

export const PRICED_BOOKS = BOOKS.map(book => ({ ...book, price: bookPrice(book), store: BOOK_EXTRAS[book.slug]?.amazon ?? null })).filter(book => book.price)
