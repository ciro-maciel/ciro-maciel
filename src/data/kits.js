/**
 * Every task kit, by book: the one map the pages and the build scripts read.
 *
 * Until 22/12/2026 pages/BookKit.jsx, scripts/prerender.js, scripts/generate-sitemap.js
 * and scripts/generate-llms.js each kept their own copy, and vol. 16 was missing from two:
 * crawlers and agents read the prompts of IA no escritório on its kit (and on those of vols.
 * 14 and 15, which hold documents), and its task pages were in no sitemap. A new kit is registered here and nowhere else.
 *
 * The imports carry their extension because generate-sitemap.js runs in Node.
 */
import DIA from './kit-ia-no-dia-a-dia.js'
import IPD from './kit-ia-por-dentro.js'
import ESC from './kit-ia-no-escritorio.js'
import EMP from './kit-ia-no-primeiro-trabalho.js'
import NEG from './kit-ia-no-pequeno-negocio.js'
import ATD from './kit-ia-no-atendimento-e-nas-vendas.js'
import SAL from './kit-ia-na-sala-de-aula.js'
import CTB from './kit-ia-na-contabilidade.js'
import ADV from './kit-ia-na-advocacia.js'
import CCI from './kit-construir-com-ia.js'
import FPA from './kit-feito-para-agentes.js'
import OPB from './kit-one-person-business.js'
import DPV from './kit-do-primeiro-visitante-ao-cliente.js'
import VIB from './kit-vibe-coding.js'
import CPP from './kit-claude-de-ponta-a-ponta.js'
import FDE from './kit-forward-deployed-engineer.json' with { type: 'json' }
import FDM from './kit-forward-deployed-marketer.json' with { type: 'json' }

export const KITS = {
    'ia-no-dia-a-dia': DIA,
    'ia-por-dentro': IPD,
    'ia-no-escritorio': ESC,
    'ia-no-primeiro-trabalho': EMP,
    'ia-no-pequeno-negocio': NEG,
    'ia-no-atendimento-e-nas-vendas': ATD,
    'ia-na-sala-de-aula': SAL,
    'ia-na-contabilidade': CTB,
    'ia-na-advocacia': ADV,
    'construir-com-ia': CCI,
    'feito-para-agentes': FPA,
    'one-person-business': OPB,
    'do-primeiro-visitante-ao-cliente': DPV,
    'vibe-coding': VIB,
    'claude-de-ponta-a-ponta': CPP,
}

// The level-4 books: documents instead of prompts (pages/ProfessionKit.jsx).
export const PROFESSION_KITS = { 'forward-deployed-engineer': FDE, 'forward-deployed-marketer': FDM }
