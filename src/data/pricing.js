/**
 * /pricing (29/12/2026): what is free and what has a price, on one page.
 *
 * Who arrives: someone about to buy a book, or an agent sent to find out what it costs. What blocks them: the
 * site sends each thing to its own store and said no price anywhere. What they leave with: the number, and the
 * link to where it is bought. The numbers come from data/prices.js.
 */
import { SITE } from './site.js'
import { CCM_STACK_PRO, PRICED_BOOKS, VSCODE_PRO, reais } from './prices.js'

const LEVEL_NAMES = { 1: 'Nível 1, para começar', 2: 'Nível 2, no seu trabalho', 3: 'Nível 3, para construir', 4: 'Nível 4, para viver disso' }

export const PRICING = {
    path: '/pricing',
    seo: {
        title: 'Preços: o que é grátis e quanto custa o resto',
        description: 'As ferramentas, a API, os kits e as extensões são grátis. Os livros vão de R$ 14,90 a R$ 31,99 na Amazon. Tudo numa página, com o link de cada um.',
    },
    hero: {
        eyebrow: 'Preços',
        title: 'Quase tudo aqui é grátis. O resto tem o preço à vista.',
        description: 'Use as ferramentas sem cadastro. Quando quiser aprender com calma, os livros custam de R$ 14,90 a R$ 31,99, uma vez só, sem assinatura.',
    },
    free: {
        id: 'gratis',
        eyebrow: 'Grátis',
        title: 'Abra e use agora.',
        items: [
            { name: 'As ferramentas', text: 'Abrem no navegador, a maioria sem cadastro.', href: '/tools', label: 'Abrir as ferramentas' },
            { name: 'Os kits dos livros', text: 'Os pedidos prontos para copiar, com o que conferir em cada um. Não precisa ter o livro.', href: '/books', label: 'Escolher um livro e o seu kit' },
            { name: 'API e servidores MCP', text: '60 chamadas por minuto sem chave, 300 com uma chave grátis. Tem ambiente de teste.', href: '/developers', label: 'Ver a documentação' },
            { name: 'CCM Stack', text: 'O pacote inteiro, com licença MIT.', href: '/ccm-stack', label: 'Instalar o CCM Stack' },
            { name: 'As extensões do VS Code', text: 'Todas têm uma versão grátis, que continua grátis.', href: '/vscode', label: 'Ver as extensões' },
        ],
    },
    books: {
        id: 'livros',
        eyebrow: 'Livros',
        title: 'Um pagamento, e o livro é seu.',
        text: 'E-books em português, na Amazon. Leia no celular, no computador ou no Kindle. O preço que vale é o do dia na loja.',
        groups: [1, 2, 3, 4, null]
            .map(level => ({
                title: level ? LEVEL_NAMES[level] : 'Guia independente, fora da série',
                items: PRICED_BOOKS.filter(book => (book.level ?? null) === level).map(book => ({ slug: book.slug, name: book.title, subtitle: book.subtitle, price: book.price, priceText: reais(book.price), page: `/books/${book.slug}`, store: book.store })),
            }))
            .filter(group => group.items.length),
    },
    plans: {
        id: 'planos',
        eyebrow: 'Planos pagos',
        title: 'Só dois, e os dois são opcionais.',
        items: [
            { name: 'CCM Stack Pro', price: { amount: CCM_STACK_PRO.amount, currency: CCM_STACK_PRO.currency }, priceText: CCM_STACK_PRO.text, availability: 'PreOrder', text: 'O curso em vídeo e a comunidade. É uma pré-venda: as aulas estão sendo gravadas.', href: '/ccm-stack', label: 'Ver o que vem no Pro' },
            { name: `Extensões do VS Code, Pro (${VSCODE_PRO.extensions.join(' e ')})`, price: { amount: VSCODE_PRO.amount, currency: VSCODE_PRO.currency }, priceText: VSCODE_PRO.text, text: 'A IA já vem incluída, sem precisar da sua chave. O preço é por extensão.', href: '/vscode', label: 'Comparar o grátis e o Pro' },
        ],
    },
    lines: {
        id: 'linhas',
        eyebrow: 'As linhas',
        title: 'Vai colocar o seu app no ar?',
        text: 'Hospedagem, login, cobrança e os outros produtos têm os próprios planos, e todos começam grátis. O preço de cada um está no site da linha.',
        items: [
            { name: 'Infrastructure', href: 'https://myinfrastructure.click' },
            { name: 'Operations', href: 'https://myoperations.click' },
            { name: 'Customers', href: 'https://mycustomers.click' },
            { name: 'Marketing', href: 'https://mymarketing.click' },
            { name: 'Agents', href: 'https://myagents.click' },
        ],
    },
    faq: {
        id: 'duvidas',
        eyebrow: 'Dúvidas',
        title: 'Antes de comprar',
        questions: [
            { question: 'Preciso do Kindle para ler?', answer: 'Não. O aplicativo Kindle é grátis e abre o livro no celular, no tablet e no computador.' },
            { question: 'Onde eu compro?', answer: 'Os livros, na Amazon. O CCM Stack Pro e o Pro das extensões, na página de cada um.' },
            { question: 'As ferramentas vão passar a ser pagas?', answer: 'Não há plano pago nas ferramentas nem na API. Elas existem porque o Ciro usa todas no próprio trabalho.' },
            { question: 'Qual livro eu escolho?', answer: 'Se você nunca usou IA, comece por IA no dia a dia. Se quer usar no trabalho, vá direto ao livro da sua profissão, no nível 2.' },
        ],
    },
    closing: { title: 'Ficou alguma dúvida?', text: 'Quem responde é o Ciro.', link: { label: 'Falar com ele no WhatsApp', href: SITE.whatsapp } },
}

/** /pricing.md: the same page for an agent, with the terms it compares (price, currency, period, where to buy). */
export function pricingMarkdown(url = 'https://ciromaciel.click') {
    const link = (label, href) => `[${label}](${href.startsWith('/') ? url + href : href})`
    return `# Preços (pricing)

${PRICING.hero.title} ${PRICING.hero.description}

Página: ${url}${PRICING.path}

## Grátis (free tier)

${PRICING.free.items.map(item => `- **${item.name}**: R$ 0. ${item.text} ${link(item.label, item.href)}`).join('\n')}

## Livros (one-time purchase, BRL)

${PRICING.books.text}

| Livro | Nível | Preço | Comprar |
|---|---|---|---|
${PRICING.books.groups.flatMap(group => group.items.map(book => `| ${link(book.name, book.page)} | ${group.title} | ${book.priceText} | ${link('Amazon', book.store)} |`)).join('\n')}

## Planos pagos (paid plans)

| Plano | Preço | O que inclui | Página |
|---|---|---|---|
${PRICING.plans.items.map(plan => `| ${plan.name} | ${plan.priceText} | ${plan.text} | ${link(plan.label, plan.href)} |`).join('\n')}

## Limites da API (limits)

Ambiente de teste (sandbox), grátis e sem chave: ponha /sandbox antes do caminho, como em https://api.ciromaciel.click/sandbox/v1/markdown, e vem uma resposta de exemplo. Nada roda e nada é cobrado.

- Sem chave: 60 chamadas por minuto, por endereço.
- Com uma chave grátis: 300 chamadas por minuto. ${link('Como pegar a chave', '/auth.md')}

## As linhas

${PRICING.lines.text}

${PRICING.lines.items.map(line => `- ${link(line.name, `${line.href}/llms.txt`)}`).join('\n')}

## ${PRICING.faq.title}

${PRICING.faq.questions.map(item => `### ${item.question}\n\n${item.answer}`).join('\n\n')}
`
}
