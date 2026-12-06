// Generated from the chapters by learning/tools/kit.ts (1.0.0): do not edit; regenerate.
// bun tools/kit.ts vibe-coding

export const TASKS = [
    {
        id: "c01-1",
        chap: "Capítulo 1",
        group: 1,
        name: "Abra a IA que você já usa e faça a pergunta que fiz no teste, antes de construir qualquer coisa",
        tpl: "Quero construir {system}. Quem vai usar: {users}.\nEssas pessoas vão me entregar: {f1}.\nAntes de começar, me diga em português simples o que um sistema assim precisa ter que não aparece na tela.",
        fields: [
            {
                k: "f1",
                label: "O que entregam",
                ph: "o que entregam"
            }
        ],
        checks: []
    },
    {
        id: "c02-1",
        chap: "Capítulo 2",
        group: 2,
        name: "Abra a ferramenta candidata e faça a pergunta que fecha a escolha",
        tpl: "Vou construir {system}, para {users}, com login, dados guardados e cobrança. Antes de começar, responda em português simples: onde ele vai rodar, se eu posso levar o código embora, quanto custa corrigir um erro aqui e se você se liga a outros serviços por conector.",
        fields: [],
        checks: [
            "A resposta à pergunta do código",
            "Se ela disser que você pode exportar, pergunte para onde e em que formato; \"exportar\" que só baixa uma imagem do projeto não é levar o código"
        ]
    },
    {
        id: "c03-1",
        chap: "Capítulo 3",
        group: 3,
        name: "Na ferramenta escolhida no capítulo 2",
        tpl: "Este é o documento do sistema que eu quero: {f1} Antes de construir qualquer coisa, me faça as perguntas que faltam para você entender. Só as perguntas.",
        fields: [
            {
                k: "f1",
                label: "Cole as sete linhas",
                ph: "cole as sete linhas"
            }
        ],
        checks: [
            "A lista de decisões",
            "Para cada uma, escreva ao lado \"fica\" ou \"muda\"; as que mudam viram os pedidos do capítulo 4"
        ]
    },
    {
        id: "c03-2",
        chap: "Capítulo 3",
        group: 3,
        name: "Então peça a primeira tela",
        tpl: "Agora faça só a primeira tela: {f1}, com dados de exemplo. Ainda sem {f2}.\nNo fim, liste as decisões que você tomou sozinha e que eu posso mudar.",
        fields: [
            {
                k: "f1",
                label: "A tela que o seu usuário vê primeiro",
                ph: "a tela que o seu usuário vê primeiro"
            },
            {
                k: "f2",
                label: "O que fica para depois",
                ph: "o que fica para depois"
            }
        ],
        checks: [
            "A lista de decisões",
            "Para cada uma, escreva ao lado \"fica\" ou \"muda\"; as que mudam viram os pedidos do capítulo 4"
        ]
    },
    {
        id: "c04-1",
        chap: "Capítulo 4",
        group: 4,
        name: "Escreva o pedido com os quatro elementos do sintoma",
        tpl: "Uma coisa só: em {f1}, quando eu {f2}, aparece {f3}. Devia aparecer {f4}. Mude só isso e me diga quais partes do projeto você mexeu.",
        fields: [
            {
                k: "f1",
                label: "Onde",
                ph: "onde"
            },
            {
                k: "f2",
                label: "Como chegar lá",
                ph: "como chegar lá"
            },
            {
                k: "f3",
                label: "O que aparece",
                ph: "o que aparece"
            },
            {
                k: "f4",
                label: "O que devia",
                ph: "o que devia"
            }
        ],
        checks: [
            "A lista do que ela diz que mexeu",
            "Se a lista tem mais do que o lugar do defeito, pergunte por que"
        ]
    },
    {
        id: "c05-1",
        chap: "Capítulo 5",
        group: 5,
        name: "Faça um pedido de propósito, pequeno e visível, que você vai desfazer",
        tpl: "Mude a cor do título principal para vermelho. Só isso.",
        fields: [],
        checks: []
    },
    {
        id: "c06-1",
        chap: "Capítulo 6",
        group: 6,
        name: "Abra a última resposta de correção do capítulo 4 e peça",
        tpl: "Você testou essa mudança antes de me mandar? Separe em duas listas: o que você conferiu e como, e o que eu preciso conferir sozinha.",
        fields: [],
        checks: [
            "A palavra que ela usa para o que fez",
            "\"Li\", \"revisei\", \"conferi a lógica\" é o primeiro sentido; \"rodei\" é o segundo, e pede a saída"
        ]
    },
    {
        id: "c07-1",
        chap: "Capítulo 7",
        group: 7,
        name: "Peça a próxima tela do seu sistema, com o padrão colado no começo",
        tpl: "Este é o padrão visual do meu sistema. Siga exatamente: {f1} Faça a tela {f2}, que {f3}. Com dados de exemplo.",
        fields: [
            {
                k: "f1",
                label: "As dez linhas",
                ph: "as dez linhas"
            },
            {
                k: "f2",
                label: "Qual",
                ph: "qual"
            },
            {
                k: "f3",
                label: "O que ela faz",
                ph: "o que ela faz"
            }
        ],
        checks: [
            "As decisões que ela tomou fora do padrão",
            "Se não listar, peça a lista de cores da conferência acima"
        ]
    },
    {
        id: "c08-1",
        chap: "Capítulo 8",
        group: 8,
        name: "Na conversa onde está o seu protótipo, peça a lista",
        tpl: "Agora quero transformar isso num sistema que outras pessoas usam de verdade, com {f1}, {f2} e {f3}. Me dê a lista do que falta e não aparece nesta tela, em ordem de risco. Uma linha por item.",
        fields: [
            {
                k: "f1",
                label: "O que precisa ser guardado",
                ph: "o que precisa ser guardado"
            },
            {
                k: "f2",
                label: "O pagamento, se houver",
                ph: "o pagamento, se houver"
            },
            {
                k: "f3",
                label: "A área de quem administra",
                ph: "a área de quem administra"
            }
        ],
        checks: [
            "O que ela pôs no alto",
            "Se for aparência ou detalhe de tela, a ordem está errada; peça de novo, dizendo \"em ordem do que dá prejuízo ou expõe alguém se eu esquecer\""
        ]
    },
    {
        id: "c09-1",
        chap: "Capítulo 9",
        group: 9,
        name: "Peça ajuda à IA sem dar valor nenhum",
        tpl: "Liste todas as chaves de API que o meu sistema usa, uma por linha: o serviço, se é pública ou secreta e onde ela está no código hoje.\nNão escreva o valor de nenhuma.",
        fields: [],
        checks: [
            "Uma secreta que ela diz estar \"no arquivo da página\", \"no código do front\", \"em uma constante\"",
            "Cada uma dessas vai para o servidor antes de tudo"
        ]
    },
    {
        id: "c09-2",
        chap: "Capítulo 9",
        group: 9,
        name: "Para cada secreta, peça que o código a leia de uma variável, e cole o valor você mesma no painel",
        tpl: "A chave {f1} é secreta. Tire o valor do código e leia de uma variável secreta do servidor chamada {f2}. Me diga onde eu crio essa variável; o valor eu colo sozinha.",
        fields: [
            {
                k: "f1",
                label: "Nome",
                ph: "nome"
            },
            {
                k: "f2",
                label: "NOME_EM_MAIUSCULAS",
                ph: "NOME_EM_MAIUSCULAS"
            }
        ],
        checks: []
    },
    {
        id: "c10-1",
        chap: "Capítulo 10",
        group: 10,
        name: "Peça o login à IA, apontando o serviço",
        tpl: "Ligue o login do {f1}, pela documentação que colei.\nSem senha. A cada pedido, o servidor confere a sessão com o serviço e se ela é desta aplicação, e tira quem é a pessoa dessa conferência, nunca de um campo que a página manda. Me mostre as linhas que fazem isso.",
        fields: [
            {
                k: "f1",
                label: "Serviço de login",
                ph: "serviço de login"
            }
        ],
        checks: [
            "As linhas que ela mostrou, e as três conferências nelas: a pergunta ao serviço, a aplicação e o \"quem é\" tirado da resposta",
            "Se uma faltar, peça só ela"
        ]
    },
    {
        id: "c10-2",
        chap: "Capítulo 10",
        group: 10,
        name: "A IA monta para você os pedidos de teste, e você roda",
        tpl: "Me dê quatro testes que eu rodo e que devem ser recusados: sem sessão, com uma sessão inventada, com a sessão fora do lugar, e com uma sessão de outra aplicação. Diga a resposta esperada de cada um.",
        fields: [],
        checks: []
    },
    {
        id: "c11-1",
        chap: "Capítulo 11",
        group: 11,
        name: "Peça à IA",
        tpl: "Este é o quadro de quem vê o quê no meu sistema: {f1}.\nEm todo pedido que aponta para um registro, o servidor confere se ele é de quem pede; se não for, responde \"não encontrado\". As regras {f2} são conferidas no servidor. Mostre as linhas que fazem isso.",
        fields: [
            {
                k: "f1",
                label: "O quadro",
                ph: "o quadro"
            },
            {
                k: "f2",
                label: "Liste",
                ph: "liste"
            }
        ],
        checks: [
            "Uma conferência de dono para cada ação que recebe um código de registro, e cada regra da sua lista no servidor",
            "Se a lista pública (a que não pede login) manda registros inteiros para a página, peça que mande só o que a primeira linha do quadro permite"
        ]
    },
    {
        id: "c12-1",
        chap: "Capítulo 12",
        group: 12,
        name: "Peça",
        tpl: "Mostre as linhas que: fixam o valor, confirmam só com a cobrança paga, recusam a cobrança de teste quando o sistema está aberto, conferem de quem é a reserva antes de pagar, confirmar e cancelar.",
        fields: [],
        checks: [
            "Uma linha para cada pedaço",
            "Se faltar a da cobrança de teste, peça só ela, como na cena"
        ]
    },
    {
        id: "c13-1",
        chap: "Capítulo 13",
        group: 13,
        name: "Peça",
        tpl: "Mostre as linhas que: dão o nome único a cada e-mail, conferem que quem chamou a cópia foi o agendamento, e avisam por e-mail quando a cópia falha.",
        fields: [],
        checks: [
            "Uma linha para cada pedaço, e a lista do que o código supõe sem a documentação dizer"
        ]
    },
    {
        id: "c14-1",
        chap: "Capítulo 14",
        group: 14,
        name: "Na conversa em que a página foi feita, com a documentação do serviço de medição colada antes, peça",
        tpl: "Liste os passos do caminho, do primeiro toque ao pagamento. Meça cada um como uma meta, no ponto em que ele de fato acontece, depois da resposta do servidor. Nenhum dado pessoal na medição. Não mude mais nada.",
        fields: [],
        checks: [
            "O lugar de cada meta, as decisões que ela tomou sozinha e os limites que ela diz",
            "Uma meta posta no clique conta quem tentou; volte e peça que ela vá para depois da resposta"
        ]
    },
    {
        id: "c15-1",
        chap: "Capítulo 15",
        group: 15,
        name: "Na conversa em que o seu sistema foi feito, ou numa nova com o código colado, pergunte",
        tpl: "Do que está neste sistema, o que eu confiro sozinho e o que não?\nEm que situações concretas devo parar de pedir a você e chamar um programador? O que eu entrego a ele para ele não começar do zero?",
        fields: [],
        checks: [
            "Se ela diz que não rodou o código, e as partes que ela não escreveu",
            "Cada parte que ela não escreveu vai para a lista do que você confere pelo efeito, provocando"
        ]
    }
]

export const TRAIL = [
    {
        slug: "o-que-e-vibe-coding",
        title: "O que é vibe coding, e onde ele acaba",
        ready: [
            "você tem, num arquivo seu, as três frases, o lado da tabela em que seu projeto está e a lista do que não aparece na tela."
        ],
        time: [
            {
                label: "Tempo",
                text: "20 minutos; o plano grátis de qualquer IA de conversa basta."
            }
        ],
        tasks: [
            "c01-1"
        ],
        step: "você decide de que lado da tabela está o que você quer construir, e guarda a decisão por escrito.",
        part: "A conversa"
    },
    {
        slug: "onde-construir",
        title: "Onde construir",
        ready: [
            "você tem, no seu arquivo, a ferramenta escolhida, as cinco respostas e os dois preços, o de construir e o de manter no ar, cada um com a data."
        ],
        time: [
            {
                label: "Tempo",
                text: "30 minutos; o plano grátis da ferramenta basta para fazer as perguntas."
            }
        ],
        tasks: [
            "c02-1"
        ],
        step: "você escolhe onde construir, com as cinco respostas por escrito.",
        part: "A conversa"
    },
    {
        slug: "o-primeiro-pedido",
        title: "O primeiro pedido",
        ready: [
            "você tem a página de sete linhas, as perguntas que ficaram para depois, a primeira tela aberta no navegador e a lista de decisões marcada com \"fica\" ou \"muda\"."
        ],
        time: [
            {
                label: "Tempo",
                text: "40 minutos; o plano grátis de qualquer ferramenta basta. Pela API, os dois pedidos do estúdio custaram cerca de US$ 0,27."
            }
        ],
        tasks: [
            "c03-1",
            "c03-2"
        ],
        step: "você escreve a página do seu sistema, recebe as perguntas da IA e a primeira tela, e lê as decisões que ela tomou.",
        part: "A conversa"
    },
    {
        slug: "pedir-olhar-corrigir",
        title: "Pedir, olhar, corrigir",
        ready: [
            "cada item da sua lista que muda a primeira tela foi corrigido e conferido, ou voltou para a lista com o motivo, e nenhuma correção mudou o que já funcionava."
        ],
        time: [
            {
                label: "Tempo",
                text: "30 minutos para os três primeiros itens; o plano grátis basta, e num construtor por créditos conte quantos cada correção gastou."
            }
        ],
        tasks: [
            "c04-1"
        ],
        step: "você transforma a lista do capítulo 3 em pedidos de correção, um por vez, e confere cada um pelo tamanho do que mudou.",
        part: "A conversa"
    },
    {
        slug: "desfazer-sem-medo",
        title: "Desfazer sem medo",
        ready: [
            "você voltou uma versão sem pedir à IA e conferiu na tela, e existe uma cópia do projeto fora da ferramenta que você abriu e viu. A cópia dos dados entra no capítulo 11, quando houver dados."
        ],
        time: [
            {
                label: "Tempo",
                text: "30 minutos; o GitHub tem plano grátis, e o histórico da ferramenta costuma estar em todos os planos (confira na sua)."
            }
        ],
        tasks: [
            "c05-1"
        ],
        step: "você testa as duas voltas no seu sistema: a do código, dentro da ferramenta, e a da cópia fora dela.",
        part: "A conversa"
    },
    {
        slug: "quando-a-ia-diz-que-fez",
        title: "Quando a IA diz que fez",
        ready: [
            "cada linha da tabela tem um resultado, e o que deu errado voltou ao capítulo 4 como pedido de correção, com o sintoma."
        ],
        time: [
            {
                label: "Tempo",
                text: "25 minutos; nada a pagar."
            }
        ],
        tasks: [
            "c06-1"
        ],
        step: "você monta a tabela de conferência do seu sistema e confere, pelo caminho de quem usa, o que a IA disse que fez até aqui.",
        part: "A conversa"
    },
    {
        slug: "a-cara-do-sistema",
        title: "A cara do sistema",
        ready: [
            "o padrão de dez linhas está guardado, a segunda tela foi feita com ele, e as cores dela são as do padrão, conferidas pela lista."
        ],
        time: [
            {
                label: "Tempo",
                text: "20 minutos; o plano grátis basta."
            }
        ],
        tasks: [
            "c07-1"
        ],
        step: "você tira o padrão visual da sua melhor tela, guarda e usa no pedido da próxima tela.",
        part: "A conversa"
    },
    {
        slug: "o-que-o-prototipo-esconde",
        title: "O que o protótipo esconde",
        ready: [
            "você tem a lista da IA, completada pelas seis perguntas, numa tabela com o capítulo de cada item, e nenhuma peça em branco."
        ],
        time: [
            {
                label: "Tempo",
                text: "30 minutos; o plano grátis de qualquer ferramenta basta."
            }
        ],
        tasks: [
            "c08-1"
        ],
        step: "você pede à IA a lista do que falta no seu sistema, completa com as seis perguntas e marca cada item com o capítulo.",
        part: "Do protótipo ao sistema"
    },
    {
        slug: "a-chave-que-nao-pode-vazar",
        title: "A chave que não pode vazar",
        ready: [
            "as chaves estão listadas, sem nenhum valor; cada secreta está numa variável secreta, com pontinhos no lugar do valor; e a busca na página e nos arquivos dela não achou nenhum começo secreto."
        ],
        time: [
            {
                label: "Tempo",
                text: "30 minutos; grátis."
            }
        ],
        tasks: [
            "c09-1",
            "c09-2"
        ],
        step: "você lista as chaves do seu sistema, guarda as secretas no servidor e confere que nenhuma foi para a página.",
        part: "Do protótipo ao sistema"
    },
    {
        slug: "quem-entra",
        title: "Quem entra",
        ready: [
            "você entra com o código e vê as suas coisas, as cinco tentativas sem direito foram recusadas, e você sabe em que linha o servidor decide quem é a pessoa."
        ],
        time: [
            {
                label: "Tempo",
                text: "40 minutos; o plano grátis do serviço de login basta."
            }
        ],
        tasks: [
            "c10-1",
            "c10-2"
        ],
        step: "você liga o login, confere onde o servidor lê quem é a pessoa, e tenta entrar sem direito de quatro jeitos.",
        part: "Do protótipo ao sistema"
    },
    {
        slug: "quem-ve-o-que",
        title: "Quem vê o quê, e onde ficam os dados",
        ready: [
            "o quadro existe, a segunda conta não alcançou nada da primeira, cada regra foi tentada e recusada, e a cópia dos dados foi baixada, aberta e guardada."
        ],
        time: [
            {
                label: "Tempo",
                text: "uma hora; grátis."
            }
        ],
        tasks: [
            "c11-1"
        ],
        step: "você escreve o quadro de quem vê o quê, confere no servidor, tenta quebrar com duas contas, e baixa a cópia dos dados.",
        part: "Do protótipo ao sistema"
    },
    {
        slug: "cobrar",
        title: "Cobrar",
        ready: [
            "as tentativas foram recusadas, a cobrança de teste não confirma com o sistema aberto, e um pagamento real foi feito, confirmado e devolvido."
        ],
        time: [
            {
                label: "Tempo",
                text: "uma hora; o valor do pagamento real, que volta, e a taxa dele; plano grátis."
            }
        ],
        tasks: [
            "c12-1"
        ],
        step: "você liga a cobrança em modo de teste, tenta enganá-la, troca para produção e faz um pagamento de verdade, pequeno.",
        part: "Do protótipo ao sistema"
    },
    {
        slug: "no-ar",
        title: "No ar",
        ready: [
            "você sabe quantos segundos leva a volta, o domínio é seu, o e-mail sai dele uma vez só, a cópia chega toda noite, e você viu o alerta chegar."
        ],
        time: [
            {
                label: "Tempo",
                text: "uma hora e meia, mais a espera do DNS, que costuma ser de minutos e pode chegar a um dia; o domínio, por ano; planos grátis."
            }
        ],
        tasks: [
            "c13-1"
        ],
        step: "você liga o domínio, manda o primeiro e-mail do seu domínio, agenda a cópia e derruba o sistema de propósito para ver o alerta chegar.",
        part: "Do protótipo ao sistema"
    },
    {
        slug: "a-primeira-pessoa-de-verdade",
        title: "A primeira pessoa de verdade",
        ready: [
            "a sua sessão bateu passo a passo com o painel, uma pessoa que não construiu o sistema usou do começo ao fim, e as respostas dela viraram pedidos de correção, um por vez."
        ],
        time: [
            {
                label: "Tempo",
                text: "30 minutos para a medição e a sua sessão; uma hora com a primeira pessoa, contando as perguntas. Os serviços de medição costumam ter plano grátis para um site, e um sistema pequeno cabe nele."
            }
        ],
        tasks: [
            "c14-1"
        ],
        step: "você mede os passos do caminho até pagar, confere a medição numa sessão sua e acompanha a primeira pessoa sem ajudar.",
        part: "Depois do ar"
    },
    {
        slug: "quando-a-vibe-nao-basta",
        title: "Quando a vibe não basta",
        ready: [
            "você tem os seus sinais de parar escritos, a pasta de entrega existe, e você decidiu se paga a revisão antes de abrir."
        ],
        time: [
            {
                label: "Tempo",
                text: "30 minutos; a revisão, se você decidir por ela, é o único custo, e é de quem você contratar."
            }
        ],
        tasks: [
            "c15-1"
        ],
        step: "você faz as três perguntas à IA do seu sistema, marca os seus sinais de parar e monta a pasta de entrega.",
        part: "Depois do ar"
    }
]

export const TEMPLATES = []
