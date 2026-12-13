/**
 * The free guides of the books (the "iscas"), each at /books/<book>/guides/<guide>.
 *
 * WHY (19/11/2026, the books' sales plan, manager/gtm/docs/2026-11-19-ESTRATEGIA-DE-VENDAS-DOS-LIVROS.md):
 * the Amazon never says who bought a book, so the series had no list of its own readers. A guide is ten
 * pages of one idea of a book, whole and ready to use the same day (learning/DESIGN.md §14), given in
 * exchange for an e-mail. The person leaves with the thing done and knows what the book has beyond it.
 *
 * HOW THE E-MAIL IS CAPTURED, with the products of the lines, as any customer would:
 *   - one Marketing Forms form per guide (`form`, its public code), embedded with <forms-embed>; the form
 *     sends the PDF link by e-mail through Messages and then sends the visitor back to this page with
 *     ?recebido=1, where the download is offered at once;
 *   - every answer also goes, by the form's webhook, to Customers People, the list of the books' readers;
 *   (the privacy policy says the same: data/legal.js, "Guias gratuitos dos livros")
 *   - the short link that brought the visitor arrives in utm_content (Links sets it), so each door counts.
 * The fields, the consent text and the e-mail live in the Forms panel; this file says only where they go.
 *
 * THE PDF is public/guides/<guide>.pdf, built from learning/iscas/<book>/<guide>/isca.typ, and the cover
 * public/guides/<guide>.jpg is its first page. Each guide says it may be shared as it is, for free.
 *
 * Only what the PDF has: `pages` lists pages 2 to 9 as they are. Changing a guide means rebuilding the PDF,
 * copying it here and reading this list again.
 */

export const GUIDES = [
    {
        book: 'ia-na-sala-de-aula',
        slug: 'o-detector-nao-prova',
        form: 'f_P3UH',
        title: 'O detector de IA não prova nada',
        promise: 'O que fazer quando o texto do aluno parece bom demais: a tarefa que mostra o processo, a conversa reservada e a regra do regimento.',
        tension: 'A redação chegou boa demais, e um site diz que "provavelmente foi IA". Dar zero com base nisso é arriscado; deixar passar também incomoda. Este guia mostra o que o detector mede de verdade e o que um professor pode fazer no lugar dele.',
        forWhom: 'Para professores da educação básica e para quem coordena.',
        pages: [
            'A cena: a crônica do 8º ano, o relatório do detector e o caderno com o rascunho do aluno',
            'Por que nada disso prova quem escreveu: a IA, o detector e a conversa',
            'O teste do livro: a IA viu marcas de IA numa redação do Enem escrita à mão, ao lado do comentário oficial do Inep',
            'O que três estudos mediram sobre os detectores, e por que "o detector pegou" não prova nada',
            'Três jeitos de passar a tarefa que mostram o processo, e a conversa que fica reservada',
            'O pedido do livro para preparar a conversa com o aluno, e o que a IA devolveu',
            'A sanção é do regimento, e o aluno pode contestar',
            'O registro da tarefa para imprimir e a lista do que conferir antes de dar nota',
        ],
        seo: {
            title: 'Detector de IA não prova nada: guia grátis para professores',
            description: 'Guia gratuito em PDF para professores: por que o detector de IA não prova autoria, a tarefa que mostra o processo e a conversa com o aluno.',
        },
    },
    {
        book: 'ia-na-contabilidade',
        slug: 'carta-da-receita-ou-golpe',
        form: 'f_6UA6',
        title: 'Carta da Receita ou golpe?',
        promise: 'Como usar a IA para ler o que o cliente mandou sem pedir a ela o veredito, e em que serviço oficial cada coisa se confere.',
        tension: 'O cliente manda a foto de uma guia, de um e-mail ou de uma carta "da Receita" e pergunta se paga. Perguntar à IA se é verdadeiro parece o caminho rápido, e é aí que mora o erro. Este guia mostra o que pedir a ela e onde a resposta se confere.',
        forWhom: 'Para contadores, técnicos e auxiliares contábeis, no escritório ou no setor contábil de uma empresa.',
        pages: [
            'A cena: a guia do Simples falsa e a carta da malha que a IA chamou de "LEGÍTIMA"',
            'Por que o veredito da IA é o problema, mesmo quando ela acerta',
            'O teste do livro com seis mensagens: o que a IA acertou e o que ela disse sem poder saber',
            'Cada tipo de mensagem, o sinal oficial e o serviço onde se confere',
            'O pedido do livro, palavra por palavra, e como tirar o link antes de colar',
            'O que voltou: o serviço onde se confere nas 18 mensagens, e nenhum veredito',
            'O que ainda escapou, e três passos antes de colar',
            'A resposta padrão para o cliente e a lista para quando chega a foto',
        ],
        seo: {
            title: 'Carta da Receita ou golpe? Guia grátis para contadores',
            description: 'Guia gratuito em PDF para contadores: como usar a IA para ler a carta, a guia ou o e-mail que o cliente mandou, sem pedir veredito, e onde conferir cada um.',
        },
    },
    {
        book: 'ia-na-advocacia',
        slug: 'jurisprudencia-com-ia',
        form: 'f_DVXM',
        title: 'Jurisprudência sem julgado falso',
        promise: 'Quem paga quando a IA inventa o julgado, o que ela fez no teste do livro e a conferência em cinco passos antes de protocolar.',
        tension: 'A peça vence amanhã e a pesquisa de jurisprudência ainda não está feita. Se a IA citar um julgado que não existe, ou um que não diz o que ela disse, quem responde é quem assina. Este guia mostra o que os tribunais já decidiram sobre isso e a conferência antes de protocolar.',
        forWhom: 'Para advogados, do primeiro ano de OAB ao sócio, e para quem prepara a pesquisa.',
        pages: [
            'A cena: as contrarrazões que vencem amanhã, e a IA com e sem os acórdãos colados',
            'Se a IA inventar o julgado, quem paga a multa',
            'Quatro decisões de tribunais brasileiros sobre julgado inventado, e o Estatuto da Advocacia',
            'O que a IA fez no teste do livro, em quatro números, e a premissa falsa sobre a Súmula Vinculante 6',
            'A conferência do julgado em cinco passos, e onde se confere em cada tribunal',
            'O pedido do livro, palavra por palavra, e a resposta real',
            'Não achar não prova que não existe; achar não prova que diz o que a IA disse',
            'A folha da conferência do julgado, para imprimir',
        ],
        seo: {
            title: 'Jurisprudência com IA sem julgado falso: guia para advogados',
            description: 'Guia gratuito em PDF para advogados: quem paga quando a IA inventa jurisprudência, o que os tribunais decidiram e a conferência do julgado em cinco passos.',
        },
    },
    {
        book: 'ia-no-dia-a-dia',
        slug: 'conferir-antes-de-confiar',
        form: 'f_JW9N',
        title: 'As quatro conferências antes de confiar na IA',
        promise: 'A IA erra com o mesmo tom seguro de quando acerta. Quatro conferências simples, e uma régua para saber quanto conferir.',
        tension: 'A resposta saiu limpa, bem escrita e quase toda certa. O problema é o "quase": a IA não avisa quando erra. Este guia mostra as quatro conferências que pegam o erro antes de você mandar, e quanto conferir em cada caso.',
        forWhom: 'Para quem já usa IA no trabalho ou em casa.',
        pages: [
            'A cena: o resumo da reunião com uma data que ninguém disse',
            'Por que a IA erra sem avisar',
            'As quatro conferências, antes de mandar',
            'A fonte: o que confere no documento oficial e o que não está nele',
            'Pedir para a IA marcar o que ela acrescentou, e o que ela não marcou',
            'Se isto estiver errado, qual é o estrago? A régua de quanto conferir',
            'Pedir bem reduz o erro, mas não zera',
            'Faça agora: ponha uma IA à prova com um texto que você conhece',
        ],
        seo: {
            title: 'Como conferir a resposta da IA: guia grátis em PDF',
            description: 'Guia gratuito em PDF: as quatro conferências antes de confiar numa resposta da IA, e a régua para saber quanto conferir. Do livro IA no dia a dia.',
        },
    },
    {
        book: 'ia-no-dia-a-dia',
        slug: 'pedido-de-quatro-partes',
        form: 'f_MZ2V',
        title: 'O pedido de quatro partes',
        promise: 'Por que a IA te devolve resposta genérica, e as quatro perguntas que trazem a resposta para perto do que você precisa.',
        tension: 'Você pede, e a IA devolve um texto que serve para qualquer um. Não é falta de jeito seu: ela não sabe nada sobre você. Este guia mostra as quatro perguntas que todo pedido bom responde.',
        forWhom: 'Para quem usa IA e acha as respostas genéricas.',
        pages: [
            'A mesma IA, dois pedidos: a entrega da cozinha da dona Célia',
            'Por que a resposta sai genérica',
            'O método: as quatro perguntas de todo pedido bom',
            'O pedido montado, e o que a IA devolveu',
            'Conversa, não comando: a primeira resposta é rascunho',
            'Peça no formato em que você vai usar',
            'Quando você não sabe o que dizer, peça para ela perguntar antes',
            'Faça agora: monte o seu primeiro pedido de quatro partes',
        ],
        seo: {
            title: 'Como pedir para a IA: o pedido de quatro partes, guia grátis',
            description: 'Guia gratuito em PDF: por que a IA devolve resposta genérica e as quatro perguntas de todo pedido bom, com o pedido montado. Do livro IA no dia a dia.',
        },
    },
    {
        book: 'ia-no-dia-a-dia',
        slug: 'golpe-com-ia',
        form: 'f_424P',
        title: 'Voz, rosto e número já não provam nada',
        promise: 'O roteiro de seis passos contra o golpe do falso parente, agora que a IA imita quem você conhece.',
        tension: 'A mensagem parece da filha, com a foto dela e o jeito de escrever dela, e pede um Pix urgente. Hoje a IA imita voz e rosto. Este guia mostra o sinal de alerta, o roteiro de defesa e a senha da família.',
        forWhom: 'Para qualquer pessoa, e para mandar no grupo da família.',
        pages: [
            'A cena: terça-feira, 15h, a mãe da Carla recebe uma mensagem',
            'O que a IA mudou: imitar alguém ficou fácil e barato',
            'O sinal de alerta: três perguntas antes de qualquer coisa',
            'O roteiro de defesa em seis passos',
            'Quem confirma que a filha trocou de número é a filha',
            'Faça hoje: a senha da família',
            'Já pagou? O que fazer, e o golpe que não pede dinheiro',
            'Para colar na geladeira ou mandar no grupo da família',
        ],
        seo: {
            title: 'Golpe com IA: voz, rosto e número já não provam nada',
            description: 'Guia gratuito em PDF contra o golpe do falso parente com IA: o sinal de alerta, o roteiro de seis passos e a senha da família. Do livro IA no dia a dia.',
        },
    },
    {
        book: 'forward-deployed-engineer',
        slug: 'fde-de-verdade',
        form: 'f_N3K4',
        title: 'FDE de verdade ou só o título?',
        promise: 'O teste das quatro perguntas para ler qualquer vaga de Forward Deployed Engineer em cinco minutos.',
        tension: 'O título Forward Deployed Engineer está em toda parte, e nem toda vaga com ele é o papel. Este guia mostra de onde o papel veio, com o que ele se parece e o teste para saber se uma vaga é FDE de verdade.',
        forWhom: 'Para engenheiros que olham vagas de Forward Deployed Engineer.',
        pages: [
            'A cena: a vaga da OpenAI com um título nascido na Palantir',
            'A resposta de quem inventou o papel',
            'Parece consultor, sales engineer e engenheiro, e não é nenhum dos três',
            'O teste das quatro perguntas',
            'O teste numa vaga real',
            'Onde o teste engana: o título não garante o papel',
            'Avalie-se: você já faz esse trabalho?',
            'Faça agora: passe três vagas pelo teste',
        ],
        seo: {
            title: 'O que é um Forward Deployed Engineer de verdade: guia grátis',
            description: 'Guia gratuito em PDF: o teste das quatro perguntas para ler qualquer vaga de Forward Deployed Engineer em cinco minutos, aplicado a uma vaga real.',
        },
    },
    {
        book: 'forward-deployed-engineer',
        slug: 'piloto-que-vira-producao',
        form: 'f_M5HW',
        title: 'Seis semanas para construir, quatro meses para confiar',
        promise: 'Por que tantos pilotos de IA não viram produção, e o plano de uma página que faz o seu terminar.',
        tension: 'O piloto funcionou na demonstração e, meses depois, ninguém usa. A tecnologia ficou pronta depressa; as pessoas, não. Este guia mostra por que isso acontece e o plano de uma página que faz o piloto terminar.',
        forWhom: 'Para quem implanta IA dentro de uma empresa cliente.',
        pages: [
            'A cena: Morgan Stanley, 2023',
            'O cronograma que quase todo mundo faz, e os dois jeitos ruins de o piloto terminar',
            'Três consequências: adoção, verificação e degraus',
            'A medida está na vaga: na OpenAI, a adoção vem primeiro',
            'O piloto que termina: seis coisas escritas antes de começar',
            'Faça agora: o plano de piloto em uma página',
            'Onde não funciona, e avalie-se',
            'O rito de uma hora por semana que mantém o piloto vivo',
        ],
        seo: {
            title: 'Piloto de IA que vira produção: guia grátis em PDF',
            description: 'Guia gratuito em PDF: por que tantos pilotos de IA não viram produção e o plano de uma página, escrito antes de começar, que faz o seu terminar.',
        },
    },
    {
        // "vibe coding" is the search with the most volume of all fifteen books (33,100 a month, DataForSEO,
        // 23/11/2026) and no kit said it; the guide is the chapter "O protótipo e o que ele esconde".
        book: 'construir-com-ia',
        slug: 'vibe-coding-o-que-o-prototipo-esconde',
        form: 'f_TJRX',
        title: 'Vibe coding: o que o protótipo esconde',
        promise: 'Cinco coisas que a tela pronta não mostra, e como pedir a prova em vez do pronto antes de abrir o sistema ao público.',
        tension: 'O agente diz que terminou, que testou, que está pronto para publicar, e a tela mostra clientes, pedidos e um faturamento bonito. De onde vêm esses números, e o teste testa alguma coisa? Este guia mostra o que o protótipo esconde e como pedir a prova antes de abrir o sistema ao público.',
        forWhom: 'Para quem já faz vibe coding com um agente de IA e quer pôr o sistema no ar, aberto a outras pessoas.',
        pages: [
            'O protótipo parecia pronto. Por baixo, havia gente que não existia',
            'O agente diz que terminou. A prova é outra coisa',
            'Cinco coisas que o protótipo esconde',
            'Toda ferramenta volta alguma coisa. Quase nenhuma volta tudo',
            'Um número por estudo, com o método e o que ele não mostra',
            'O pacote inventado e a extensão falsa',
            'Um teste só vale depois de visto falhando',
            'As conferências no seu protótipo, antes de abrir',
        ],
        seo: {
            title: 'Vibe coding: o que o protótipo esconde, guia grátis',
            description: 'Guia gratuito em PDF para quem faz vibe coding: o que o protótipo do agente esconde e as conferências para pedir a prova antes de abrir o sistema.',
        },
    },
    {
        // "agentes de ia" has 8,100 searches a month in Brazil (DataForSEO, 30/11/2026) and no kit or guide answered
        // it; the guide is the part "Montar a equipe que não existe" of vol. 12 (chapters 6, 8 and 9). The promise is
        // the answer in one sentence: what an agent does in a one-person business, and what none does alone.
        book: 'one-person-business',
        slug: 'agentes-de-ia-o-que-nenhum-faz-sozinho',
        form: 'f_46U2',
        title: 'Agentes de IA: o que fazem e o que nenhum faz sozinho',
        promise: 'Num negócio de uma pessoa, o agente de IA cuida de uma área inteira e faz sozinho o que volta atrás; nenhum faz sozinho o que toca o tempo, o dinheiro ou a relação de alguém.',
        tension: 'Você pede, ele faz, e no fim da semana passou o tempo todo pedindo. Ou copia o organograma de uma empresa e ganha agentes que se atropelam. Este guia mostra o cargo que entrega uma área ao agente, a escada que diz quanto ele faz sozinho e a linha que nenhum cruza, com os registros da operação do autor.',
        forWhom: 'Para quem toca ou quer tocar um negócio sozinho, com agentes de IA no lugar da equipe.',
        pages: [
            'Você pede, ele faz. No fim da semana, você passou o tempo todo pedindo',
            'O agente tem cargo, sobe por dado e para numa linha',
            'Um cargo bem escrito responde a cinco perguntas',
            'Cinco cargos, e a última coluna é a quarta pergunta',
            'Autonomia é um degrau que se ganha, não uma chave que se liga',
            'A sua aprovação é o gargalo. Desenhe-a antes de precisar',
            'Três listas no topo das regras, e o nunca morando no sistema',
            'O primeiro cargo, o degrau de baixo e as três listas',
        ],
        seo: {
            title: 'Agentes de IA no negócio de uma pessoa: o que fazem, guia grátis',
            description: 'O agente de IA cuida de uma área do seu negócio e faz sozinho o que volta atrás; tempo, dinheiro e relação ficam com você. Guia grátis em PDF, do vol. 12.',
        },
    },
    {
        // "como calcular preço de venda" has 720 searches a month in Brazil (DataForSEO, 23/11/2026) and no kit or
        // guide answered it; the guide is chapter 3 of vol. 5, "Formar o preço sem errar a conta", and its test: asked
        // for "30% de margem", the AI multiplied the cost by 1.30 three times out of three. Item 38d (02/12/2026).
        book: 'ia-no-pequeno-negocio',
        slug: 'como-calcular-o-preco-de-venda',
        form: 'f_7FJC',
        title: 'Como calcular o preço de venda sem errar a margem',
        promise: 'Some todos os custos, inclusive o seu tempo, e divida pelo que sobra de cada real depois da margem e da taxa. Multiplicar o custo por 1,30 é outra conta, o markup, e no bolo do livro deixou 22% do preço, não 30%.',
        tension: 'Você pede à IA o preço com 30% de margem, e a conta vem certa, item por item. Só que ela fez outra conta, e não avisou. Este guia mostra as duas, o pedido com três frases a mais que tira a dúvida e a conferência na calculadora, uma conta só, com o teste do livro.',
        forWhom: 'Para o MEI e o pequeno empresário que forma o próprio preço: quem faz, quem presta serviço e quem revende.',
        pages: [
            'A Rosa pediu o preço com 30% de margem. A conta veio certa, e errada',
            'A IA não errou a aritmética. A pergunta tinha duas leituras',
            'O mesmo bolo, as duas contas, lado a lado',
            'Liste os custos, inclusive os que não têm nota',
            'Três frases a mais no pedido, e a última tira a dúvida',
            'Uma conta só na calculadora, antes de passar o preço',
            'O preço do Pix pode ser outro, desde que o desconto esteja visível',
            'A sua ficha, o pedido e a conferência',
        ],
        seo: {
            title: 'Como calcular o preço de venda: margem e markup, guia grátis',
            description: 'Some os custos, inclusive o seu tempo, e divida pelo que sobra depois da margem e da taxa da maquininha. A conta, o pedido à IA e a conferência. Guia grátis.',
        },
    },
    {
        // "llms.txt" has 590 searches a month in Brazil (DataForSEO, 23/11/2026) and no guide answered it; the kit of
        // vol. 11 aims at it, and the guide is chapter 3, "O llms.txt: escrever para quem lê sem olhos", with the opening
        // of chapter 2. The promise says what the file is, and what it does not do (no robot has to read it). Item 38d
        // (03/12/2026).
        book: 'feito-para-agentes',
        slug: 'o-que-e-o-llms-txt',
        form: 'f_8XG4',
        title: 'llms.txt: o que é, o que entra e como conferir',
        promise: 'O llms.txt é a página do seu produto escrita para o agente de IA ler antes de agir, no endereço do site com /llms.txt no fim. Ele não faz o produto ser achado: funciona quando o agente é apontado para ele, e então decide se o agente acerta ou inventa.',
        tension: 'Você publica o llms.txt e o site abre normal. Numa amostra da web de julho de 2026, 40,36% das respostas com "tudo certo" a esse endereço e ao da versão longa eram a página inicial, não o arquivo, e só um em cada três arquivos dava a nota de cada link. Este guia mostra o que entra, a seção do que não existe e as três conferências, a última com um agente de verdade.',
        forWhom: 'Para quem constrói um produto e quer que o agente de IA do cliente leia certo o que ele faz: o desenvolvedor e o dono de um sistema pequeno.',
        pages: [
            'O dono diria que tem um llms.txt. O agente recebeu a página inicial',
            'Nenhum robô é obrigado a ler. O agente mandado ler lê inteiro',
            'O que o agente precisa para agir, e mais nada',
            'O que não existe é o que mais evita invenção',
            'Peça o rascunho só com o que está no código',
            'Abra o endereço e confira que veio o arquivo',
            'Aponte o agente para a página e veja se ele inventa',
            'Cinco coisas que um agente poderia supor do seu produto, e que não são verdade',
        ],
        seo: {
            title: 'llms.txt: o que é, o que entra e como conferir, guia grátis',
            description: 'O llms.txt é a página do produto para o agente de IA ler antes de agir. Não faz o site ser achado; o que entra, o que não existe e como conferir. Guia grátis.',
        },
    },
    {
        // Vol. 16 (Vibe Coding): the ten checks before going live, from chapters 5, 6, 9, 10, 11 and 13 and the closing
        // "Dez conferências antes de abrir", each with its "pronto quando", none reading code, none in a terminal. The
        // structure was approved by the Ciro on 12/12/2026; the payment check (chapter 12) stays in the book. The angle
        // is not vol. 10's (what the prototype hides): here the person checks alone, on the screen, before opening.
        book: 'vibe-coding',
        slug: 'as-dez-conferencias-antes-de-por-o-sistema-no-ar',
        form: 'f_WQWQ',
        title: 'As dez conferências antes de pôr o sistema no ar',
        promise: 'Dez conferências para fazer na véspera de mandar o link do sistema a alguém, cada uma com o que conta como pronto. Nenhuma pede ler código, nenhuma pede terminal.',
        tension: 'A IA diz que está pronto, e a tela funciona. Antes de abrir para a primeira pessoa de verdade, falta saber se dá para voltar, se a chave secreta ficou fora da página, se uma conta alcança o que é da outra e se o aviso chega quando o sistema cai. Este guia dá o gesto de cada conferência e o que conta como pronto.',
        forWhom: 'Para quem constrói um sistema conversando com a IA e vai abri-lo a outras pessoas, sem saber programar.',
        pages: [
            'Conferências 1 e 2: voltar uma versão pelo histórico, sem pedir à IA, e a cópia do projeto fora da ferramenta',
            'Conferências 3 e 4: o caminho de quem usa, clicado, e o número da tela conferido à mão',
            'Conferência 5: nenhuma chave secreta na página',
            'Conferência 6: ninguém entra sem direito',
            'Conferência 7: cada pessoa só alcança o que é dela',
            'Conferência 8: a cópia dos dados, baixada e aberta',
            'Conferência 9: o endereço e o e-mail são seus',
            'Conferência 10: você sabe que quebrou antes de quem usa',
        ],
        seo: {
            title: 'Vibe coding: 10 conferências antes de pôr o sistema no ar',
            description: 'Guia grátis em PDF: dez conferências para fazer antes de abrir o sistema feito com IA, cada uma com o que conta como pronto, sem ler código e sem terminal.',
        },
    },
    {
        book: 'do-primeiro-visitante-ao-cliente',
        slug: 'onde-o-seu-cliente-desiste',
        form: 'f_QEF5',
        title: 'Onde o seu cliente desiste: as seis estações do caminho até a compra',
        promise: 'As seis estações por que passa quem chega ao seu negócio, a peça que cada uma pede, e o mapa que mostra em qual delas as pessoas param.',
        tension: 'O negócio está no ar e o que vem é silêncio. A primeira conclusão costuma ser a errada: o produto não presta, o preço está alto. Quase sempre, ninguém chegou até lá para decidir. Este guia mostra o caminho de seis estações, o que conta como pronto em cada uma e como achar a primeira a consertar.',
        forWhom: 'Para quem tem um negócio no ar e quer saber por que as pessoas não chegam, não ficam ou não compram.',
        pages: [
            'O caminho em seis estações, e a pergunta que decide: em que estação as pessoas param',
            'Encontrar: uma pergunta do cliente por texto, respondida no primeiro parágrafo, e o buscador avisado',
            'Entender: a página que abre pela tensão, nas palavras da pessoa, e o teto do que se pode afirmar',
            'Experimentar: dar antes de pedir, algo útil e inteiro, sem cadastro',
            'Deixar o contato: o formulário só com o necessário, o consentimento com prova e a confirmação dupla',
            'Saber de onde veio: um link por peça, com a origem indo até o formulário',
            'Comprar: o preço que sobe quando a pessoa bate no limite, conferido com uma compra de teste',
            'Voltar e medir: a ficha preenchida pelos sistemas, o pós-venda que pergunta e o mapa do seu negócio',
        ],
        seo: {
            title: 'Onde o cliente desiste: as 6 estações até a compra, guia grátis',
            description: 'Guia grátis em PDF: as seis estações do caminho até a compra, a peça de cada uma e como achar em qual o seu cliente para, sem inventar número.',
        },
    },
    {
        book: 'forward-deployed-marketer',
        slug: 'ia-no-time-de-marketing',
        form: 'f_85B9',
        title: 'IA no time de marketing: o primeiro fluxo que o time usa toda semana',
        promise: 'O trabalho de levar a IA ao time de marketing, fase a fase, do escopo de uma página ao dia em que o time roda o segundo fluxo sem você, com o documento de cada fase.',
        tension: 'A empresa assinou as ferramentas e cada pessoa usa a IA do seu jeito, mas o relatório, a campanha e o número que ninguém confia continuam iguais. Licença não é adoção. Este guia mostra como escolher o primeiro fluxo, construí-lo sobre o dado real, medi-lo sem inventar atribuição e deixá-lo com o time.',
        forWhom: 'Para quem trabalha com marketing e já usa IA, e para quem precisa fazer o time inteiro usá-la de verdade.',
        pages: [
            'A última milha: licença não é adoção, e o mapa que mede quantos fluxos mudaram para sempre',
            'Fase 1: entrar pela restrição real, com o roteiro das conversas, os cinco filtros e o escopo de uma página',
            'Fase 2: o mapa da tarefa que volta, com a triagem de cada passo entre pessoa, regra fixa e agente',
            'Fase 3: a fatia fina, um fluxo, uma pessoa, uma semana, e a régua para escolher a primeira',
            'Fase 3: antes de construir, o antes, o "usado de verdade" e o "nunca faz", e a semana dia a dia',
            'Fase 4: medir sem atribuição inventada, com vinte casos, a régua escrita antes e o que nunca se atribui',
            'Fase 5: instalar com dados, aprovação e lei, e o teste que mostra se a regra é sistema ou só texto',
            'Fase 6: transferir, até o time rodar o segundo fluxo sem você',
        ],
        seo: {
            title: 'IA no time de marketing: o primeiro fluxo que pega, guia grátis',
            description: 'Guia grátis em PDF para levar a IA ao time de marketing: o escopo de uma página, a fatia fina, a medida sem atribuição inventada e a transferência.',
        },
    },
]

export const guidePath = guide => `/books/${guide.book}/guides/${guide.slug}`

export const guideBySlugs = (book, slug) => GUIDES.find(guide => guide.book === book && guide.slug === slug)

export const guidesOfBook = book => GUIDES.filter(guide => guide.book === book)

/**
 * The guide the home links, under the shelf (item 89, 30/11/2026): on the .click sites Google never read a sitemap,
 * and the home is the page it rereads almost every day, so a new guide aimed at a search is found from there.
 */
export const HOME_GUIDE = guideBySlugs('one-person-business', 'agentes-de-ia-o-que-nenhum-faz-sozinho')
