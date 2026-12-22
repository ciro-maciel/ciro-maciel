/**
 * What each book.yml does not know: the menu line, the line for "Para quem",
 * and the store. Plain data, no icons, so the build scripts can read it too
 * (scripts/prerender.js) — catalog.js imports it for the site.
 *
 * AMAZON LINKS. `amazon` is the product page once the book is live. While a
 * book is in KDP review it has no page yet, so `amazon` is null and the button
 * searches the store for the title and the author — the search finds it the
 * day it goes live, and never sends the reader to a wrong book.
 */
export const BOOK_EXTRAS = {
    'ia-no-dia-a-dia': {
        menuLine: 'O primeiro degrau: pedir, conferir, proteger os dados',
        forWhom: 'Para quem quer usar bem, no trabalho e em casa',
        // Live on Amazon.com.br (ASIN B0HLLC1WDP), given by the founder on 01/10/2026.
        amazon: 'https://www.amazon.com.br/dp/B0HLLC1WDP',
        // The kit lives on the site (data/kit-ia-no-dia-a-dia.js); the book.yml
        // does not print it, so the button and the banner come from here.
        kit: { label: 'Kit online', detail: 'Pedidos prontos, o roteiro contra golpe e as configurações com a data', path: '/books/ia-no-dia-a-dia/kit' },
        // The kit's search, measured 23/11/2026 (gtm/metrics/dataforseo/volume-2026-11-23.md): "como usar o chatgpt", 6.600 a month.
        seo: {
            book: {
                title: 'IA no dia a dia: 8 coisas para usar IA no trabalho com segurança',
            },
            kit: {
                title: 'Como usar o ChatGPT e outras IAs: pedidos prontos para copiar',
                description: '14 pedidos grátis para preencher e colar no ChatGPT ou em outra IA, com o que conferir em cada pedido e o roteiro contra golpe.',
            },
        },
        kitParts: [
            'Os pedidos do livro para preencher e copiar, com o que conferir em cada um',
            'Os dez pedidos para usar amanhã, cada um com o que o teste mostrou',
            'Modelos para colar, o roteiro contra golpe e as configurações das IAs com a data',
            'Os exercícios de cada capítulo, e um caderno para os pedidos que funcionaram',
        ],
    },
    'ia-por-dentro': {
        menuLine: 'Como funcionam as máquinas que conversam',
        forWhom: 'Para entender o que acontece do outro lado',
        // Live on Amazon.com.br (ASIN B0HLRYRWBF), given by the founder on 02/10/2026.
        amazon: 'https://www.amazon.com.br/dp/B0HLRYRWBF',
        // The kit lives on the site (data/kit-ia-por-dentro.js); the book.yml
        // does not print it. A book of experiments, not of prompts, so the
        // book page says what this kit holds.
        kit: { label: 'Kit online', detail: 'Os experimentos de cada capítulo, o glossário e os endereços com a data', path: '/books/ia-por-dentro/kit' },
        // The default kit title speaks of prompts and spreadsheet models; this kit holds experiments.
        seo: {
            kit: {
                // The kit's search, measured 23/11/2026: "como funciona a inteligência artificial", 1.300 a month.
                title: 'Como funciona a inteligência artificial: experimentos para ver',
                description: 'Um experimento por capítulo para ver como a IA funciona: o pedido pronto para copiar, o que observar e, quando o livro mostra, o que ele viu.',
            },
        },
        kitParts: [
            'O experimento de cada capítulo, com o pedido pronto para copiar e o que observar',
            'O que o livro viu, quando mostra a resposta',
            'A sua própria prova, as dez coisas que mudam e o glossário',
            'Os endereços dos experimentos, conferidos com a data',
        ],
    },
    'ia-no-escritorio': {
        menuLine: 'Dez tarefas do ofício, com o pedido testado',
        forWhom: 'Atendimento, agenda, ata, ofício, boleto, viagem',
        // Live on Amazon.com.br (ASIN B0HLYHD11B), found on the store on 05/10/2026.
        amazon: 'https://www.amazon.com.br/dp/B0HLYHD11B',
    },
    'ia-no-primeiro-trabalho': {
        menuLine: 'Onze tarefas do começo, da vaga ao holerite',
        forWhom: 'Vaga, currículo, entrevista, holerite',
        // Live on Amazon.com.br (ASIN B0HLYG2DPX), found on the store on 05/10/2026.
        amazon: 'https://www.amazon.com.br/dp/B0HLYG2DPX',
        // From the book's keyword research (books/ia-no-primeiro-trabalho/research/palavras-chave.md §4.1, §4.2).
        seo: {
            book: {
                title: 'IA no primeiro trabalho: currículo, entrevista e vaga falsa',
                description: 'E-book para quem busca o primeiro trabalho, estágio ou jovem aprendiz: use IA no currículo sem inventar, prepare a entrevista e reconheça vaga falsa.',
            },
            kit: {
                title: 'Kit IA no primeiro trabalho: prompts e modelos de currículo',
                description: 'Pedidos prontos para copiar, modelos de currículo e mensagem, o checklist da vaga de verdade e treinos de entrevista, do livro IA no primeiro trabalho.',
            },
        },
    },
    'ia-no-pequeno-negocio': {
        menuLine: 'Onze tarefas do negócio, do WhatsApp ao caixa',
        forWhom: 'WhatsApp, preço, orçamento, cobrança, o MEI',
        // ASIN B0HMN4LVDJ, from the KDP bookshelf on 11/10/2026 ("Em publicação");
        // the founder asked for the official link before the page went live.
        amazon: 'https://www.amazon.com.br/dp/B0HMN4LVDJ',
        // From the book's keyword research (books/ia-no-pequeno-negocio/research/palavras-chave.md §4.1, §4.2).
        seo: {
            book: {
                title: 'IA no pequeno negócio: WhatsApp, preço, cobrança e o MEI',
                description: 'E-book para MEI e pequeno empresário: use IA para atender no WhatsApp, divulgar, precificar, cobrar e organizar o MEI, com pedidos testados e o que conferir.',
            },
            kit: {
                title: 'Kit IA no pequeno negócio: prompts e modelos de mensagem',
                description: 'Pedidos prontos para copiar, modelos de cobrança, orçamento e política de troca, e o que conferir antes de mandar. Grátis para quem tem o livro.',
            },
        },
    },
    'ia-no-atendimento-e-nas-vendas': {
        menuLine: 'Doze tarefas do balcão ao telefone',
        forWhom: 'Abordagem, caixa, telefone, SAC, comissão',
        // ASIN B0HMMPLQNX, from the KDP bookshelf on 11/10/2026 ("Em publicação");
        // the founder asked for the official link before the page went live.
        amazon: 'https://www.amazon.com.br/dp/B0HMMPLQNX',
        // From the book's keyword research (books/ia-no-atendimento-e-nas-vendas/research/palavras-chave.md §4.1, §4.2).
        seo: {
            book: {
                title: 'IA no atendimento e nas vendas: cliente, script e direitos',
                description: 'E-book para vendedor, caixa, recepção e telemarketing: use IA para abordar, responder reclamação e fazer o pós-venda, e conheça seus direitos e os do cliente.',
            },
            kit: {
                title: 'IA para vendas e atendimento: prompts e scripts testados',
                description: 'Prompts testados para abordagem, script de telefone, reclamação e pós-venda, com o que conferir antes de mandar. Grátis para quem tem o livro.',
            },
        },
    },
    'ia-na-sala-de-aula': {
        menuLine: 'Doze tarefas do professor, do plano ao parecer',
        forWhom: 'Plano pela BNCC, PEI, correção, parecer, pais',
        // ASIN B0HNHPQ2VH, from the KDP bookshelf on 18/10/2026 ("Em publicação"), as volume 6 did.
        amazon: 'https://www.amazon.com.br/dp/B0HNHPQ2VH',
        // From the book's keyword research (books/ia-na-sala-de-aula/research/palavras-chave.md §4.1, §4.2).
        seo: {
            book: {
                title: 'IA na sala de aula: plano, correção, relatório e inclusão',
                description: 'E-book para professores da educação básica: use IA para planejar pela BNCC, adaptar atividades, corrigir e escrever relatórios, sem expor dados dos alunos.',
            },
            kit: {
                // Test T004 (19/11/2026), as in the advocacia kit.
                title: 'IA para professores: 12 prompts grátis, do plano ao parecer',
                description: '12 prompts prontos para copiar: plano de aula pela BNCC, atividade adaptada, prova, correção de redação, parecer e comunicado aos pais. Grátis.',
            },
        },
    },
    'ia-na-contabilidade': {
        menuLine: 'Catorze tarefas do mês, do extrato à DCTFWeb',
        forWhom: 'Conciliação, Simples, folha, prazos, sigilo',
        // ASIN B0HNHQ4P1X, from the KDP bookshelf on 18/10/2026 ("Em publicação"), as volume 6 did.
        amazon: 'https://www.amazon.com.br/dp/B0HNHQ4P1X',
        // From the book's keyword research (books/ia-na-contabilidade/research/palavras-chave.md §4.1, §4.2).
        seo: {
            book: {
                title: 'IA na contabilidade: conciliação, Simples, prazos e sigilo',
                description: '14 tarefas reais do mês contábil com IA, do extrato à DCTFWeb: o pedido testado e o erro da IA contado, com a norma e a data, sem expor o cliente.',
            },
            kit: {
                // Test T004 (19/11/2026), as in the advocacia kit.
                title: 'IA para contadores: 14 prompts grátis, testados, para copiar',
                description: '14 prompts grátis para usar IA na contabilidade: conciliação, Simples, folha, nota fiscal com IBS e CBS, carta da Receita e IR, cada um com o que conferir.',
            },
        },
    },
    'ia-na-advocacia': {
        menuLine: 'Treze tarefas do escritório, da petição ao prazo',
        forWhom: 'Petição, jurisprudência, prazo, contrato, sigilo',
        // ASIN B0HP85G5RR, "À venda" on the KDP bookshelf on 25/10/2026.
        amazon: 'https://www.amazon.com.br/dp/B0HP85G5RR',
        // The book page from the book's keyword research (books/ia-na-advocacia/research/palavras-chave.md §4.1).
        seo: {
            book: {
                title: 'IA na advocacia: petição, jurisprudência, contrato e sigilo',
                description: 'E-book para advogados: IA na petição, na pesquisa, no contrato e no atendimento, com toda citação conferida e sem expor o cliente. Kit de prompts.',
            },
            // The kit leads with the search it shows up for ("prompts para advogados", 210/month, DataForSEO 05/11/2026).
            kit: {
                // Test T004 (19/11/2026): the title says how many prompts there are and that they are free;
                // "grátis para quem tem o livro" read as if the kit needed the book.
                title: '19 prompts para advogados, testados e grátis: petição e prazos',
                description: '19 prompts prontos para copiar: jurisprudência com os acórdãos colados, petição, contestação, apelação, prazos e contrato, com o teste de cada um. Grátis.',
            },
        },
    },
    'construir-com-ia': {
        menuLine: 'Do protótipo ao sistema no ar, um passo por capítulo',
        forWhom: 'Login, dados, domínio, cobrança, monitor',
        // ASIN B0HP7S37XP, "À venda" on the KDP bookshelf on 25/10/2026.
        amazon: 'https://www.amazon.com.br/dp/B0HP7S37XP',
        // A build kit (TRAIL): prompts by step, no spreadsheets, no training
        // material, no notebook, so the book page says what this one holds.
        kitParts: [
            'O seu sistema preenchido uma vez, e os prompts do livro saem prontos para ele',
            'A trilha dos quinze passos, com o que conferir em cada um',
            'O que conferir em qualquer fornecedor, com a data',
            'O que você digita fica no seu navegador',
        ],
        // The book page from the book's keyword research (books/construir-com-ia/research/palavras-chave.md §4.1);
        // the kit's own, kept from when the kit opened before the book (23/10/2026).
        seo: {
            book: {
                title: 'Construir com IA: do protótipo ao sistema no ar em 15 passos',
                description: 'Livro e kit para quem cria app e sistema com IA sem saber programar: publicar, domínio, login, dados, cobrança e o que conferir antes do primeiro usuário.',
            },
            kit: {
                title: 'Kit online do Construir com IA: os prompts e a trilha dos 15 passos',
                description: 'Os prompts do livro Construir com IA, grátis: preenchidos com o seu sistema, e a trilha dos 15 passos do protótipo ao sistema no ar, com o que conferir.',
            },
        },
    },
    'feito-para-agentes': {
        menuLine: 'O agente de IA do seu cliente usando o seu produto',
        forWhom: 'Servidor MCP, llms.txt, autorização',
        // ASIN B0HQ3XKG1H, approved on KDP on 02/11/2026; the product page answered the same day.
        amazon: 'https://www.amazon.com.br/dp/B0HQ3XKG1H',
        // A build kit like volume 10's, plus the tests the book ran, so the book page says what this one holds.
        kitParts: [
            'O seu produto preenchido uma vez, e os prompts do livro saem prontos para ele',
            'A trilha dos treze passos, com o que conferir em cada um',
            'Os testes do livro, com as conversas inteiras',
            'O que você digita fica no seu navegador',
        ],
        // The book page from the book's KDP keywords (learning/feito-para-agentes/KDP.md); the kit's own, kept from
        // when the kit opened before the book (01/11/2026).
        seo: {
            book: {
                title: 'Feito para agentes: servidor MCP, llms.txt e autorização',
                description: 'Livro e kit para quem tem um produto e quer que o agente de IA do cliente o use: servidor MCP, llms.txt, OAuth, escopo, erros, webhooks e segurança contra prompt injection.',
            },
            kit: {
                // The kit's search, measured 23/11/2026: "mcp server", 4.400 a month, "servidor mcp" 720, "llms.txt" 590.
                title: 'Servidor MCP e llms.txt: os prompts, a trilha e os testes',
                description: 'Os prompts do livro Feito para agentes, preenchidos uma vez com o seu produto, a trilha dos 13 passos até o agente do cliente operar o seu produto, e os testes do livro com as 120 conversas inteiras.',
            },
        },
    },
    'one-person-business': {
        menuLine: 'Um negócio inteiro com agentes de IA no lugar da equipe',
        forWhom: 'Cargos, memória, escada de confiança, Pix e nota',
        // ASIN B0HQ58SJ6W, "À venda" on the KDP bookshelf on 02/11/2026.
        amazon: 'https://www.amazon.com.br/dp/B0HQ58SJ6W',
        // A build kit like volumes 10 and 11, plus the models and worked examples, so the book page says what this one holds.
        kitParts: [
            'O seu negócio preenchido uma vez, e os prompts do livro saem prontos para ele',
            'A trilha dos catorze passos, com o que conferir em cada um',
            'Os modelos e os exemplos de outro ramo, prontos para adaptar',
            'O que você digita fica no seu navegador',
        ],
        // The book page from the book's KDP keywords (learning/one-person-business/KDP.md); the kit opens with the book.
        seo: {
            book: {
                title: 'A empresa de uma pessoa: um negócio inteiro com agentes de IA',
                description: 'Livro e kit para quem quer tocar um negócio sozinho com agentes de IA: o cargo de cada agente, a memória, a escada de confiança, o que nenhum agente faz sozinho, Pix, MEI e nota fiscal.',
            },
            kit: {
                title: 'Kit online de A empresa de uma pessoa: os prompts e a trilha',
                description: 'Os prompts do livro A empresa de uma pessoa, preenchidos uma vez com o seu negócio, a trilha dos 14 passos até a equipe de agentes rodando, e os modelos com exemplos de outro ramo.',
            },
        },
    },
    'do-primeiro-visitante-ao-cliente': {
        menuLine: 'A vitrine, a captação e o relacionamento, montados com agentes',
        forWhom: 'Página, busca, lista, conversa e pós-venda',
        // ASIN B0HQWZ5XGB, "À venda" on the KDP bookshelf on 08/11/2026.
        amazon: 'https://www.amazon.com.br/dp/B0HQWZ5XGB',
        // A build kit like volume 12, so the book page says what this one holds.
        kitParts: [
            'O seu negócio preenchido uma vez, e os prompts do livro saem prontos para ele',
            'A trilha dos catorze passos, do primeiro visitante ao cliente que volta',
            'Os modelos e os exemplos, prontos para adaptar',
            'O que você digita fica no seu navegador',
        ],
        // The book page from the book's KDP keywords (learning/do-primeiro-visitante-ao-cliente/KDP.md).
        seo: {
            book: {
                title: 'Do primeiro visitante ao cliente: 14 passos até o pós-venda',
                description: 'Livro e kit para montar com agentes de IA o caminho do seu negócio: a página que diz o que você faz, o texto que a busca encontra, a newsletter, a conversa com quem chega e o pós-venda, medindo sem se enganar.',
            },
            kit: {
                title: 'Kit Do primeiro visitante ao cliente: 14 passos, grátis',
                description: 'Os prompts do livro Do primeiro visitante ao cliente, preenchidos uma vez com o seu negócio, a trilha dos 14 passos da vitrine ao relacionamento, e os modelos para adaptar.',
            },
        },
    },
    'forward-deployed-engineer': {
        menuLine: 'A profissão de quem leva a IA do piloto à produção',
        forWhom: 'Para engenheiros que querem trabalhar dentro do cliente',
        // ASIN B0HQXC39TP, "À venda" on the KDP bookshelf on 08/11/2026.
        amazon: 'https://www.amazon.com.br/dp/B0HQXC39TP',
        // English edition, on Amazon.com since 24/11/2026 (ASIN B0HS86D8C1).
        english: 'https://www.amazon.com/dp/B0HS86D8C1',
        // A profession kit (level 4): the documents of the chapters, ready to fill.
        kitParts: [
            'Os documentos de cada capítulo, prontos para preencher e copiar',
            'Uma semana de exercícios, um por dia',
            'Os recursos do livro, com fonte e data',
            'O que você digita fica no seu navegador',
        ],
        // The book page from the book's KDP keywords (learning/forward-deployed-engineer/KDP.md).
        seo: {
            book: {
                title: 'Forward Deployed Engineer: a carreira que leva a IA à produção',
                description: 'Livro e kit sobre a profissão de Forward Deployed Engineer: o que o trabalho é de verdade, como ler as vagas, a descoberta no cliente, os evals, a passagem para produção e o processo seletivo.',
            },
            kit: {
                title: 'Kit online de Forward Deployed Engineer: os documentos da profissão',
                description: 'Os documentos do livro Forward Deployed Engineer, prontos para preencher: o teste das vagas, o mapa do mercado, o roteiro de descoberta e os outros, com os recursos e as fontes.',
            },
        },
    },
    'forward-deployed-marketer': {
        menuLine: 'A profissão de quem leva a IA do piloto à operação de marketing',
        forWhom: 'Para quem trabalha com marketing e quer instalar a IA no time',
        // ASIN B0HRSB9P1C, "À venda" on the KDP bookshelf on 15/11/2026.
        amazon: 'https://www.amazon.com.br/dp/B0HRSB9P1C',
        // English edition, on Amazon.com since 24/11/2026 (ASIN B0HSKHS8ST).
        english: 'https://www.amazon.com/dp/B0HSKHS8ST',
        // A profession kit (level 4), like volume 14: the documents of the chapters, ready to fill.
        kitParts: [
            'Os 19 documentos do livro, do diagnóstico ao repasse, prontos para preencher e copiar',
            'Uma semana de exercícios, um por dia',
            'Os recursos do livro, com fonte e data',
            'O que você digita fica no seu navegador',
        ],
        // The book page from the book's KDP keywords (learning/forward-deployed-marketer/KDP.md).
        seo: {
            book: {
                title: 'Forward Deployed Marketer: o guia da profissão em 19 capítulos',
                description: 'Livro e kit sobre a profissão de Forward Deployed Marketer: entrar pela restrição real, descobrir o trabalho do time, construir a fatia fina, medir sem atribuição inventada, LGPD e aprovação, e o mercado no Brasil.',
            },
            kit: {
                title: 'Kit Forward Deployed Marketer: 19 documentos para preencher, grátis',
                description: 'Os documentos do livro Forward Deployed Marketer, prontos para preencher: o escopo de uma página, o mapa das tarefas, a ficha da fatia fina, o plano de medida e os outros, com os recursos e as fontes.',
            },
        },
    },
    'vibe-coding': {
        menuLine: 'Criar app e sistema conversando com a IA, do primeiro pedido ao ar',
        forWhom: 'Para quem cria com a IA e quer o sistema no ar com login, dados e cobrança',
        // ASIN B0HTZXPYCJ, "À venda" on the KDP bookshelf on 06/12/2026.
        amazon: 'https://www.amazon.com.br/dp/B0HTZXPYCJ',
        // A build kit (TRAIL), like volume 10, plus the real conversations of the book.
        kitParts: [
            'O seu sistema preenchido uma vez, e os pedidos do livro saem prontos para ele',
            'A trilha dos quinze passos, com o que conferir em cada um',
            'As conversas reais com a IA que construíram o sistema do livro',
            'As Dez conferências e a pasta de entrega, prontas para imprimir',
        ],
        // The book page from the Kindle autocomplete study of 05/12/2026 (learning/vibe-coding/KDP.md).
        seo: {
            book: {
                title: 'Vibe Coding: como criar app e sistema conversando com a IA',
                description: 'Livro e kit de vibe coding em português: pedir, conferir e desfazer com a IA, e levar um sistema do primeiro pedido ao ar com login, dados e cobrança por Pix, em conversas reais.',
            },
            kit: {
                title: 'Kit online do Vibe Coding: os pedidos, a trilha e as conversas reais',
                description: 'Os pedidos do livro Vibe Coding, grátis, preenchidos com o seu sistema; a trilha dos 15 passos do primeiro pedido ao ar; as conversas reais com a IA e as Dez conferências antes de abrir.',
            },
        },
    },
    'claude-de-ponta-a-ponta': {
        menuLine: 'Usar o Claude no trabalho inteiro, do primeiro chat ao agente no ar',
        forWhom: 'Para quem já conversa com o Claude e quer usar o resto dele',
        // ASIN B0HV1ZLJ62, "À venda" on the KDP bookshelf, read on 22/12/2026.
        amazon: 'https://www.amazon.com.br/dp/B0HV1ZLJ62',
        // English edition, Claude End to End (ASIN B0HV9PQ3B8), "À venda" on 22/12/2026.
        english: 'https://www.amazon.com/dp/B0HV9PQ3B8',
        kitParts: [
            'Os pedidos do livro, cada um com o que deu no teste',
            'Os 65 pedidos do apêndice, por tema, com o gabarito',
            'O CLAUDE.md, a Skill, a trava e o conferidor, prontos para copiar',
            'Os modelos, os planos e os preços, com a data de cada leitura',
        ],
        // The book page from the searches in learning/claude-de-ponta-a-ponta/PROPOSAL.md.
        seo: {
            book: {
                title: 'Como usar o Claude IA: livro e kit, do primeiro chat ao agente',
                description: 'Livro em português sobre o Claude IA: pedir e conferir, Projetos, Cowork, conectores, Skills, Claude Code e a API, com cada pedido testado e a data do teste.',
            },
            kit: {
                title: 'Pedidos para o Claude testados em português: o kit grátis',
                description: 'Os pedidos do livro Claude de ponta a ponta, grátis para copiar, cada um com o resultado do teste, o gabarito, o CLAUDE.md, a Skill e os modelos com os preços.',
            },
        },
    },
}

// Where a book sits: its volume in the series, or the words of a guide outside it.
export const volumeLabel = book => (book.volume ? `Volume ${book.volume}` : 'Guia independente')

// Where a reader writes the review of a book on the Amazon (components/ReviewAsk.jsx).
export const reviewUrl = book => {
    const asin = BOOK_EXTRAS[book.slug]?.amazon?.match(/\/dp\/(\w+)/)?.[1]
    return asin ? `https://www.amazon.com.br/review/create-review?asin=${asin}` : null
}

// The date each e-book went on sale, as Amazon's Author Central shows it
// (read on 04/12/2026), for the JSON-LD `datePublished` (data/seo.js bookLd).
// A book not here gets no date: no guessed one.
export const PUBLISHED = {
    'ia-no-dia-a-dia': '2026-09-29',
    'ia-por-dentro': '2026-10-01',
    'ia-no-escritorio': '2026-10-03',
    'ia-no-primeiro-trabalho': '2026-10-03',
    'ia-no-pequeno-negocio': '2026-10-10',
    'ia-no-atendimento-e-nas-vendas': '2026-10-10',
    'ia-na-sala-de-aula': '2026-10-17',
    'ia-na-contabilidade': '2026-10-17',
    'ia-na-advocacia': '2026-10-24',
    'construir-com-ia': '2026-10-24',
    'feito-para-agentes': '2026-11-01',
    'one-person-business': '2026-11-01',
    'do-primeiro-visitante-ao-cliente': '2026-11-07',
    'forward-deployed-engineer': '2026-11-07',
    'forward-deployed-marketer': '2026-11-14',
    'vibe-coding': '2026-12-05',
    // As the bookshelf shows it, sent on 06/12/2026.
    'claude-de-ponta-a-ponta': '2026-12-06',
}

export const amazonSearch = book => `https://www.amazon.com.br/s?k=${encodeURIComponent(`${book.title} ${book.author}`)}&i=digital-text`

// The series, as the site presents it (and as its KDP series page says).
export const SERIES = {
    name: 'O Novo Básico',
    title: 'O que é preciso saber de IA para trabalhar.',
    description:
        'Nos anos 1990, saber usar o computador virou linha obrigatória no currículo. O básico mudou de novo: hoje ele se chama inteligência artificial. A série sobe em quatro níveis, e cada pessoa vai até onde o trabalho dela pede.',
    levels: [
        { level: 1, text: 'Para qualquer pessoa: usar a IA no dia a dia e entender como ela funciona.' },
        { level: 2, text: 'A IA nas tarefas reais de um ofício, como o escritório, o atendimento ou a sala de aula.' },
        { level: 3, text: 'Para quem quer construir com IA: ferramentas, sistemas, um negócio.' },
        { level: 4, text: 'Para quem quer fazer da IA a própria profissão técnica.' },
    ],
    promises: ['As conversas com a IA são de verdade', 'Todo fato tem fonte e data', 'O fim do livro conta como ele foi feito'],
    aiNote: 'Feito com o auxílio de inteligência artificial; revisado e aprovado por humanos.',
}
