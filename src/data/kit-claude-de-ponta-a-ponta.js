/**
 * The online kit of "Claude de ponta a ponta", an independent guide outside the
 * series, as data. The page is pages/BookKit.jsx, at
 * /books/claude-de-ponta-a-ponta/kit.
 *
 * Written on 06/12/2026 from the book, published on the site on 22/12/2026
 * (learning/PUBLICAR.md §8). The source is learning/claude-de-ponta-a-ponta/kit/;
 * this file and kit-claude-de-ponta-a-ponta.gerado.js are copied to
 * ciro-maciel/src/data/.
 *
 * TRAIL, TASKS, the appendix templates, the file templates and the sources are
 * generated from the chapters by kit/gerar-kit.ts, never retyped. What is
 * written here by hand: the three rules, the dated tables of models and plans
 * (the same facts as the appendix "Modelos e planos", read on READ_ON), the
 * author's services and free tools, and the next books.
 */
import { TRAIL, TASKS, APPENDIX, FILES, SOURCES } from './kit-claude-de-ponta-a-ponta.gerado.js'

export { TRAIL, TASKS }

const READ_ON = '5 de dezembro de 2026'
// The models change faster than the book: read again when Anthropic launches one.
const MODELS_READ_ON = '22 de dezembro de 2026'

export const KIT = {
    slug: 'claude-de-ponta-a-ponta',
    checkedOn: `Os pedidos são os do livro, palavra por palavra, gerados dos capítulos, e cada um diz o que deu no teste de ${READ_ON}. Os planos foram lidos na página da Anthropic nesse mesmo dia, e os modelos com os preços da API, em ${MODELS_READ_ON}. Quando uma página mudar, muda aqui, com a data da leitura.`,
    lead: 'Os vinte capítulos como uma trilha, com o exercício e o "pronto quando" de cada um para marcar; os pedidos que o livro testou, prontos para copiar, com o resultado do teste; os 65 pedidos do apêndice com o gabarito; os arquivos para copiar, do CLAUDE.md ao conferidor; os modelos e os planos com a data; e as 48 fontes do livro.',
    promises: ['Os pedidos do livro, com o resultado do teste', 'O gabarito de cada pedido do apêndice', 'O que você marca fica no seu navegador'],
}

export const RULES = [
    {
        lead: 'A resposta certa vem antes do pedido.',
        text: 'Escreva o que conta como certo antes de mandar, e confira a resposta contra isso, não contra a sua impressão. É assim que o livro testou cada pedido (capítulos 3 e 17).',
    },
    {
        lead: 'Só a coluna que a pergunta precisa.',
        text: 'Nome, CPF, telefone e dado de saúde ficam no seu computador; recorte antes de mandar. E nenhuma chave de API entra numa conversa (capítulos 15 e 18).',
    },
    {
        lead: 'Conta exata se faz com ferramenta.',
        text: 'Para somar, contar e calcular, peça ao Claude a fórmula, o script ou que ele rode o código. O número escrito de cabeça pode vir errado no mesmo formato do certo (capítulo 19).',
    },
]

const L = (label, href) => ({ label, href })

// Newer than the appendix "Modelos e planos em dezembro de 2026": Opus 5.6 and
// Sonnet 5.6 came after the book, read on MODELS_READ_ON in the models overview.
const MODELS = [
    { title: 'Fable 5.2 (claude-fable-5-2)', text: 'Para o raciocínio mais exigente e as tarefas longas. Na API, US$ 8 por milhão de tokens de entrada e US$ 40 de saída.' },
    { title: 'Opus 5.6 (claude-opus-5-6)', text: 'Onde começar, na dúvida. Na API, US$ 4 e US$ 20.' },
    { title: 'Sonnet 5.6 (claude-sonnet-5-6)', text: 'Para tarefas mais simples, com mais eficiência. Na API, US$ 2 e US$ 10.' },
    { title: 'Haiku 5.5 (claude-haiku-5-5)', text: 'O mais rápido, para volume. Na API, US$ 0,10 e US$ 0,50, em pedidos de até 100 mil tokens.' },
    { title: 'O que os quatro têm em comum', text: 'Leem até um milhão de tokens por pedido, escrevem até 128 mil por resposta. O Opus 5.6 e o Sonnet 5.6 conhecem o mundo até outubro de 2026; o Fable 5.2 e o Haiku 5.5, até junho de 2026. Na API, o envio em lote sai pela metade do preço.' },
    { title: 'O esforço', text: 'Baixo e Médio para a rotina, e o Médio é o recomendado; Alto para trabalho que pede cuidado; Extra para tarefas longas de programação e de agente; Máx para o raciocínio mais fundo, aceitando a espera e o gasto.' },
].map(item => ({ ...item, links: [L('Os modelos', 'https://platform.claude.com/docs/en/about-claude/models/overview'), L('Preços da API', 'https://platform.claude.com/docs/en/about-claude/pricing')] }))

const PLANS = [
    { title: 'Free, R$ 0', text: 'Sonnet e Haiku, pesquisa, arquivos, memória, conectores, artefatos, Skills e até cinco Projetos.' },
    { title: 'Pro, R$ 110 por mês, ou R$ 92 por mês no anual', text: 'Soma o Opus, o Claude Code, o Cowork e as tarefas agendadas, a Pesquisa, o Claude no Chrome e Projetos sem limite. O Fable é pago à parte.' },
    { title: 'Max, R$ 550 por mês', text: 'Cinco vezes o uso do Pro; o Fable até metade do limite da semana; US$ 100 por mês de crédito na API.' },
    { title: 'Ultra, R$ 1.100 por mês', text: 'Dez vezes o uso semanal do Pro; sem o limite de cinco horas para contas verificadas; US$ 200 por mês de crédito na API.' },
    { title: 'O limite, em dois relógios', text: 'A sessão de cinco horas e a semana. Os dois aparecem em Configurações, Uso. Todo plano tem limite.' },
].map(item => ({ ...item, links: [L('Planos', 'https://claude.com/pricing')] }))

// The author's services and free tools a chapter of this book can use. Facts
// from each line's llms.txt (myagents.click, myinfrastructure.click), read on
// 06/12/2026; no price besides "começa grátis".
const SERVICES = [
    {
        title: 'Conectores prontos para o Claude (capítulo 7): Connectors',
        text: 'Servidores MCP com login, para ligar o Claude ao Google Drive, ao Search Console, ao Google Analytics, ao YouTube, à agenda e às lojas de aplicativos. Começa grátis, sem cartão e sem prazo para acabar.',
        links: [L('O diretório', 'https://mcp.myagents.click')],
    },
    {
        title: 'Uma memória que dura entre conversas (capítulos 4 e 14): Brain',
        text: 'Um espaço por assunto, com um endereço MCP próprio, para o Claude e o Claude Code lembrarem decisões de uma sessão para outra. Começa grátis, com um espaço.',
        links: [L('Brain', 'https://myagents.click/products/brain')],
    },
    {
        title: 'Pôr no ar o que o Claude Code fez (capítulo 11): Hoster',
        text: 'Publica a pasta do projeto num endereço com cadeado, guarda cada versão e volta para a anterior em segundos. Começa grátis, com um site publicado.',
        links: [L('Hoster', 'https://myinfrastructure.click/products/hoster')],
    },
    {
        title: 'Saber o custo antes de chamar a API (capítulo 15): contador de tokens',
        text: 'Uma ferramenta grátis, sem conta, para estimar o tamanho de um pedido antes de mandar.',
        links: [L('Contador de tokens', 'https://myagents.click/tools/token-counter')],
    },
    {
        title: 'Testar um conector antes de ligar (capítulo 7): teste de servidor MCP',
        text: 'Uma ferramenta grátis, sem conta, que abre um servidor MCP e lista o que ele oferece.',
        links: [L('Testar um servidor', 'https://myagents.click/tools/mcp-server-test')],
    },
]

// Chapter 20 takes one request to each trade; these are the books of the
// series that go deep in each one.
const NEXT = [
    ['ia-no-escritorio', 'IA no escritório', 'Para secretárias, assistentes e auxiliares administrativos.'],
    ['ia-no-primeiro-trabalho', 'IA no primeiro trabalho', 'Da vaga ao primeiro holerite, para quem está começando.'],
    ['ia-no-pequeno-negocio', 'IA no pequeno negócio', 'Para o MEI e o pequeno empresário.'],
    ['ia-no-atendimento-e-nas-vendas', 'IA no atendimento e nas vendas', 'Para quem atende e vende.'],
    ['ia-na-sala-de-aula', 'IA na sala de aula', 'Para professores, sem expor o aluno.'],
    ['ia-na-contabilidade', 'IA na contabilidade', 'Do extrato à DCTFWeb, sem expor o cliente.'],
    ['ia-na-advocacia', 'IA na advocacia', 'Petição, jurisprudência e prazo, sem julgado falso.'],
    ['vibe-coding', 'Vibe Coding', 'Para levar um sistema feito conversando do primeiro pedido ao ar.'],
    ['construir-com-ia', 'Construir com IA', 'Login, dados e cobrança para quem cria sem saber programar.'],
].map(([slug, title, text]) => ({ title, text, links: [L('O livro', `/books/${slug}`)] }))

export const TEMPLATES = [...FILES, ...APPENDIX]

export { SOURCES }

export const UPDATES = [
    {
        date: '22/12/2026',
        text: 'A Anthropic lançou o Opus 5.6 e o Sonnet 5.6 depois do livro, pelo mesmo preço dos anteriores. A tabela dos modelos já traz os dois.',
    },
    {
        date: '06/12/2026',
        text: `O kit acompanha o livro: a trilha dos vinte capítulos, os ${TASKS.length} pedidos dos capítulos com o resultado do teste, os 65 pedidos do apêndice com o gabarito, os ${FILES.length} arquivos para copiar, os modelos e os planos lidos em ${READ_ON} e as ${SOURCES.length} fontes.`,
    },
]

const criteria = items => items.map(item => ({ criterion: item.title, value: item.text, ...(item.links?.length ? { links: item.links } : {}) }))

export default {
    slug: 'claude-de-ponta-a-ponta',
    // The localStorage prefix of this kit: changing it later would lose what
    // readers marked.
    storage: 'kit-cpp',
    noun: 'pedido',
    thing: 'trabalho',
    trailTitle: 'Um capítulo por vez, do primeiro chat ao agente no ar',
    readyNote: 'Marque depois de fazer o exercício do capítulo no seu Claude.',
    rulesTitle: 'Três regras antes de qualquer pedido',
    sourcesSubtitle: 'As fontes do livro',
    resultLabel: 'No teste do livro',
    notebook: false,
    // What the page shows while the book is not in the catalogue (data/kit-book.js).
    preview: { title: 'Claude de ponta a ponta', subtitle: 'Como usar o Claude IA do primeiro chat ao agente no ar: Projetos, Cowork, Skills, MCP, Claude Code e API, testados em português', kit: { label: 'Kit online' } },
    testedNote: `Cada pedido rodou em ${READ_ON}, numa conta de verdade, no lugar e no modelo que o capítulo diz: no claude.ai, no Cowork ou no Claude Code. Os 65 do apêndice rodaram no Claude Code, sem ferramentas, no Opus 5.5, uma vez cada, conferidos por um script contra o gabarito. Na sua conta, com a sua memória e o seu modelo, a resposta pode sair diferente; a conferência é a mesma.`,
    KIT,
    RULES,
    TRAIL,
    TASKS,
    TEMPLATES,
    EXERCISES: [],
    SOURCES,
    UPDATES,
    bands: [
        {
            type: 'criteria',
            id: 'modelos',
            subtitle: 'Os modelos, com a data',
            title: 'Os quatro modelos e o esforço',
            description: `Lido na documentação da Anthropic em ${MODELS_READ_ON}. O livro foi testado no Opus 5.5 e no Haiku 5.5; os nomes entre parênteses são os da API.`,
            items: criteria(MODELS),
            background: 'white',
        },
        {
            type: 'criteria',
            id: 'planos',
            subtitle: 'Os planos, com a data',
            title: 'O que cada plano soma, em reais',
            description: `Lido na página de preços em ${READ_ON}, sem imposto. Escolha o plano pelo que você precisa fazer: o Free para conversar, o Pro para trabalhar, o Max para volume (capítulo 1).`,
            items: criteria(PLANS),
            background: 'gray',
        },
        {
            type: 'criteria',
            id: 'servicos',
            subtitle: 'Para ir além do livro',
            title: 'O que o autor construiu para quem trabalha com o Claude',
            description: 'Serviços e ferramentas do Ciro, autor deste livro, que se ligam ao Claude pelos mesmos caminhos que os capítulos ensinam. Todos começam grátis, sem cartão. O livro não prende você a eles: cada capítulo funciona com qualquer outro.',
            items: criteria(SERVICES),
            background: 'white',
        },
        {
            type: 'criteria',
            id: 'next',
            subtitle: 'Daqui para a frente',
            title: 'Um livro para cada ofício',
            description: 'O capítulo 20 leva um pedido a cada profissão. Estes livros da série O Novo Básico vão a fundo em cada uma, com os pedidos e os cuidados do ofício.',
            items: criteria(NEXT),
            background: 'gray',
        },
    ],
}
