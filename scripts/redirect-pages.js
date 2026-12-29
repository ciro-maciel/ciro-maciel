/**
 * ADDRESSES THAT MOVED, SENT ON BY THE SERVER.
 *
 *   bun scripts/redirect-pages.js     (a step of `postbuild`)
 *
 * Writes dist/_redirects, which the Hoster reads for an address that has no
 * file. Until 29/12/2026 the Hoster had no server-side redirect, and each of
 * these was an HTML page with a zero-second `meta refresh`, answered with 200:
 * a browser followed it, an API client or an agent did not.
 *
 * None of these enters sitemap.xml: a sitemap lists pages, not jumps.
 *
 * A rule that lands on a page of the build stops it: the file would win, and
 * the redirect would never happen.
 */
import { existsSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')

// The 49 voice pages of Text to Speech, one per Microsoft voice. They left
// with those voices on 15/10/2026, when the tool moved to Fish Audio
// (tools, ba9214b6), and Google still shows them.
const TEXT_TO_SPEECH_VOICES = [
    'voz-ahmet-turco',
    'voz-alvaro-espanhol-da-espanha',
    'voz-antonio-portugues-do-brasil',
    'voz-aria-ingles-americano',
    'voz-christel-dinamarques',
    'voz-christopher-ingles-americano',
    'voz-colette-holandes',
    'voz-conrad-alemao',
    'voz-dalia-espanhol-do-mexico',
    'voz-denise-frances',
    'voz-diego-italiano',
    'voz-dmitry-russo',
    'voz-duarte-portugues-de-portugal',
    'voz-elsa-italiano',
    'voz-elvira-espanhol-da-espanha',
    'voz-emel-turco',
    'voz-finn-noruegues',
    'voz-francisca-portugues-do-brasil',
    'voz-guy-ingles-americano',
    'voz-hamed-arabe',
    'voz-henri-frances',
    'voz-injoon-coreano',
    'voz-jean-frances-do-canada',
    'voz-jenny-ingles-americano',
    'voz-jeppe-dinamarques',
    'voz-jorge-espanhol-do-mexico',
    'voz-katja-alemao',
    'voz-keita-japones',
    'voz-libby-ingles-britanico',
    'voz-maarten-holandes',
    'voz-madhur-hindi',
    'voz-marek-polones',
    'voz-mattias-sueco',
    'voz-nanami-japones',
    'voz-natasha-ingles-australiano',
    'voz-pernille-noruegues',
    'voz-raquel-portugues-de-portugal',
    'voz-ryan-ingles-britanico',
    'voz-sofie-sueco',
    'voz-sonia-ingles-britanico',
    'voz-sunhi-coreano',
    'voz-svetlana-russo',
    'voz-swara-hindi',
    'voz-sylvie-frances-do-canada',
    'voz-william-ingles-australiano',
    'voz-xiaoxiao-chines-mandarim',
    'voz-yunxi-chines-mandarim',
    'voz-zariyah-arabe',
    'voz-zofia-polones',
]

// The /solutions pages lived on this domain before moving to the
// Infrastructure; Google still shows them here.
const SOLUTIONS = [
    'alternativa-a-aws',
    'alternativa-ao-firebase',
    'alternativa-ao-stripe',
    'alternativa-ao-supabase',
    'app-por-assinatura',
    'backend-para-app-mobile',
    'backend-para-apps-com-ia',
    'backend-para-dev-solo',
    'backend-para-freelancer',
    'backend-para-iniciantes',
    'backend-para-marketplace',
    'backend-para-saas-b2b',
    'backend-para-software-house',
    'backend-para-startups',
    'backend-para-times-de-produto',
    'ferramentas-internas',
]

export const MOVED = [
    // Until 29/12/2026 these two were an empty shell that only React sent on: a crawler read a copy of the home
    { from: '/politica-de-privacidade', to: 'https://ciromaciel.click/legal/privacy' },
    { from: '/kit/escritorio', to: 'https://ciromaciel.click/books/ia-no-escritorio/kit' },
    ...TEXT_TO_SPEECH_VOICES.map(slug => ({ from: `/tools/text-to-speech/${slug}`, to: 'https://ciromaciel.click/tools/text-to-speech' })),
    ...SOLUTIONS.map(slug => ({ from: `/solutions/${slug}`, to: `https://myinfrastructure.click/solutions/${slug}` })),
]

// Not moved, but where an agent looks first (NLWeb asks for /ask on the site's own host). 307 keeps the POST.
const API = 'https://api.ciromaciel.click'
export const DOORS = [
    { from: '/ask', to: `${API}/ask`, status: 307 },
    { from: '/sandbox', to: `${API}/sandbox`, status: 307 },
    { from: '/sandbox/*', to: `${API}/sandbox/:splat`, status: 307 },
    { from: '/v1/*', to: `${API}/v1/:splat`, status: 307 },
    // Where an agent tries to register before it reads auth.md
    ...['/agent/identity', '/api/agents/register', '/api/v1/agents/register'].map(from => ({ from, to: `${API}/agent/identity`, status: 307 })),
    { from: '/docs', to: '/developers', status: 301 },
    { from: '/api', to: '/developers', status: 301 },
]

export const redirectsFile = () => [...MOVED.map(rule => ({ status: 301, ...rule })), ...DOORS].map(({ from, to, status }) => `${from} ${to} ${status}`).join('\n') + '\n'

export async function writeRedirects() {
    for (const { from } of [...MOVED, ...DOORS]) {
        if (existsSync(join(DIST, from.replace('/*', ''), 'index.html'))) throw new Error(`redirect-pages: ${from} is a page of the site, not an address that moved`)
    }
    await writeFile(join(DIST, '_redirects'), redirectsFile())
    console.log(`[redirect-pages] ${MOVED.length} addresses that moved, ${DOORS.length} doors to the API`)
}

if (import.meta.main) await writeRedirects()
