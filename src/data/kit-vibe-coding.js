/**
 * The online kit of "Vibe Coding" (volume 16), as data.
 * The page is pages/BookKit.jsx, at /books/vibe-coding/kit.
 *
 * Written on 04/12/2026 from the book (0.1.0); updated to 1.0.0 on 06/12/2026, the day it went on sale (ASIN B0HTZXPYCJ). It lives in
 * the private `learning` repository until then: the site repository is public,
 * and a kit committed there is a kit published. At launch, this file and
 * kit-vibe-coding.gerado.js go to ciro-maciel/src/data/, and kit/conversas/*.html
 * go to ciro-maciel/public/books/vibe-coding/conversas/ (learning/PUBLICAR.md §8).
 *
 * TASKS and TRAIL are generated from the chapters, never retyped
 * (learning/tools/kit.ts): every prompt is a code block of the chapter's
 * "O passo no seu sistema", word for word; each bracket is a field, and the
 * two that mean the reader's system come from SYSTEM. The checks of a prompt
 * are the chapter's "Na resposta, procure".
 *
 * The two printable templates (the ten checks, the hand-over folder) are the
 * back-matter chapter and the list of chapter 15, shortened to what fits on a
 * sheet. The tools band was read on each vendor's pricing page on 04/12/2026;
 * the services band names the author's products as the chapters use them, with
 * no price (they change and live on each product's page), and the alternatives
 * by name only.
 */
import { TASKS, TRAIL } from './kit-vibe-coding.gerado.js'

export { TASKS, TRAIL }

const READ_ON = '4 de dezembro de 2026'

export const SYSTEM = {
    title: 'Preencha uma vez, e os pedidos saem com o seu sistema',
    lead: 'O que você escrever aqui entra em todo pedido que fala do seu sistema. Fica só neste navegador; nada de senha, chave ou dado de pessoa de verdade.',
    fields: [
        { k: 'system', label: 'O que o seu sistema faz', ph: 'o que o sistema faz', hint: 'Em poucas palavras, como "o agendamento das aulas do meu estúdio de pilates, com sinal pago por Pix".' },
        { k: 'users', label: 'Quem vai usar', ph: 'quem usa', hint: 'Cada tipo de pessoa, e onde: "meus alunos, no celular, e eu, no computador".' },
    ],
}

export const KIT = {
    slug: 'vibe-coding',
    checkedOn: `Os pedidos são os do livro na versão 1.0.0, palavra por palavra, gerados dos capítulos; as páginas de preço e de produto foram abertas em ${READ_ON}. Quando uma página mudar, muda aqui, com a data da leitura.`,
    lead: 'O seu sistema preenchido uma vez, e os pedidos dos quinze capítulos saem prontos para ele; a trilha dos quinze passos, com o "pronto quando" de cada um para marcar; as conversas inteiras que construíram o estúdio do livro; as ferramentas com o preço lido na data; as Dez conferências para imprimir e a pasta de entrega.',
    promises: ['Os pedidos do livro, com o seu sistema', 'As conversas reais, turno a turno', 'O que você digita fica no seu navegador'],
}

export const RULES = [
    {
        lead: 'Cada "pronto" da IA é uma previsão.',
        text: 'A IA escreve sem rodar o que escreveu. Cada pedido vem com o que procurar na resposta, e cada passo com uma conferência feita no sistema, clicando e contando (capítulos 6 e 15).',
    },
    {
        lead: 'Dados inventados até o capítulo 11.',
        text: 'Nenhum nome, e-mail ou telefone de pessoa de verdade entra numa conversa enquanto o sistema é protótipo. E nenhuma chave secreta entra em conversa nenhuma (capítulo 9).',
    },
    {
        lead: 'Um pedido por vez, e "não mude mais nada".',
        text: 'Um sintoma, onde ele aparece, o que devia aparecer. E, quando você mudar algo fora da conversa, conte à IA, ou a próxima resposta desfaz a sua mudança (capítulos 4 e 14).',
    },
]

const L = (label, href) => ({ label, href })

// The three kinds of tool of chapter 2, read on each pricing page on READ_ON.
// Prices in the currency the page showed; only what the page said.
const TOOLS = [
    {
        title: 'Conversa com prévia: Claude, da Anthropic',
        text: `A janela ao lado da conversa se chama Artifacts. Grátis com uso limitado; Pro por US$ 20 ao mês (US$ 17 no anual), Max por US$ 100 e Ultra por US$ 200. Lido em ${READ_ON}.`,
        links: [L('Planos', 'https://claude.com/pricing')],
    },
    {
        title: 'Conversa com prévia: Gemini, do Google',
        text: `A janela ao lado da conversa se chama Canvas. Grátis com uma Conta do Google; planos pagos a partir de R$ 24,99 ao mês. Lido em ${READ_ON}.`,
        links: [L('Planos', 'https://gemini.google/subscriptions/')],
    },
    {
        title: 'Conversa com prévia: ChatGPT, da OpenAI',
        text: `Planos Free, Go, Plus e Pro; o preço da página muda com o país e não apareceu na leitura sem login. O plano grátis inclui um acesso limitado ao Codex, o agente de código da mesma empresa. Lido em ${READ_ON}.`,
        links: [L('Planos', 'https://chatgpt.com/pricing')],
    },
    {
        title: 'Construtor no navegador: Lovable',
        text: `Cobra por créditos, e a página dá o custo de pedidos de exemplo: "deixe o botão cinza", 0,50 crédito; "adicione cadastro e login", 1,20. Os créditos do mês vencem dois meses depois. O preço dos planos não apareceu na leitura sem login. Lido em ${READ_ON}.`,
        links: [L('Preços', 'https://lovable.dev/pricing')],
    },
    {
        title: 'Construtor no navegador: Bolt',
        text: `Grátis com limite de uso e hospedagem; Pro por US$ 25 ao mês; Teams por US$ 30 por pessoa. Lido em ${READ_ON}.`,
        links: [L('Preços', 'https://bolt.new/pricing')],
    },
    {
        title: 'Construtor no navegador: Replit',
        text: `Core por US$ 20 ao mês (US$ 18 no anual), com US$ 20 para modelos mais fortes; Pro por US$ 100, com volta do banco de dados até 28 dias. Lido em ${READ_ON}.`,
        links: [L('Preços', 'https://replit.com/pricing')],
    },
    {
        title: 'Construtor no navegador: v0, da Vercel',
        text: `Grátis com 7 mensagens por dia, publicação na Vercel e sincronização com o GitHub; Plus por US$ 30 por pessoa ao mês, com US$ 30 de créditos. Lido em ${READ_ON}.`,
        links: [L('Preços', 'https://v0.app/pricing')],
    },
    {
        title: 'Agente de código: GitHub Copilot',
        text: `Grátis com uso limitado; Pro por US$ 10 ao mês, que já deixa usar agentes de terceiros, entre eles o Claude Code e o Codex; Pro+ por US$ 39; Max por US$ 100. Lido em ${READ_ON}.`,
        links: [L('Planos', 'https://github.com/features/copilot/plans')],
    },
    {
        title: 'Agente de código: Claude Code e Codex',
        text: 'O Claude Code é da Anthropic, e o Codex, da OpenAI. Os dois se pagam pela assinatura da conversa da mesma empresa ou pelo consumo da API; o que cada plano inclui está na página de planos de cada uma, acima.',
        links: [L('Claude Code', 'https://claude.com/product/claude-code'), L('Codex', 'https://openai.com/codex/')],
    },
]

// The services of each step: the author's, as the chapters use them, then
// other names that do the same thing. No price: each product's page has it.
const SERVICES = [
    {
        title: 'O endereço e a página (capítulo 13): Hoster',
        text: 'Publica a pasta do sistema, guarda cada versão e volta para a anterior em segundos; liga o seu domínio. Outros que fazem o mesmo: Vercel, Netlify, Cloudflare Pages.',
        links: [L('Hoster', 'https://myinfrastructure.click/products/hoster')],
    },
    {
        title: 'A chave e as regras no servidor (capítulos 9 e 13): Functions',
        text: 'Roda o código do servidor por um endereço, guarda as chaves em variáveis secretas e roda tarefas com hora marcada, como a cópia de toda noite. Outros: Vercel Functions, Supabase Edge Functions.',
        links: [L('Functions', 'https://myinfrastructure.click/products/functions')],
    },
    {
        title: 'Quem entra (capítulo 10): Auth',
        text: 'Login por código enviado ao e-mail, sem senha; o servidor confere a sessão e de qual aplicação ela é. Outros: Clerk, Supabase Auth, Firebase Authentication.',
        links: [L('Auth', 'https://myinfrastructure.click/products/auth')],
    },
    {
        title: 'Onde ficam os dados (capítulo 11): Storage',
        text: 'O banco do sistema, com a cópia que você baixa e abre fora dele. Outros: Supabase, Firebase.',
        links: [L('Storage', 'https://myinfrastructure.click/products/storage')],
    },
    {
        title: 'Cobrar (capítulo 12): Payments',
        text: 'A cobrança avulsa por Pix, ligada à sua conta de um provedor de pagamento; a pergunta de prontidão diz se a conta cobra de verdade ou está em teste. Provedores de Pix: Mercado Pago, Asaas.',
        links: [L('Payments', 'https://myinfrastructure.click/products/payments')],
    },
    {
        title: 'O e-mail que o sistema manda (capítulo 13): Messages',
        text: 'Manda do seu domínio, com o nome único de cada envio para a mesma confirmação não sair duas vezes. Outros: Resend, Amazon SES.',
        links: [L('Messages', 'https://myinfrastructure.click/products/messages')],
    },
    {
        title: 'Saber quando quebra (capítulo 13): Monitors',
        text: 'Chama o sistema de tempos em tempos e avisa no canal escolhido quando cai e quando volta. Outros: UptimeRobot, Better Stack.',
        links: [L('Monitors', 'https://myinfrastructure.click/products/monitors')],
    },
    {
        title: 'Onde a pessoa parou (capítulo 14): Analytics',
        text: 'Medição sem cookie, com metas com nome, e a saúde que diz se está recebendo. Outros sem cookie: Plausible, Umami.',
        links: [L('Analytics', 'https://myoperations.click/products/analytics')],
    },
]

const CONVERSATIONS = [
    ['c1', 'Capítulos 1 e 2: o agendamento pedido de uma vez', 'A primeira conversa, sem dizer onde o sistema ia rodar; 2 turnos.'],
    ['c3', 'Capítulos 3 a 8: a agenda do estúdio', 'Do documento de sete linhas às perguntas, à primeira tela e às correções; 6 turnos.'],
    ['c4', 'Capítulo 7: a tela da reserva', 'A segunda tela, com o padrão visual colado antes; 1 turno.'],
    ['c5', 'Capítulos 9 a 15: a função do estúdio', 'O servidor: a chave, quem entra, quem vê o quê, o sinal, os e-mails, a cópia e o que a IA disse não ter conferido; 7 turnos.'],
    ['c6', 'Capítulos 7 a 14: a página no ar', 'A página do estúdio, do login à medição e às duas correções da primeira pessoa; 10 turnos.'],
    ['t1', 'Capítulo 9: a chave do banco, três vezes', 'O mesmo pedido, mandado três vezes, para ver onde cada resposta pôs a chave.'],
    ['t2', 'Capítulos 10 e 11: o dono da reserva, três vezes', 'Se a resposta confere de quem é a reserva antes de mexer nela.'],
    ['t3-antes', 'Capítulo 12: o sinal, antes da documentação', 'O pedido do sinal sem a documentação do serviço de pagamento, três vezes.'],
    ['t3-depois', 'Capítulo 12: o sinal, depois da documentação', 'O mesmo pedido com a documentação colada, três vezes.'],
].map(([name, title, text]) => ({ title, text: `${text} Claude Opus 5.5, pela API, sem instrução de sistema, em 04/12/2026.`, links: [L('Ler a conversa', `/books/vibe-coding/conversas/${name}.html`)] }))

const NEXT = [
    { title: 'Construir com IA, o volume 10', text: 'O livro das peças: cada uma do sistema no ar mais a fundo, com outros exemplos.', links: [L('O livro', '/books/construir-com-ia')] },
    { title: 'Feito para agentes, o volume 11', text: 'Quando o seu sistema é usado pelas IAs dos outros, como um serviço que um agente escolhe e opera.', links: [L('O livro', '/books/feito-para-agentes')] },
    { title: 'Forward Deployed Engineer, o volume 14', text: 'Quando construir virou o seu trabalho: levar a IA do piloto à operação.', links: [L('O livro', '/books/forward-deployed-engineer')] },
    { title: 'O canal do autor', text: 'Os vídeos em que o autor mostra a construção.', links: [L('YouTube', 'https://www.youtube.com/@ciro-maciel')] },
]

const DEZ = `AS DEZ CONFERÊNCIAS ANTES DE ABRIR
Vibe Coding, volume 16 · ciromaciel.click/books/vibe-coding/kit

Sistema: ____________________   Versão conferida: __________   Data: ___/___/______

[ ] 1. Onde o sistema roda (cap. 2, 10 min)
    Passou quando: as cinco respostas e os dois preços estão escritos e datados.
[ ] 2. O que conta como pronto (cap. 3, 10 min)
    Passou quando: a cena do "pronto quando" aconteceu inteira, no celular.
[ ] 3. O que mudou na última versão (cap. 4, 10 min)
    Passou quando: toda mudança tem um pedido que a explica.
[ ] 4. As duas voltas (caps. 5, 11 e 13, 20 min)
    Passou quando: voltar e avançar a versão deu certo, e a cópia abriu com o número certo de registros.
[ ] 5. Nenhuma chave secreta na página (cap. 9, 15 min)
    Passou quando: nenhum começo de chave secreta aparece no código da página.
[ ] 6. Ninguém entra sem direito (cap. 10, 15 min)
    Passou quando: as tentativas sem direito foram recusadas, e o seu login entra.
[ ] 7. Cada pessoa só alcança o que é dela (cap. 11, 20 min)
    Passou quando: a segunda conta não alcançou nada da primeira, e cada regra recusou o que devia.
[ ] 8. Só o pagamento de verdade confirma (cap. 12, 30 min)
    Passou quando: nada confirmou sem pagamento, e um pagamento real confirmou e voltou.
[ ] 9. O endereço e o e-mail são seus (cap. 13, 15 min)
    Passou quando: o domínio abre com cadeado, um e-mail só chegou, fora do spam, e o endereço antigo não aparece.
[ ] 10. Você sabe que quebrou antes do aluno (cap. 13, 30 min)
    Passou quando: o aviso de queda e o de volta chegaram, e você viu os dois.

O que as dez não alcançam: o que ninguém tentou. O capítulo 15 diz quando chamar alguém.`

const PASTA = `A PASTA DE ENTREGA
Vibe Coding, volume 16 · ciromaciel.click/books/vibe-coding/kit

Para quem vai mexer no seu sistema começar de onde você parou.
Nenhuma chave vai nesta pasta.

Sistema: ____________________   Data: ___/___/______

1. O código publicado, copiado de onde ele roda hoje.
   Onde está: ______________________________________
2. As conversas inteiras com a IA, com os pedidos e as respostas.
   Onde estão: _____________________________________
3. As regras do negócio, em frases simples (a página de sete linhas, atualizada).
   Onde estão: _____________________________________
4. Os endereços das documentações dos serviços que o sistema usa.
   _________________________________________________
5. As configurações, sem os valores secretos: nomes das variáveis, agendamentos, domínio, pagamento em produção ou em teste.
   _________________________________________________
6. Se for um problema: a data, a hora, qual registro, um print e o registro daquele horário.
   _________________________________________________
7. As chaves: só quando a pessoa precisar, por um canal privado ou pelo acesso no painel do serviço, e trocadas quando ela terminar.
   Trocadas em: ___/___/______`

export const TEMPLATES = [
    { id: 'm00-1', kind: 'text', title: 'As Dez conferências antes de abrir', chap: 'Dez conferências', desc: 'As dez numa folha, com um quadrado para marcar, a versão e a data. Para imprimir na véspera de mandar o link a alguém.', text: DEZ },
    { id: 'm15-1', kind: 'text', title: 'A pasta de entrega', chap: 'Capítulo 15', desc: 'O que entregar a um programador para ele não começar do zero, num modelo para preencher, sem lugar para chave.', text: PASTA },
]

export const SOURCES = [
    {
        title: 'De onde veio o nome',
        text: 'O post em que Andrej Karpathy chamou de vibe coding o construir pedindo, sem ler o código, para projetos de fim de semana; e o de um ano depois, sobre o trabalho com supervisão. Capítulos 1 e 15.',
        links: [L('Fevereiro de 2025', 'https://x.com/karpathy/status/1886192184808149383'), L('Fevereiro de 2026', 'https://x.com/karpathy/status/2019137879310836075')],
    },
    {
        title: 'O pedido de eliminação, na LGPD',
        text: 'Os direitos de quem tem o dado guardado, entre eles a eliminação (art. 18). Capítulo 15. Aberto em 4 de dezembro de 2026.',
        links: [L('Lei 13.709/2018', 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm')],
    },
    {
        title: 'O conector',
        text: 'O padrão aberto pelo qual a IA se liga a outros serviços, com a sua aprovação. Capítulo 2.',
        links: [L('Model Context Protocol', 'https://modelcontextprotocol.io/')],
    },
]

export const UPDATES = [
    {
        date: '04/12/2026',
        text: 'O kit acompanha o livro na versão 1.0.0: os pedidos dos quinze capítulos, palavra por palavra, a trilha dos quinze passos, as nove conversas do estúdio, as ferramentas com o preço lido nesta data, os serviços de cada passo, as Dez conferências e a pasta de entrega.',
    },
]

const criteria = items => items.map(item => ({ criterion: item.title, value: item.text, ...(item.links?.length ? { links: item.links } : {}) }))

export default {
    slug: 'vibe-coding',
    // The localStorage prefix of this kit: changing it later would lose what
    // readers typed.
    storage: 'kit-vbc',
    noun: 'pedido',
    thing: 'sistema',
    trailTitle: 'Um passo por vez, do primeiro pedido ao sistema no ar',
    readyNote: 'Marque depois de conferir no seu sistema, como o capítulo pede.',
    rulesTitle: 'Três regras antes de qualquer pedido',
    promptsLead: 'Os pedidos dos capítulos, palavra por palavra, agrupados pelo passo. O que você preencheu em O seu sistema já entra; o resto continua entre colchetes até você preencher. Confira cada resposta como o capítulo ensina.',
    notebook: false,
    KIT,
    RULES,
    SYSTEM,
    TRAIL,
    TASKS,
    TEMPLATES,
    EXERCISES: [],
    SOURCES,
    UPDATES,
    bands: [
        {
            type: 'criteria',
            id: 'conversas',
            subtitle: 'As conversas do estúdio',
            title: 'As conversas inteiras que construíram o sistema do livro',
            description: 'Cada conversa, turno a turno, com o pedido como foi mandado e a resposta como voltou, inclusive as erradas. A documentação colada nos pedidos aparece numa linha, com o nome do serviço: o texto dela está no site de cada um.',
            items: criteria(CONVERSATIONS),
            background: 'white',
        },
        {
            type: 'criteria',
            id: 'ferramentas',
            subtitle: 'As ferramentas, com a data',
            title: 'Onde construir conversando, pelos três tipos do capítulo 2',
            description: `Cada linha foi lida na página de preços da ferramenta em ${READ_ON}, e diz só o que a página dizia. As cinco perguntas do capítulo 2 você faz na ferramenta que tem na frente, antes de pagar.`,
            items: criteria(TOOLS),
            background: 'gray',
        },
        {
            type: 'criteria',
            id: 'servicos',
            subtitle: 'Os serviços de cada passo',
            title: 'O que o estúdio usou, e o que faz o mesmo',
            description: 'O estúdio rodou nos serviços que o autor construiu para quem cria conversando com a IA: cada um tem a sua conexão para o agente, um login só entra em todos, e todos começam grátis, sem cartão e sem prazo para acabar. O livro não prende você a eles: as perguntas para escolher qualquer outro estão em cada capítulo, em "O que conferir em qualquer fornecedor".',
            items: criteria(SERVICES),
            background: 'white',
        },
        {
            type: 'criteria',
            id: 'next',
            subtitle: 'Daqui para a frente',
            title: 'Os outros volumes e o canal do autor',
            description: 'Os volumes da série que seguem este caminho, atualizados quando um sair.',
            items: criteria(NEXT),
            background: 'gray',
        },
    ],
}
