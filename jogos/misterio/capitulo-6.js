window.MISTERIO_CAPITULOS = window.MISTERIO_CAPITULOS || {};
window.MISTERIO_CAPITULOS[6] = {
  numero: 6,
  titulo: "O esconderijo",
  inicio: "c6-inicio",
  nos: {
    "c6-inicio": {
      cena: "cena-5",
      falas: [
        ["n", "A tempestade empurra a chuva de lado quando {p1} e {p2} chegam ao moinho velho, na parte alta de Santa Bruma, onde a estrada vira lama e o vento parece ter dentes."],
        ["n", "A torre do relógio, colada à construção, marca um horário que ninguém na cidade ousaria confiar. Os ponteiros tremem a cada trovão, como se também tivessem medo da meia-noite."],
        ["p1", "Se a pista estiver certa, é aqui. E se estiver errada, a gente acabou de atravessar a cidade inteira debaixo d'água por causa de uma sombra."],
        ["p2", "Não foi uma sombra. Foi alguém que sabia exatamente onde pisar para não deixar rastro. Quem se esconde assim, se esconde há muito tempo."],
        ["n", "Uma luz fraca acende e apaga atrás da janela mais alta. Não é reflexo de relâmpago: é o movimento curto e cuidadoso de quem ouviu passos e quis confirmar."],
        ["p1", "Então ela sabe que a gente chegou. Ou ele sabe. Seja quem for, não fugiu ainda. Isso pode ser bom sinal, ou o pior deles."]
      ],
      escolhas: [
        { texto: "Subir devagar, sem esconder a presença", para: "c6-subida", custo:0 },
        { texto: "Chamar pelo nome que ninguém pronuncia há doze anos", para: "c6-voz", custo:0 },
        { texto: "Contornar o moinho antes de entrar", para: "c6-contorno", custo:1 }
      ]
    },
    "c6-voz": {
      cena: "cena-5",
      falas: [
        ["p2", "Helena! Se você estiver aí, a gente não veio com a família, nem com a polícia. Veio porque a venda é hoje, à meia-noite, e depois disso não sobra cidade para salvar."],
        ["n", "O nome atravessa a chuva e bate nas paredes de pedra. Por um instante, só existe o barulho da água escorrendo das telhas e o coração dos dois, alto demais."],
        ["n", "Então uma tábua range lá dentro. Não é o vento. É peso mudando de lugar, é alguém decidindo entre correr e ficar, entre mais uma noite escondida e o fim do esconderijo."],
        ["p1", "Ela ouviu. Tenho certeza de que ouviu. Se quisesse sumir, já tinha sumido pelo fundo, como deve ter feito mil vezes nesses anos todos."],
        ["p2", "Ou está esperando a gente subir para ver se somos mesmo quem dissemos ser. Justo. Depois de doze anos dada como morta, confiar deve doer mais que a chuva."],
        ["n", "A luz da janela alta volta, menor, protegida por uma mão. E fica acesa. É o sinal mais próximo de um convite que alguém naquela situação poderia fazer."]
      ],
      escolhas: [
        { texto: "Subir em direção à luz", para: "c6-subida", custo:1 },
        { texto: "Esperar junto à porta, sem forçar nada", para: "c6-porta", custo:0 }
      ]
    },
    "c6-contorno": {
      cena: "cena-5",
      falas: [
        ["n", "Por trás do moinho, a trilha desce para um barranco coberto de capim molhado. Há pegadas recentes, mas pequenas e espaçadas, de quem conhece cada pedra e evita a lama funda."],
        ["p1", "Olha isto: lenha cortada, um balde virado, uma horta minúscula atrás das pedras. Ninguém mantém horta num lugar onde só passa de vez em quando."],
        ["p2", "Alguém mora aqui. Não se esconde por uma noite: mora. Come, dorme, espera a chuva passar e vê Santa Bruma lá embaixo sem poder descer até ela."],
        ["n", "Numa corda esticada entre dois postes, um lenço escuro pinga, esquecido na pressa. {p2} toca o tecido e sente o cheiro de sabão comum, de vida comum, de rotina."],
        ["p1", "Doze anos de rotina escondida. A cidade fez luto, fez missa, fez discurso, e a pessoa estava aqui em cima, ouvindo o sino e contando os dias."],
        ["n", "Um estalo vem da escada externa. Não é ameaça: é aviso. Quem está lá dentro quer que eles saibam que foram vistos, e que a próxima decisão é deles."]
      ],
      escolhas: [
        { texto: "Voltar para a escada e subir", para: "c6-subida", custo:1 },
        { texto: "Ir direto à porta lateral", para: "c6-porta", custo:1 }
      ]
    },
    "c6-subida": {
      cena: "cena-5",
      falas: [
        ["n", "A escada de madeira sobe por fora da torre, estreita, com degraus gastos no meio. Cada passo faz a estrutura inteira responder com um gemido baixo, impossível de disfarçar."],
        ["p2", "Se eu fosse ela, teria fugido no primeiro degrau. Ou estaria esperando com alguma coisa na mão. Nenhuma das duas ideias me deixa tranquila, para ser sincera."],
        ["p1", "Ela não fugiu porque a venda muda tudo. Se os Vasconcellos assinarem à meia-noite, não importa onde ela se esconda: a terra deixa de ser da cidade para sempre."],
        ["n", "No meio da subida, uma janela estreita mostra Santa Bruma lá embaixo: a praça alagada, a pousada com uma única luz, a mansão escura como um animal dormindo."],
        ["p2", "Engraçado. Daqui de cima, a cidade parece pequena o bastante para caber numa escritura. Talvez seja exatamente assim que eles enxergam todo mundo lá de dentro."],
        ["n", "O último lance termina num patamar de pedra, diante de uma porta baixa, reforçada por dentro com uma barra de ferro que alguém moveu há pouco tempo."]
      ],
      escolhas: [
        { texto: "Parar no patamar e escutar", para: "c6-patamar", custo:1 },
        { texto: "Bater na porta, três vezes, sem pressa", para: "c6-porta", custo:1 }
      ]
    },
    "c6-patamar": {
      cena: "cena-7",
      falas: [
        ["n", "Atrás da porta, ouve-se o arrastar de uma cadeira, o tilintar de uma xícara e uma respiração que tenta, sem sucesso, parecer calma. Depois, silêncio outra vez."],
        ["p1", "A gente pode esperar aqui fora até a chuva decidir por nós. Mas a meia-noite não vai esperar, e a família também não. Cada minuto conta agora."],
        ["p2", "Eu sei. Só estou pensando no que se diz para uma pessoa que o mundo inteiro enterrou. 'Oi, desculpa interromper sua morte'? Não existe frase certa para isto."],
        ["n", "Uma fresta de luz aparece sob a porta e se move, como se alguém tivesse se abaixado do outro lado para espiar os sapatos encharcados dos dois visitantes."],
        ["p1", "Ela está tão perto que dá para ouvir a roupa roçando na madeira. Doze anos separando essa porta de todo mundo, e agora só falta alguém girar a maçaneta."],
        ["n", "Então, muito devagar, a barra de ferro é levantada por dentro. O som é pequeno, mas naquela altura, com a tempestade em volta, parece o sino da igreja."]
      ],
      escolhas: [
        { texto: "Empurrar a porta com cuidado", para: "c6-encontro", custo:0 },
        { texto: "Falar antes de entrar", para: "c6-porta", custo:1 }
      ]
    },
    "c6-porta": {
      cena: "cena-7",
      falas: [
        ["p2", "A gente sabe da escritura forjada. Sabe da venda marcada para a meia-noite. E sabe que a prova original ainda existe, senão eles não estariam com tanto medo."],
        ["n", "Do outro lado, nada. Nem passo, nem voz. Só a chuva batendo no telhado da torre e o mecanismo do relógio rangendo sobre as cabeças dos dois, enorme e antigo."],
        ["p1", "Se a gente estiver errado sobre quem está aí dentro, pode ir embora agora e fingir que nunca subiu. Mas se estiver certo, abrir essa porta muda tudo."],
        ["n", "A maçaneta gira sozinha, devagar, como se a mão do outro lado precisasse reunir coragem para cada centímetro. A porta se abre para dentro, sem luz forte, sem grito."],
        ["n", "Uma mulher está parada na penumbra, mais velha do que nas fotos, com o cabelo preso e os olhos de quem aprendeu a medir perigo antes de dizer qualquer palavra."],
        ["p2", "Meu Deus. É você mesmo. Não é foto, não é boato, não é invenção da cidade. Você está viva, Helena. Você esteve viva esse tempo todo."]
      ],
      escolhas: [
        { texto: "Entrar e fechar a porta atrás de vocês", para: "c6-encontro", custo:1 },
        { texto: "Ficar na soleira, esperando ela decidir", para: "c6-silencio", custo:1 }
      ]
    },
    "c6-encontro": {
      cena: "cena-7",
      falas: [
        ["n", "O quarto da torre é pequeno e arrumado com uma precisão que dói: cama estreita, fogareiro, livros empilhados, uma mesa com papéis cobertos por um pano quando eles entram."],
        ["npc1", "Fecha a porta. Se a luz vazar para a estrada, amanhã de manhã metade de Santa Bruma vai saber que o moinho tem moradora, e a outra metade vai fingir que não."],
        ["p1", "Você fala como quem já ensaiou essa cena. Quantas vezes imaginou alguém subindo essa escada e dizendo o seu nome depois de tanto tempo?"],
        ["npc1", "Todas as noites, no começo. Depois aprendi a não imaginar, porque imaginar cansa mais que esconder. Mas vocês dois não são o que eu imaginei, e isso talvez seja bom."],
        ["p2", "A cidade inteira acredita que você morreu há doze anos. Tem gente que ainda deixa flor no lugar errado, Helena. Tem gente que nunca se recuperou disso."],
        ["npc1", "Eu sei. Vejo da janela quando a neblina deixa. Ver o próprio luto de longe é uma coisa que não desejo para ninguém, nem para quem fez isso comigo."]
      ],
      escolhas: [
        { texto: "Perguntar, com calma, o que aconteceu naquela noite", para: "c6-pergunta-nome", custo:0 },
        { texto: "Deixar o silêncio trabalhar um pouco", para: "c6-silencio", custo:0 },
        { texto: "Contar logo o que vocês descobriram", para: "c6-revelacao-1", custo:1 }
      ]
    },
    "c6-silencio": {
      cena: "cena-7",
      falas: [
        ["n", "Ninguém fala por um tempo. O relógio da torre marca os segundos com um estalo seco, e cada estalo parece separar a vida de antes da vida que começa agora."],
        ["npc1", "Vocês não vieram com algemas, nem com câmera, nem com a família atrás. Isso já diz alguma coisa. Mas dizer alguma coisa não é o mesmo que dizer tudo."],
        ["p2", "A gente veio porque as peças pararam de encaixar. Foto, registro, medalhão, certidão: tudo apontava para uma morte conveniente demais para quem ficou com a terra."],
        ["npc1", "Conveniente. É uma palavra limpa para uma coisa suja. Eles não precisaram me matar, entenderam? Bastou que todo mundo acreditasse que eu já estava morta."],
        ["p1", "Então foi assim que ganharam doze anos: um papel aqui, uma testemunha ali, e a herdeira vira fantasma enquanto a família negocia a cidade como se fosse quintal."],
        ["npc1", "Quase isso. Só faltou a parte em que eu tentei voltar uma vez, anos atrás, e descobri o preço que pagariam as pessoas que me ajudaram a continuar viva."]
      ],
      escolhas: [
        { texto: "Pedir que ela conte desde o começo", para: "c6-pergunta-nome", custo:1 },
        { texto: "Mostrar o que vocês já sabem", para: "c6-revelacao-1", custo:1 }
      ]
    },
    "c6-pergunta-nome": {
      cena: "cena-7",
      falas: [
        ["p1", "Conta desde o começo, sem pular a parte feia. A gente aguentou a tempestade, a escada e a porta. Aguenta a verdade também, mesmo que ela demore a sair."],
        ["npc1", "Na noite em que eu 'morri', eu tinha descoberto a escritura. A terra da praça, do arquivo, de metade das casas antigas: nunca foi dos Vasconcellos. Era comunal, da cidade."],
        ["npc1", "Meu avô guardava a prova original porque sabia que um dia tentariam apagar isso. Quando confrontei a família, entendi tarde demais que papel, para eles, vale mais que gente."],
        ["p2", "Eles forjaram outra escritura, com a terra no nome deles, e precisavam que a única pessoa capaz de contestar sumisse sem deixar corpo que pudesse ser examinado."],
        ["npc1", "Sumir eu sumi. Mas não do jeito que eles planejaram. Quem me tirou daquela estrada, na chuva, foram pessoas simples, que nunca pediram nada em troca."],
        ["p1", "Cida e Tomás. A gente desconfiava, mas ouvir de você muda o peso de tudo. Eles arriscaram a própria vida por doze anos, em silêncio, sem contar para ninguém."]
      ],
      escolhas: [
        { texto: "Perguntar como ela sobreviveu escondida", para: "c6-revelacao-1", custo:0 },
        { texto: "Perguntar onde está a prova original", para: "c6-revelacao-2", custo:1 }
      ]
    },
    "c6-revelacao-1": {
      cena: "cena-7",
      falas: [
        ["npc1", "Cida me escondeu primeiro no fundo da pousada, depois aqui, entre o moinho e a torre, onde ninguém sobe porque a escada assusta e o relógio faz barulho demais."],
        ["npc1", "Tomás traz comida, remédio, notícia. Ele conserta o que quebra e finge, para a cidade, que só vem cuidar do mecanismo velho que ninguém mais entende."],
        ["p2", "Doze anos subindo essa escada com sacola escondida, ouvindo a cidade chamar você de morta. Isso não é ajuda, Helena. Isso é uma vida inteira dividida em segredo."],
        ["npc1", "Não romantiza. Teve inverno em que eu quis descer e gritar na praça. Teve noite em que Cida chorou aqui e pediu para eu não fazer isso, porque eles matariam os três."],
        ["p1", "Eles ameaçaram vocês. Não foi só vergonha ou medo de não acreditarem. Foi ameaça concreta, repetida, para manter você morta no papel e viva só nesta torre."],
        ["npc1", "Ameaça é a língua que aquela família fala melhor. Mas agora eles têm pressa, porque comprador de fora não espera fantasma se decidir. A venda é a fraqueza deles."]
      ],
      escolhas: [
        { texto: "Perguntar por que a venda precisa ser à meia-noite", para: "c6-revelacao-2", custo:1 },
        { texto: "Questionar se ela pode provar o que diz", para: "c6-duvida", custo:1 }
      ]
    },
    "c6-duvida": {
      cena: "cena-7",
      falas: [
        ["p1", "Desculpa perguntar assim, mas a gente precisa saber: se você aparecer na praça, o que impede a família de dizer que é impostora, louca, ou golpe nosso?"],
        ["npc1", "Nada impede. Eles vão dizer tudo isso, e mais um pouco, com advogado do lado e sorriso para a câmera. Por isso a minha palavra sozinha nunca bastou."],
        ["p2", "Precisa da prova original. O documento que mostra a terra comunal, com assinatura, selo, registro antigo, alguma coisa que não dê para apagar com discurso bonito."],
        ["npc1", "Precisa da prova e precisa de testemunha viva. Uma sem a outra, eles enterram de novo. Eu sou a testemunha. O papel, vocês vão ter que buscar onde ele dorme."],
        ["p1", "Você sabe onde está, mas não pode ir buscar. Se descer, eles veem. Se Cida ou Tomás forem, eles desconfiam. Sobrou a gente, que chegou agora e ainda não tem preço."],
        ["npc1", "Ainda não tem preço que eles conheçam. Não confunde isso com segurança. Depois desta noite, vocês também viram problema, e problema, para eles, se resolve no escuro."]
      ],
      escolhas: [
        { texto: "Ouvir onde a prova está guardada", para: "c6-revelacao-2", custo:0 },
        { texto: "Perguntar o que mais eles esconderam", para: "c6-revelacao-3", custo:1 }
      ]
    },
    "c6-revelacao-2": {
      cena: "cena-7",
      falas: [
        ["npc1", "A escritura original nunca saiu do arquivo municipal. Meu avô fez questão: terra da cidade, prova guardada pela cidade, mesmo que a cidade tenha esquecido onde pôs."],
        ["npc1", "Ela está no cofre antigo, atrás dos livros de registro que ninguém abre. A família forjou a cópia deles, mas nunca conseguiu destruir o original sem levantar suspeita."],
        ["p2", "Então o arquivo é o coração disso tudo. Se a gente pegar a escritura original antes da meia-noite, a venda vira crime na frente de todo mundo."],
        ["npc1", "Se pegarem e conseguirem mostrar. Papel roubado, eles dizem. Papel falso, eles dizem. Por isso existe outra coisa, na mansão, que confirma a voz deles confessando."],
        ["p1", "Uma gravação. Alguém gravou a família falando da falsificação, da venda, talvez até de você. E essa gravação está onde eles se sentem mais seguros: dentro de casa."],
        ["npc1", "No escritório, provavelmente. Eles guardam troféu e veneno na mesma gaveta. Mas escuta bem: escritura e gravação ficam em lugares opostos, e o tempo não dá para passeio."]
      ],
      escolhas: [
        { texto: "Perguntar quem fez a gravação", para: "c6-revelacao-3", custo:1 },
        { texto: "Perguntar por que ela nunca tentou pegar a prova", para: "c6-revelacao-4", custo:1 }
      ]
    },
    "c6-revelacao-3": {
      cena: "cena-7",
      falas: [
        ["npc1", "A gravação nasceu de uma briga entre eles. Quando gente poderosa briga, cada um guarda uma arma contra o outro, mesmo que a arma destrua todos se for usada."],
        ["p2", "E o Rafael? Prefeito, ex-noivo seu, o homem que assinou metade dos papéis dessa cidade. Ele sabe que você está viva, Helena? Ele sempre soube?"],
        ["npc1", "Rafael sabe o suficiente para não dormir direito e pouco o bastante para continuar fingindo. Ele foi covarde quando importava e útil quando convinha. Não confia nem desconfia: mede."],
        ["p1", "Dividido, então. Se a gente mostrar que a delegada já está do nosso lado, ou que deduzimos a verdade sozinhos, ele pode finalmente escolher um lado."],
        ["npc1", "Pode. Ou pode correr para a família e vender a nossa conversa antes da meia-noite. Rafael sempre teve talento para chegar atrasado na própria coragem, coitado."],
        ["p2", "A gente decide isso na praça, olhando nos olhos dele. Por enquanto, o que importa é: escritura no arquivo, gravação na mansão, venda à meia-noite. E você, viva."]
      ],
      escolhas: [
        { texto: "Perguntar o que acontece se a venda for assinada", para: "c6-revelacao-4", custo:0 },
        { texto: "Ir direto à decisão: confiar ou não", para: "c6-confianca", custo:0 }
      ]
    },
    "c6-revelacao-4": {
      cena: "cena-7",
      falas: [
        ["npc1", "Se assinarem à meia-noite, o comprador entra com papel limpo, advogado caro e pressa de cercar tudo. A praça vira estacionamento, o arquivo vira entulho, a cidade vira lembrança."],
        ["p1", "E você continua morta para sempre, porque depois da venda não interessa mais se aparecer: o estrago já virou contrato, e contrato, neste país, costuma vencer gente."],
        ["npc1", "Por isso esta noite é diferente das outras quatro mil noites que passei aqui. Hoje, ou eu volto a existir, ou desapareço de um jeito que nem Cida vai poder chorar."],
        ["p2", "Então não é só salvar a terra. É salvar você de morrer pela segunda vez, agora sem ninguém nem fingir luto. A gente entendeu, Helena. A gente entendeu mesmo."],
        ["n", "Lá fora, um trovão mais próximo faz a torre vibrar. O relógio range, os ponteiros avançam um palmo, e Santa Bruma, lá embaixo, parece prender a respiração junto com eles."],
        ["npc1", "Antes de qualquer plano, eu preciso saber uma coisa, e quero resposta sem enfeite: vocês acreditam em mim, ou só acreditam na história que vieram buscar?"]
      ],
      escolhas: [
        { texto: "Responder com honestidade", para: "c6-confianca", custo:1 },
        { texto: "Chamar Cida e Tomás para a conversa", para: "c6-cida-chega", custo:1 }
      ]
    },
    "c6-confianca": {
      cena: "cena-7",
      falas: [
        ["n", "A pergunta fica suspensa no quarto pequeno, maior que a tempestade lá fora. {p1} e {p2} se olham, e nesse olhar cabem todas as noites anteriores, todas as pistas, todo o medo."],
        ["p2", "Não é uma pergunta justa, e você sabe. A gente acabou de conhecer uma morta viva numa torre. Qualquer resposta rápida demais seria mentira, e você já ouviu mentira suficiente."],
        ["npc1", "Justiça não mora aqui há doze anos. O que eu preciso é saber com quem estou descendo essa escada, se eu descer. Gente que acredita, gente que duvida, ou gente que calcula."],
        ["p1", "Então escuta a resposta inteira, sem interrupção, e depois decide se abre a porta para nós ou se manda a gente embora para a chuva de onde viemos."],
        ["n", "Helena cruza os braços, mas não recua. É a postura de quem já foi abandonada por quem prometeu ficar, e aprendeu a esperar a verdade sem estender a mão primeiro."],
        ["p2", "A gente não veio buscar história. Veio porque a cidade está sendo vendida por baixo da mesa e porque o seu nome aparecia em tudo que eles tentaram apagar."]
      ],
      escolhas: [
        { texto: "Dizer que acreditam nela, sem reservas", para: "c6-confianca-aberta", custo:1, flag: "confiou-helena" },
        { texto: "Dizer que acreditam, mas precisam das provas", para: "c6-confianca-cautela", custo:0 },
        { texto: "Pedir algo que só a verdadeira Helena saberia", para: "c6-confianca-prova", custo:1 }
      ]
    },
    "c6-confianca-aberta": {
      cena: "cena-7",
      falas: [
        ["p1", "A gente acredita em você. Não no papel, não no boato: em você. Se amanhã a cidade inteira duvidar, a gente continua do seu lado da porta."],
        ["n", "Algo no rosto de Helena cede, não de uma vez, mas como gelo fino sobre água funda. Ela senta na beira da cama e, pela primeira vez, parece cansada de verdade."],
        ["npc1", "Doze anos esperando alguém dizer isso sem pedir nada em troca. Eu tinha esquecido como soa. Obrigada. Agora escuta, porque gratidão não pode gastar o nosso tempo."],
        ["p2", "Então somos três, mais Cida e Tomás, contra uma família, um comprador e um relógio. Já vi conta pior, embora não lembre exatamente quando nem onde."],
        ["npc1", "Não subestima eles por minha causa. Confiança é o que me manteve viva, mas foi o silêncio que me manteve escondida. Hoje a gente troca um pelo outro."],
        ["n", "Ela se levanta e tira o pano de cima dos papéis na mesa: anotações, datas, nomes, um mapa desenhado à mão da cidade que ela só viu de longe por anos."]
      ],
      escolhas: [
        { texto: "Chamar Cida para planejar juntos", para: "c6-cida-chega", custo:1 },
        { texto: "Ouvir Tomás sobre os caminhos da cidade", para: "c6-tomas-explica", custo:1 }
      ]
    },
    "c6-confianca-cautela": {
      cena: "cena-7",
      falas: [
        ["p2", "A gente acredita em você, Helena, mas crença não derruba escritura forjada. Precisamos das provas na mão, para que ninguém possa chamar você de invenção nossa."],
        ["npc1", "Resposta de gente que pretende voltar viva para casa. Gosto disso. Quem promete demais numa torre costuma sumir quando a escada fica escorregadia de verdade."],
        ["p1", "Não é desconfiança de você. É desconfiança do que eles vão fazer com a sua palavra se ela chegar sozinha na praça, sem papel e sem gravação para sustentar."],
        ["npc1", "Então estamos de acordo no essencial: eu apareço, mas não apareço nua de prova. Vocês buscam o que falta, e eu guardo a parte que só eu posso contar."],
        ["n", "Ela estende a mão, não para aperto cerimonioso, mas para selar um trato antigo, daqueles que gente simples faz olhando nos olhos e sem precisar de cartório."],
        ["p2", "Fechado. E quando tudo isso acabar, você vai ter que nos ensinar como sobreviveu aqui em cima, porque eu já estou com frio e cheguei faz meia hora."]
      ],
      escolhas: [
        { texto: "Chamar Cida para planejar juntos", para: "c6-cida-chega", custo:1 },
        { texto: "Ouvir Tomás sobre os caminhos da cidade", para: "c6-tomas-explica", custo:0 }
      ]
    },
    "c6-confianca-prova": {
      cena: "cena-7",
      falas: [
        ["p1", "Me mostra uma coisa que só você teria guardado. Não para a cidade, não para a polícia: para nós, agora, para a gente descer essa escada sem nenhuma dúvida."],
        ["n", "Helena não se ofende. Ela vai até uma caixa de madeira sob a cama, mexe em panos dobrados com cuidado de quem guarda relíquia, e volta com algo pequeno na palma."],
        ["npc1", "O medalhão da minha mãe. A família disse que ele foi enterrado comigo, para fechar a história com um detalhe bonito. Mentira também precisa de enfeite, pelo visto."],
        ["p2", "É o mesmo da foto antiga, o mesmo risco na borda. Quem fosse impostora não teria isso, e quem tivesse roubado não guardaria com esse cuidado por doze anos."],
        ["npc1", "Guarda com vocês até a meia-noite. Se eu não puder falar, ele fala por mim. Se eu puder, quero ele de volta na frente de todo mundo, na praça."],
        ["p1", "Combinado. E desculpa ter pedido. Depois de tudo que a gente viu, duvidar virou reflexo. Mas a partir de agora, a dúvida trabalha contra eles, não contra você."]
      ],
      escolhas: [
        { texto: "Guardar o medalhão e chamar Cida", para: "c6-cida-chega", custo:1, pista: "medalhao" },
        { texto: "Guardar o medalhão e ouvir Tomás", para: "c6-tomas-explica", custo:0, pista: "medalhao" }
      ]
    },
    "c6-cida-chega": {
      cena: "cena-7",
      falas: [
        ["n", "Passos leves sobem a escada, sem o barulho que {p1} e {p2} fizeram. Quem conhece cada degrau não precisa de luz: Cida entra com uma sacola, uma garrafa térmica e cara de susto."],
        ["npc2", "Meu Deus do céu, vocês subiram mesmo. Eu disse para o Tomás que era questão de tempo, mas tempo, nesta cidade, sempre chega na pior hora possível."],
        ["npc1", "Eles sabem, Cida. Sabem da escritura, da venda, de mim. Chega de fingir que esconder mais uma noite resolve alguma coisa, porque hoje a noite é a última."],
        ["npc2", "Eu sei, minha filha, eu sei. Só me deixa olhar para você um minuto sem ser correndo, sem ser escondida, sem ser com medo de alguém ver da estrada."],
        ["p2", "Cida, a senhora manteve ela viva por doze anos. Quando isso acabar, Santa Bruma inteira vai dever uma explicação para a senhora, e não o contrário."],
        ["npc2", "Explicação não enche panela, mas obrigada. Agora escuta: na pousada ficou um diário dela, escondido desde o começo. Se forem buscar, vão com cuidado, porque Lúcia anda estranha."]
      ],
      escolhas: [
        { texto: "Ir à pousada buscar o diário", para: "c6-pousada-ida", custo:1 },
        { texto: "Ouvir Tomás antes de sair", para: "c6-tomas-explica", custo:0 },
        { texto: "Montar o plano das provas agora", para: "c6-plano-provas", custo:1 }
      ]
    },
    "c6-tomas-explica": {
      cena: "cena-5",
      falas: [
        ["n", "Tomás aparece na porta do moinho encharcado, com a caixa de ferramentas que serve de disfarce há anos. Ele olha para os dois visitantes e entende tudo sem perguntar."],
        ["npc5", "Então chegou a noite. Eu consertava esse relógio torcendo para ele andar mais devagar, mas relógio velho não obedece a desejo de pobre, infelizmente."],
        ["p1", "Tomás, a gente precisa dos caminhos: arquivo, mansão, praça. Onde tem vigia, onde tem cachorro, onde a chuva apaga pegada e onde ela entrega a gente."],
        ["npc5", "Arquivo: porta dos fundos, fechadura velha, cofre mais velho ainda. Mansão: jardim lateral, escritório com janela para o fundo, e gente acordada até tarde hoje."],
        ["npc5", "Praça: Rafael anda por lá fingindo fiscalizar a festa que não vai ter. Se forem falar com ele, vão de frente, porque homem dividido fareja covardia de longe."],
        ["p2", "E a família? Caio anda rondando a estrada do moinho desde cedo. Se eles desconfiarem que ela está viva, a emboscada vem antes da meia-noite, não depois."]
      ],
      escolhas: [
        { texto: "Montar o plano das provas", para: "c6-plano-provas", custo:1 },
        { texto: "Passar antes na pousada pelo diário", para: "c6-pousada-ida", custo:1 }
      ]
    },
    "c6-pousada-ida": {
      cena: "cena-2",
      falas: [
        ["n", "A pousada de Cida está quase vazia, com a varanda pingando e o letreiro apagado pela tempestade. Lá dentro, cheiro de café requentado e de madeira molhada se misturam."],
        ["p1", "O diário ficou escondido desde o começo, segundo Cida. Se ele tiver datas, nomes e o relato daquela noite, é mais uma peça que a família não consegue explicar."],
        ["p2", "Ou é a peça que entrega a Cida, se cair na mão errada. Por isso a gente pega, guarda e não comenta com ninguém, nem com quem parece amigo demais."],
        ["n", "No balcão, Lúcia levanta os olhos do caderno de hóspedes. Ela sorri um sorriso curto, daqueles que medem a roupa molhada e calculam de onde a pessoa veio."],
        ["npc6", "Vocês dois de novo, e nesse estado. Santa Bruma em noite de tempestade não costuma receber visita, a menos que a visita esteja procurando alguma coisa muito específica."],
        ["p2", "A gente só veio secar um pouco e tomar café, Lúcia. Mas se você viu movimento estranho na estrada do moinho, agora seria uma ótima hora para contar."]
      ],
      escolhas: [
        { texto: "Conversar com Lúcia sem revelar nada", para: "c6-pousada-lucia", custo:1 },
        { texto: "Subir direto ao quarto indicado por Cida", para: "c6-pousada-quarto", custo:0 }
      ]
    },
    "c6-pousada-lucia": {
      cena: "cena-2",
      falas: [
        ["npc6", "Movimento estranho é o que não falta hoje. Carro da mansão passou três vezes, Caio perguntou de vocês, e o prefeito ligou duas vezes sem deixar recado nenhum."],
        ["p1", "Caio perguntou da gente para você? Isso quer dizer que a família já ligou os pontos, ou está pescando para ver se alguém confirma o que eles temem."],
        ["npc6", "Eu não confirmei nada, porque não sei de nada, e pretendo continuar assim até amanhã. Mas se vocês forem fazer alguma loucura, façam longe da minha pousada."],
        ["p2", "Justo. Só mais uma coisa: se alguém perguntar, a gente tomou café, reclamou da chuva e foi embora. Nada de quarto, nada de diário, nada de torre."],
        ["npc6", "Diário? Eu não ouvi essa palavra. E, pelo seu bem, espero que ninguém mais ouça esta noite. A escada dos fundos está livre, mas o degrau do meio range."],
        ["n", "Lúcia volta ao caderno como se a conversa nunca tivesse existido. É o tipo de ajuda que Santa Bruma aprendeu a dar: sem olhar, sem assinar, sem poder ser cobrada depois."]
      ],
      escolhas: [
        { texto: "Subir ao quarto pelo fundo", para: "c6-pousada-quarto", custo:1 },
        { texto: "Voltar ao moinho e montar o plano", para: "c6-plano-provas", custo:1 }
      ]
    },
    "c6-pousada-quarto": {
      cena: "cena-2",
      falas: [
        ["n", "O quarto dos fundos guarda móveis cobertos com lençol e caixas de louça antiga. Atrás de um armário que ninguém move há anos, uma tábua solta esconde um embrulho de pano."],
        ["p2", "Aqui. Diário de capa dura, páginas amareladas, letra apertada de quem escrevia rápido e com medo de ser interrompida. A última data é da véspera do sumiço."],
        ["p1", "Ela escreveu sobre a escritura, sobre o confronto, sobre o medo de não voltar para casa. Isto não é prova de tribunal, mas é voz dela, datada, impossível de inventar agora."],
        ["n", "Entre as páginas, uma folha solta traz nomes e horários daquela noite, escritos com outra caneta, como se Helena tivesse voltado ao diário depois, já escondida, para completar."],
        ["p2", "Guarda junto do corpo, não na bolsa. Se a gente perder isso na chuva, perde a única coisa que ela escreveu quando ainda acreditava que voltaria para casa."],
        ["n", "Lá embaixo, a porta da pousada bate com o vento. Ou com alguém entrando. Os dois congelam, ouvindo, até o silêncio voltar e permitir a descida pela escada dos fundos."]
      ],
      escolhas: [
        { texto: "Guardar o diário e voltar ao plano", para: "c6-plano-provas", custo:1, pista: "diario" },
        { texto: "Guardar o diário e ir direto ao centro das buscas", para: "c6-hub", custo:1, pista: "diario" }
      ]
    },
    "c6-plano-provas": {
      cena: "cena-7",
      falas: [
        ["n", "De volta à torre, o mapa desenhado à mão cobre a mesa. Helena marca com o dedo o arquivo, a mansão e a praça, três pontos que a chuva separa e o relógio aproxima."],
        ["npc1", "Escritura original no arquivo. Gravação no escritório da mansão. Rafael na praça, se tiverem coragem de testar de que lado ele acorda amanhã. Não dá para fazer tudo sem custo."],
        ["p1", "Então a ordem importa. Se formos primeiro ao arquivo, a mansão pode acordar. Se formos primeiro à mansão, o arquivo pode ganhar vigia. E Rafael pode avisar todo mundo."],
        ["npc2", "Eu fico com ela e preparo roupa seca, comida e um caminho de fuga pelo barranco. Se ouvirem o sino fora de hora, é porque a coisa desandou de vez."],
        ["npc5", "Eu circulo pela estrada com a caixa de ferramentas. Se Caio aparecer rondando o moinho, eu atraso ele com conversa de relógio até vocês voltarem ou sumirem."],
        ["p2", "Combinado. A gente escolhe um caminho de cada vez, volta para cá entre um e outro, e decide com o que tiver na mão. Ninguém tenta ser herói sozinho esta noite."]
      ],
      escolhas: [
        { texto: "Decidir a ordem das buscas", para: "c6-hub", custo:0 },
        { texto: "Falar com Rafael antes de qualquer invasão", para: "c6-praca-ida", custo:0 }
      ]
    },
    "c6-hub": {
      cena: "cena-7",
      falas: [
        ["n", "A torre vira quartel-general improvisado: mapa na mesa, chuva no telhado, relógio contando o que resta até a meia-noite e Santa Bruma inteira, lá embaixo, sem saber de nada."],
        ["npc1", "Cada saída daqui é um risco e cada volta é um milagre pequeno. Não gastem os dois à toa. Se pegarem uma prova, tragam. Se não pegarem, voltem vivos."],
        ["p1", "Arquivo para a escritura, mansão para a gravação, praça para o Rafael. E quando o tempo apertar, a gente para de buscar e começa a agir com o que tiver."],
        ["p2", "Também dá para seguir sem tudo, se a família apertar o cerco. Prova perfeita que chega depois da assinatura não serve para nada além de enfeitar processo."],
        ["npc2", "Deus proteja vocês dois, que eu já gastei a cota de milagre desta vida escondendo gente nesta torre. Voltem antes do sino, pelo amor de tudo que é sagrado."],
        ["n", "Helena apaga a luz da janela alta. O esconderijo volta a ser só uma torre escura contra a tempestade, e a decisão, agora, está nas mãos de {p1} e {p2}."]
      ],
      escolhas: [
        { texto: "Ir ao arquivo buscar a escritura original", para: "c6-arquivo-ida", custo:1 },
        { texto: "Ir à mansão buscar a gravação", para: "c6-mansao-ida", custo:1 },
        { texto: "Ir à praça testar Rafael", para: "c6-praca-ida", custo:1 },
        { texto: "Parar de buscar e enfrentar o que vem", para: "c6-pressao", custo:1 }
      ]
    },
    "c6-arquivo-ida": {
      cena: "cena-4",
      falas: [
        ["n", "O arquivo municipal fica numa rua estreita atrás da praça, com a fachada lavada pela chuva e uma placa antiga que promete, sem cumprir, horário de funcionamento para o público."],
        ["p2", "Porta da frente trancada, janela do térreo com grade, e uma luz de vigia que acende e apaga no ritmo de televisão ligada em algum quarto dos fundos."],
        ["p1", "Tomás falou da porta dos fundos e da fechadura velha. Se a gente der a volta pelo beco, a chuva cobre o barulho, mas a lama guarda cada pegada nossa."],
        ["n", "No beco, caixas de papelão encharcadas escondem garrafas e um gato que foge sem fazer som. A porta dos fundos está encostada, com a fechadura brilhando de tão gasta."],
        ["p2", "Encostada não é aberta. Alguém passou por aqui hoje, ou alguém espera que a gente passe. Não sei qual das duas ideias me preocupa mais neste momento."],
        ["p1", "A gente entra devagar, sem luz forte, e vai direto aos livros de registro. Se o cofre estiver onde Helena disse, a escritura original está a poucos metros daqui."]
      ],
      escolhas: [
        { texto: "Entrar e procurar os livros de registro", para: "c6-arquivo-busca", custo:1 },
        { texto: "Observar o vigia antes de entrar", para: "c6-arquivo-vigia", custo:1 }
      ]
    },
    "c6-arquivo-vigia": {
      cena: "cena-4",
      falas: [
        ["n", "Pela fresta da janela dos fundos, vê-se um homem dormindo numa cadeira, com o rádio ligado baixo e um prato vazio no colo. O sono dele é pesado, mas não eterno."],
        ["p2", "Ele não parece vigia da família. Parece funcionário cansado que ficou preso pela tempestade e decidiu esperar a chuva passar do jeito mais honesto possível."],
        ["p1", "Melhor assim. A gente não precisa machucar ninguém nem amarrar ninguém. Só precisa passar sem acordar o homem e sem deixar o arquivo de cabeça para baixo."],
        ["n", "Um trovão sacode as janelas e o vigia se mexe, murmura alguma coisa e volta a roncar. {p1} segura a respiração até o rádio voltar a ser o som mais alto do prédio."],
        ["p2", "Se ele acordar, a gente diz que veio proteger os documentos da goteira. Mentira fraca, mas com a chuva que está caindo, talvez até ele queira acreditar."],
        ["p1", "Então vamos. Cofre antigo, atrás dos livros de registro, sem barulho e sem pressa burra. A escritura esperou doze anos; aguenta mais cinco minutos."]
      ],
      escolhas: [
        { texto: "Entrar sem acordar o vigia", para: "c6-arquivo-busca", custo:0 },
        { texto: "Desistir do arquivo e recuar", para: "c6-arquivo-fuga", custo:1 }
      ]
    },
    "c6-arquivo-busca": {
      cena: "cena-4",
      falas: [
        ["n", "Dentro, o arquivo cheira a papel velho, poeira molhada e remédio de traça. Prateleiras altas guardam caixas etiquetadas à mão, algumas com datas anteriores à própria cidade."],
        ["p2", "Livros de registro aqui, como ela disse. Atrás deles, a parede tem uma marca retangular mais clara, do tamanho exato de um cofre que alguém tentou esconder."],
        ["p1", "Empurra comigo, devagar. Se esse cofre ranger, o vigia acorda, a família acorda, e a nossa noite acaba antes da meia-noite do pior jeito possível."],
        ["n", "O cofre aparece: ferro escuro, maçaneta redonda, fechadura antiga que pede chave ou paciência. Na porta, riscos contam tentativas de quem já tentou abrir sem permissão."],
        ["p2", "A gente tem o que tem na bolsa e na cabeça. Chave certa abre rápido, mapa certo indica o truque, e força bruta abre barulho suficiente para acordar a rua."],
        ["p1", "Decide rápido, mas decide bem. Cada minuto aqui dentro é um minuto a menos na mansão, na praça e na frente da família quando a meia-noite chegar."]
      ],
      escolhas: [
        { texto: "Usar a chave antiga no cofre", para: "c6-arquivo-cofre", custo:1, exigePista: "chave" },
        { texto: "Seguir a indicação do mapa para o compartimento", para: "c6-arquivo-mapa", custo:1, exigePista: "mapa" },
        { texto: "Forçar a fechadura com ferramenta", para: "c6-arquivo-forcar", custo:0 },
        { texto: "Procurar outro jeito de abrir", para: "c6-arquivo-sem-chave", custo:1 }
      ]
    },
    "c6-arquivo-cofre": {
      cena: "cena-4",
      falas: [
        ["n", "A chave antiga entra na fechadura como se tivesse sido feita ontem. Um clique seco, um suspiro de ar preso por anos, e a porta do cofre se abre sem protestar."],
        ["p2", "Olha isto. Pastas amarradas com barbante, selos de cera quebrados e refeitos, e no fundo, um envelope grande com o nome da cidade escrito à mão."],
        ["p1", "Escritura comunal, original, com assinatura do avô dela, testemunhas, registro e selo. É real, {p2}. É o papel que a família passou doze anos fingindo que não existe."],
        ["n", "As mãos dos dois tremem, não de frio. Aquele envelope pesa mais que papel: pesa a praça, as casas, o arquivo, a vida inteira de gente que nunca soube."],
        ["p2", "Fotografa, guarda no peito, e fecha o cofre como estava. Se eles perceberem que sumiu antes da meia-noite, vão mudar o plano e a gente perde a vantagem."],
        ["p1", "Com isto na mão, Helena deixa de ser fantasma e vira herdeira. Agora a gente volta para a torre antes que o vigia acorde e a chuva conte onde estivemos."]
      ],
      escolhas: [
        { texto: "Guardar a escritura e voltar à torre", para: "c6-hub-volta", custo:1, pista: "escritura" },
        { texto: "Guardar a escritura e sair pelo beco", para: "c6-arquivo-fuga", custo:1, pista: "escritura" }
      ]
    },
    "c6-arquivo-mapa": {
      cena: "cena-4",
      falas: [
        ["n", "O mapa antigo marca, com um x quase apagado, o canto inferior do cofre, onde uma placa falsa esconde o mecanismo que os funcionários antigos usavam em emergência."],
        ["p1", "Aqui, atrás da placa. Não é fechadura, é trava de pressão. Quem desenhou este mapa conhecia o arquivo por dentro, muito antes de a família mandar em tudo."],
        ["p2", "Empurra devagar, sem forçar. Se a trava estiver enferrujada, o barulho acorda o vigia e a gente vira notícia antes de virar prova, o que não ajuda ninguém."],
        ["n", "A placa cede com um estalo pequeno, a porta do cofre se solta um centímetro, e o cheiro de papel guardado por décadas escapa como um segredo cansado."],
        ["p2", "Envelope grande, selo, escritura comunal original. Helena tinha razão em cada palavra. A terra nunca foi deles, e o original nunca saiu daqui."],
        ["p1", "Guarda, fotografa e fecha tudo. A gente não veio roubar a cidade: veio devolver a cidade para quem sempre foi dono dela, que é todo mundo."]
      ],
      escolhas: [
        { texto: "Guardar a escritura e voltar à torre", para: "c6-hub-volta", custo:0, pista: "escritura" },
        { texto: "Guardar a escritura e sair pelo beco", para: "c6-arquivo-fuga", custo:1, pista: "escritura" }
      ]
    },
    "c6-arquivo-forcar": {
      cena: "cena-4",
      falas: [
        ["n", "A ferramenta entra na fresta da fechadura e o ferro velho range alto demais. No quarto dos fundos, o rádio para, a cadeira range, e um silêncio perigoso toma o prédio."],
        ["p2", "Para, para agora. Se ele acordar e gritar, a rua inteira vem ver, e a família fica sabendo que a gente está atrás da escritura antes da meia-noite."],
        ["p1", "A fechadura não cedeu, mas entortou. Se alguém olhar amanhã, vai saber que tentaram. Hoje, o que importa é sair daqui sem ser visto e pensar em outro jeito."],
        ["n", "Passos arrastados se aproximam pelo corredor. {p1} e {p2} se escondem entre as prateleiras, segurando a respiração enquanto uma lanterna varre a sala sem pressa."],
        ["p2", "Ele está conferindo as janelas por causa da tempestade. Se a luz passar de novo, a gente aproveita a escuridão e some pelo beco antes que ele decida ligar para alguém."],
        ["p1", "Ou a gente espera ele voltar a dormir e tenta o jeito certo, sem força. A escritura continua ali dentro, e desistir agora entrega a cidade de bandeja."]
      ],
      escolhas: [
        { texto: "Esperar e procurar outro jeito de abrir", para: "c6-arquivo-sem-chave", custo:1 },
        { texto: "Fugir pelo beco antes de serem vistos", para: "c6-arquivo-fuga", custo:1 }
      ]
    },
    "c6-arquivo-sem-chave": {
      cena: "cena-4",
      falas: [
        ["n", "Sem chave e sem mapa, o cofre continua fechado, teimoso como a cidade inteira. A escritura está a um palmo de distância e, ao mesmo tempo, do outro lado do mundo."],
        ["p2", "A gente pode chamar Tomás. Ele conhece fechadura velha, mecanismo de relógio e, pelo visto, metade dos segredos de Santa Bruma. Se alguém abre isto, é ele."],
        ["p1", "Chamar Tomás expõe ele. Se a família pegar o homem aqui dentro, com a gente, a história vira invasão e ele vira culpado antes de Helena aparecer."],
        ["n", "Lá fora, a chuva aperta e um carro passa devagar pela rua do arquivo, com o farol apagado. Os dois se abaixam atrás das prateleiras até o motor sumir na esquina."],
        ["p2", "Carro de farol apagado em noite de tempestade não é passeio. Eles estão rondando. Ou a gente resolve o cofre agora, ou volta para a torre e muda a ordem do plano."],
        ["p1", "Então decide: risco com Tomás, ou recuo inteligente. O que a gente não pode é ficar parado aqui dentro esperando a meia-noite decidir pela gente."]
      ],
      escolhas: [
        { texto: "Chamar Tomás para abrir o cofre", para: "c6-arquivo-ajuda", custo:1 },
        { texto: "Recuar e voltar à torre", para: "c6-arquivo-fuga", custo:1 }
      ]
    },
    "c6-arquivo-ajuda": {
      cena: "cena-4",
      falas: [
        ["n", "Tomás entra pelo beco como quem entra em casa, com a caixa de ferramentas e a calma de quem já abriu coisa pior em noite mais escura que esta."],
        ["npc5", "Cofre antigo não gosta de força, gosta de paciência. Igual a relógio, igual a gente teimosa, igual a esta cidade inteira, se vocês querem saber a verdade."],
        ["p2", "Tomás, se pegarem você aqui, a família destrói sua vida antes do amanhecer. A gente sabe o que estamos pedindo, e sabe que não temos direito de pedir."],
        ["npc5", "Direito vocês não têm, mas necessidade têm. Eu escondi aquela menina por doze anos. Não vou deixar um cofre enferrujado estragar tudo na última noite."],
        ["n", "Os dedos dele trabalham na fechadura com uma delicadeza absurda, ouvindo cliques que mais ninguém ouviria. Então a porta se abre, e o envelope aparece no fundo."],
        ["p1", "Escritura original, selo, assinatura, tudo. Tomás, você acabou de devolver Santa Bruma para Santa Bruma. Agora some daqui antes que o carro volte."]
      ],
      escolhas: [
        { texto: "Guardar a escritura e voltar à torre", para: "c6-hub-volta", custo:1, pista: "escritura" },
        { texto: "Guardar a escritura e sair pelo beco", para: "c6-arquivo-fuga", custo:0, pista: "escritura" }
      ]
    },
    "c6-arquivo-fuga": {
      cena: "cena-1",
      falas: [
        ["n", "O beco atrás do arquivo virou um rio estreito. {p1} e {p2} atravessam com água no tornozelo, segurando o que trouxeram junto ao peito, sem olhar para trás."],
        ["p2", "Se o carro de farol apagado voltar, a gente entra no vão da padaria e espera. Correr em rua alagada só serve para cair, machucar e fazer barulho."],
        ["p1", "A cidade está vazia de um jeito errado. Nem cachorro late. É como se Santa Bruma inteira soubesse que esta noite alguma coisa vai quebrar de vez."],
        ["n", "Na esquina da praça, uma luz acende na prefeitura e apaga em seguida. Rafael, talvez. Ou alguém da família conferindo se o caminho da venda continua livre."],
        ["p2", "A gente volta para a torre, conta o que deu certo e o que deu errado, e decide o próximo passo com a cabeça fria, ou o mais fria que a chuva permite."],
        ["p1", "E se o tempo tiver apertado demais, a gente para de buscar e enfrenta. Prova nenhuma vale se a assinatura acontecer enquanto estamos escondidos num beco."]
      ],
      escolhas: [
        { texto: "Voltar à torre e reavaliar", para: "c6-hub-volta", custo:0 },
        { texto: "Voltar direto ao plano das buscas", para: "c6-hub", custo:1 }
      ]
    },
    "c6-mansao-ida": {
      cena: "cena-6",
      falas: [
        ["n", "A mansão dos Vasconcellos ocupa o alto da rua principal, com muro, portão e janelas que a tempestade lava sem conseguir limpar o que acontece lá dentro."],
        ["p1", "Luz no escritório, luz na sala, carro esperando com motor desligado. Eles não estão dormindo: estão contando as horas para a assinatura como quem conta dinheiro."],
        ["p2", "A gravação fica no escritório, segundo Helena. Gaveta, cofre pequeno, arquivo pessoal: algum lugar onde eles guardam o que pode destruir os outros e a si mesmos."],
        ["n", "Pelo jardim lateral, as árvores balançam e escondem a cerca baixa que Tomás mencionou. Do outro lado, um cachorro velho dorme sob a varanda, surdo de idade e de chuva."],
        ["p1", "Entrar na casa da família na noite da venda é o tipo de ideia que, contada amanhã, parece loucura. Hoje, parece o único caminho que sobrou para a verdade."],
        ["p2", "Então a gente entra quieto, pega a gravação e sai sem deixar rastro. Se alguém acordar, a gente corre. Se Caio aparecer, a gente se separa e se encontra na torre."]
      ],
      escolhas: [
        { texto: "Entrar pelo jardim lateral", para: "c6-mansao-jardim", custo:1 },
        { texto: "Procurar a porta de serviço dos fundos", para: "c6-mansao-entrada", custo:1 }
      ]
    },
    "c6-mansao-jardim": {
      cena: "cena-6",
      falas: [
        ["n", "O jardim cheira a terra molhada e flor esmagada pela chuva. {p1} e {p2} avançam entre arbustos, com a roupa encharcada e os olhos fixos na janela do escritório."],
        ["p2", "A janela está entreaberta para o ar entrar. Gente poderosa tem esse defeito: acha que muro alto dispensa fechadura, e que ninguém teria coragem de pular."],
        ["p1", "Coragem a gente tem de sobra esta noite. O que falta é sorte, e sorte, em Santa Bruma, costuma estar do lado de quem tem sobrenome e advogado."],
        ["n", "Uma sombra passa atrás da cortina da sala. Não é Caio, pelo tamanho. Pode ser Lúcia, pode ser alguém da família conferindo o relógio pela décima vez."],
        ["p2", "Se for Lúcia, talvez ela olhe para o outro lado, como fez na pousada. Se for da família, a gente vira invasor e a gravação vira detalhe menor."],
        ["p1", "Decide: janela do escritório agora, ou contornar até a porta de serviço e torcer para a cozinha estar vazia nesta hora da noite."]
      ],
      escolhas: [
        { texto: "Entrar pela janela do escritório", para: "c6-mansao-escritorio", custo:1 },
        { texto: "Contornar até a porta de serviço", para: "c6-mansao-entrada", custo:1 }
      ]
    },
    "c6-mansao-entrada": {
      cena: "cena-6",
      falas: [
        ["n", "A porta de serviço abre para uma cozinha enorme e escura, com panelas penduradas e o resto de um jantar que ninguém teve apetite para terminar direito."],
        ["p2", "Casa de gente rica em noite de crime tem esse cheiro: comida cara esfriando e conversa baixa atrás de porta fechada. O escritório fica no fim do corredor."],
        ["p1", "Passa rente à parede, sem tocar nos quadros. Se um cair, a casa inteira acorda, e a gente explica invasão para quem forjou escritura e enterrou gente viva."],
        ["n", "Do andar de cima vem o som de uma cadeira arrastando e uma voz abafada, irritada, falando de horário, de comprador e de não aceitar atraso de ninguém."],
        ["p2", "Eles estão nervosos. Ótimo sinal: quem tem certeza do plano não fica repetindo o horário. A meia-noite pesa para eles também, só que de outro jeito."],
        ["p1", "Escritório à frente, sala ao lado, escada atrás. Escolhe o caminho e não volta atrás, porque corredor de mansão não é lugar para indecisão."]
      ],
      escolhas: [
        { texto: "Ir direto ao escritório", para: "c6-mansao-escritorio", custo:1 },
        { texto: "Escutar quem está acordado na sala", para: "c6-mansao-lucia", custo:1 },
        { texto: "Recuar antes de serem descobertos", para: "c6-mansao-saida", custo:0 }
      ]
    },
    "c6-mansao-escritorio": {
      cena: "cena-6",
      falas: [
        ["n", "O escritório é todo madeira escura, couro e papel importante. Na mesa, contratos alinhados esperam assinatura, com caneta ao lado, como instrumento de cirurgia."],
        ["p2", "Não toca nos contratos ainda. Se mexerem neles antes da hora, eles percebem. A gravação primeiro: gaveta, cofre pequeno, caixa de documentos pessoais."],
        ["p1", "Aqui, gaveta do fundo, com chave na fechadura. Gente que esconde crime grande costuma descuidar do crime pequeno, porque acha que ninguém chega tão perto."],
        ["n", "Dentro da gaveta, entre passaportes e recibos, um gravador antigo e um cartão de memória dentro de um envelope sem nome. O coração dos dois dispara junto."],
        ["p2", "É isto. Tem que ser isto. Voz deles, falando da falsificação, da venda, de Helena. A gente pega, fotografa a gaveta e sai sem deixar a casa perceber."],
        ["p1", "Guarda junto do peito, igual à escritura. Se perdermos isto na fuga, perdemos a confissão que nenhum advogado consegue explicar com sorriso e papel timbrado."]
      ],
      escolhas: [
        { texto: "Guardar a gravação e sair da mansão", para: "c6-mansao-saida", custo:1, pista: "gravacao" },
        { texto: "Guardar a gravação e verificar a sala", para: "c6-mansao-lucia", custo:1, pista: "gravacao" }
      ]
    },
    "c6-mansao-lucia": {
      cena: "cena-6",
      falas: [
        ["n", "Na sala ao lado, Lúcia recolhe copos de uma mesa onde ninguém bebeu até o fim. Ela vê os dois na sombra do corredor e, por um segundo, ninguém respira."],
        ["npc6", "Vocês têm noção do que acontece se pegarem vocês aqui dentro? Eu trabalho nesta casa há anos e nunca vi eles com tanto medo de uma assinatura."],
        ["p1", "Lúcia, a gente não veio roubar prata nem dinheiro. Veio buscar a verdade sobre uma mulher que a cidade enterrou sem corpo. Você sabe de quem eu estou falando."],
        ["npc6", "Eu sei de muita coisa que não posso provar e de pouca coisa que posso dizer. Mas esta noite, se eu gritar, a cidade morre. Se eu calar, talvez viva."],
        ["p2", "Então cala só mais um pouco, e amanhã você decide o que fazer com a consciência. A gente sai pelo fundo e ninguém precisa saber que você viu."],
        ["npc6", "Sai pela cozinha, agora. Caio volta em dez minutos e ele não tem a minha paciência. E, pelo amor de Deus, não voltem para esta casa depois de hoje."]
      ],
      escolhas: [
        { texto: "Sair pela cozinha, como ela indicou", para: "c6-mansao-saida", custo:0 },
        { texto: "Voltar ao escritório antes de sair", para: "c6-mansao-escritorio", custo:2 }
      ]
    },
    "c6-mansao-saida": {
      cena: "cena-1",
      falas: [
        ["n", "A rua em frente à mansão está vazia, lavada e brilhante de chuva. {p1} e {p2} descem colados ao muro, com o coração ainda batendo no ritmo da casa."],
        ["p2", "Se Caio voltar agora, a gente entra no beco da farmácia e espera. Se o carro da família sair, a gente se abaixa atrás dos carros estacionados e reza."],
        ["p1", "A gente entrou na casa deles, na noite deles, e saiu com o que eles escondiam. Amanhã isso vira história. Hoje, ainda vira alvo, então vamos andar."],
        ["n", "Um farol varre a esquina e os dois congelam atrás de uma caçamba. O carro passa devagar, sem placa visível na chuva, e some em direção à praça."],
        ["p2", "Eles estão circulando, conferindo a cidade antes da assinatura. Cada volta que dão é um recado: a meia-noite está chegando e ninguém pode atrapalhar."],
        ["p1", "Então a gente volta para a torre, junta o que tem e decide. Se o cerco apertar, a gente para de buscar e começa a enfrentar, com prova ou sem ela."]
      ],
      escolhas: [
        { texto: "Voltar à torre e reavaliar", para: "c6-hub-volta", custo:1 },
        { texto: "Seguir para o confronto que se aproxima", para: "c6-pressao", custo:1 }
      ]
    },
    "c6-praca-ida": {
      cena: "cena-3",
      falas: [
        ["n", "A praça de Santa Bruma está alagada até o meio da canela nos pontos baixos, com as barracas da festa cobertas por lona e o coreto pingando no escuro."],
        ["p2", "É aqui que eles querem assinar, ou aqui que vão anunciar amanhã como se fosse progresso. A praça que era de todo mundo, vendida na frente de todo mundo."],
        ["p1", "Rafael está perto da prefeitura, com guarda-chuva e telefone na mão. Prefeito em noite de tempestade, fiscalizando o quê, exatamente, se a cidade inteira dorme?"],
        ["n", "Ele olha para a rua do arquivo, depois para a estrada do moinho, como quem espera notícia de dois lugares ao mesmo tempo e teme as duas igualmente."],
        ["p2", "Homem dividido tem esse jeito: corpo num lugar, consciência em outro, e a coragem sempre atrasada alguns minutos em relação à necessidade do momento."],
        ["p1", "A gente pode observar mais um pouco ou ir de frente. Com Rafael, pelo que Helena disse, covardia farejada vira desculpa para ele continuar em cima do muro."]
      ],
      escolhas: [
        { texto: "Ir de frente falar com Rafael", para: "c6-rafael-confronto", custo:0 },
        { texto: "Observar Rafael antes de abordar", para: "c6-praca-observa", custo:1 }
      ]
    },
    "c6-praca-observa": {
      cena: "cena-3",
      falas: [
        ["n", "Escondidos sob a marquise da padaria, {p1} e {p2} veem Rafael atender uma ligação, ouvir em silêncio e desligar sem dizer quase nada, com a mão tremendo."],
        ["p2", "Ele não está comemorando venda nenhuma. Está com medo. Medo da família, medo da cidade, medo de uma mulher que ele amou e abandonou quando importava."],
        ["p1", "Ex-noivo, prefeito, assinatura em metade dos papéis. Se ele cair para o nosso lado, a venda perde cobertura. Se cair para o deles, a gente perde a praça."],
        ["n", "Rafael olha para a torre do relógio, distante e escura contra a tempestade. Ele olha por tempo demais para ser casual, como quem sabe o que mora lá em cima."],
        ["p2", "Ele sabe, ou desconfia há anos e escolheu não saber direito. Isso é o pior tipo de covardia: a que se disfarça de dúvida para poder dormir."],
        ["p1", "Então a gente vai lá e tira ele de cima do muro, para um lado ou para o outro. Muro, esta noite, é o lugar mais perigoso de Santa Bruma."]
      ],
      escolhas: [
        { texto: "Abordar Rafael agora", para: "c6-rafael-confronto", custo:1 },
        { texto: "Voltar à torre sem falar com ele", para: "c6-hub-volta", custo:1 }
      ]
    },
    "c6-rafael-confronto": {
      cena: "cena-3",
      falas: [
        ["p1", "Rafael. A gente precisa conversar sobre a venda da meia-noite, sobre a escritura forjada e sobre uma mulher que você conheceu melhor do que qualquer um nesta cidade."],
        ["npc3", "Vocês não deviam estar na rua com essa tempestade. Voltem para a pousada, durmam, e deixem a prefeitura cuidar dos assuntos da prefeitura, por favor."],
        ["p2", "Assunto da prefeitura é a praça alagada, não a praça vendida. A gente sabe da terra comunal, Rafael. Sabe que o original existe e que a cópia deles é falsa."],
        ["npc3", "Vocês sabem de boato, de papel velho, de história que a cidade conta quando bebe. Não sabem o que é governar com essa família respirando no seu pescoço."],
        ["p1", "Então conta. Conta o que é, conta o que você assinou, conta o que você sabia quando Helena sumiu e você escolheu continuar prefeito em vez de procurar."],
        ["n", "Rafael fecha o guarda-chuva, como se a chuva fosse castigo merecido. Pela primeira vez, o prefeito parece só um homem molhado, encurralado pela própria história."]
      ],
      escolhas: [
        { texto: "Dizer que a delegada já confia em vocês", para: "c6-rafael-ajuda", custo:1, exigeFlag: "confiou-delegada" },
        { texto: "Mostrar que vocês deduziram a verdade sozinhos", para: "c6-rafael-ajuda", custo:0, exigeFlag: "deducao-certa" },
        { texto: "Confrontar Rafael sem rodeios", para: "c6-rafael-recusa", custo:1 },
        { texto: "Recuar e voltar à torre", para: "c6-hub-volta", custo:0 }
      ]
    },
    "c6-rafael-ajuda": {
      cena: "cena-3",
      falas: [
        ["npc3", "Se até a delegada entrou nisso, ou se vocês chegaram tão longe sozinhos, então não adianta mais fingir que amanhã vai ser um dia normal em Santa Bruma."],
        ["p2", "Não vai. Amanhã ou a cidade acorda dona de si, ou acorda vendida. Você escolhe de que lado acorda junto, Rafael, mas escolhe agora, não depois da assinatura."],
        ["npc3", "Eu assinei papel que não devia, calei quando devia gritar e deixei Helena virar fantasma porque fantasma não cobra promessa de casamento nem de coragem."],
        ["p1", "Então paga a dívida do jeito que dá: ajuda a gente a chegar à meia-noite com prova, com testemunha e com a praça cheia de gente acordada."],
        ["n", "Rafael tira do bolso interno uma carta antiga, amarelada, guardada como quem guarda culpa em papel. Ele entrega sem olhar, com a mão ainda tremendo de chuva e de vergonha."],
        ["npc3", "Ela me escreveu antes de sumir. Eu nunca mostrei para ninguém. Se ela estiver viva, digam que eu guardei. Se não estiver, digam que eu tentei tarde demais."]
      ],
      escolhas: [
        { texto: "Guardar a carta e decidir o próximo passo com Rafael", para: "c6-rafael-escolha", custo:1, pista: "carta" },
        { texto: "Guardar a carta e voltar à torre", para: "c6-hub-volta", custo:0, pista: "carta" }
      ]
    },
    "c6-rafael-escolha": {
      cena: "cena-3",
      falas: [
        ["npc3", "Eu posso atrasar a família na prefeitura, posso mandar abrir a praça, posso ligar para a delegada e fingir que sempre estive do lado certo da história."],
        ["p1", "Não finge, Rafael. A cidade não precisa de prefeito herói inventado na última hora. Precisa de um homem que finalmente diga a verdade na frente de todo mundo."],
        ["p2", "Usa o que você tem: chave da prefeitura, acesso ao arquivo, voz na praça. Cada minuto que você atrasar eles é um minuto a mais para a prova chegar."],
        ["npc3", "Então vão. Busquem o que falta, tragam Helena se ela aceitar descer, e me deixem com a parte que é minha: encarar a família que me fez prefeito."],
        ["n", "Ele volta para a prefeitura com o guarda-chuva fechado, molhando de propósito, como quem começa a pagar uma dívida antiga com a própria pele exposta à chuva."],
        ["p2", "Não sei se confio nele, mas sei que ele finalmente escolheu um lado. Agora a gente precisa fazer a nossa parte antes que o medo mude ele de ideia."]
      ],
      escolhas: [
        { texto: "Voltar à torre com a notícia", para: "c6-hub-volta", custo:1 },
        { texto: "Ir ao arquivo com a cobertura de Rafael", para: "c6-arquivo-ida", custo:1 },
        { texto: "Ir à mansão com a cobertura de Rafael", para: "c6-mansao-ida", custo:2 }
      ]
    },
    "c6-rafael-recusa": {
      cena: "cena-3",
      falas: [
        ["npc3", "Vocês não têm prova, não têm testemunha, não têm nada além de coragem e roupa molhada. Contra essa família, coragem sem papel vira só mais um boato."],
        ["p1", "E você tem papel, tem cargo, tem voz, e usa tudo para continuar em cima do muro. Helena merecia mais que isso, Rafael. Santa Bruma merecia mais que isso."],
        ["npc3", "Não fala o nome dela como se conhecesse. Vocês chegaram agora. Eu vivi doze anos com a ausência dela e com a presença deles, todos os dias, sem folga."],
        ["p2", "Viveu confortável, prefeito. Ausência dela, presença deles e salário no fim do mês. Desculpa se a gente não chora pela sua parte difícil da história."],
        ["n", "Rafael abre a boca, fecha, e olha para a torre escura outra vez. O que quer que ele saiba, o medo ainda fala mais alto que a culpa, pelo menos por enquanto."],
        ["p1", "Então a gente faz sem você. Mas quando a verdade aparecer na praça, não tenta pegar carona nela. Quem fica no muro não merece descer aplaudido."]
      ],
      escolhas: [
        { texto: "Voltar à torre e seguir sem Rafael", para: "c6-hub-volta", custo:0 },
        { texto: "Seguir para o confronto que se aproxima", para: "c6-pressao", custo:1 }
      ]
    },
    "c6-hub-volta": {
      cena: "cena-7",
      falas: [
        ["n", "A volta à torre é sempre mais curta e mais longa ao mesmo tempo: curta porque o caminho já é conhecido, longa porque cada degrau cobra o que a noite já custou."],
        ["npc1", "Voltaram. Isso já é notícia boa nesta cidade. Agora conta sem enfeite: o que vocês trouxeram na mão, o que ficou para trás e quem viu vocês no caminho."],
        ["p2", "A gente conta tudo, mas rápido. O relógio não parou enquanto estávamos fora, e a família também não. Cada decisão agora precisa caber no tempo que resta."],
        ["npc2", "Roupa seca aqui, café quente aqui, e juízo, pelo amor de Deus, juízo. Não adianta salvar a cidade e morrer de pneumonia ou de teimosia no caminho."],
        ["p1", "Se ainda falta prova, a gente busca. Se o cerco apertou, a gente enfrenta. O que não dá é fingir que a meia-noite vai esperar a gente se organizar."],
        ["n", "Helena olha o mapa, olha a janela, olha os dois. A mulher que passou doze anos escondida está aprendendo, em uma noite, a voltar a ser pessoa pública."]
      ],
      escolhas: [
        { texto: "Continuar as buscas pelas provas", para: "c6-hub", custo:1 },
        { texto: "Parar de buscar e enfrentar a pressão", para: "c6-pressao", custo:1 }
      ]
    },
    "c6-pressao": {
      cena: "cena-5",
      falas: [
        ["n", "Um motor sobe a estrada do moinho sem farol, devagar demais para ser acaso. Tomás faz o sinal combinado da janela, e o quarto da torre inteiro congela."],
        ["npc5", "Caio, e mais um carro atrás. Eles não vieram conversar sobre relógio. Vieram conferir se o fantasma da cidade aprendeu a acender luz em noite de tempestade."],
        ["npc2", "Meu Deus, eles sabem. Ou desconfiam o bastante para subir aqui antes da meia-noite e garantir que ninguém atrapalhe a assinatura deles na praça."],
        ["npc1", "Então acabou o esconderijo, de um jeito ou de outro. Se eu ficar, eles me pegam. Se eu descer, a cidade me vê. Prefiro ser vista viva a ser apagada quieta."],
        ["p1", "A gente ganha tempo na porta, foge pelo barranco ou encara Caio de frente. Mas decide agora, porque motor sem farol em estrada de lama não espera reunião."],
        ["p2", "Helena, pega o que importa e nada além disso. Papel, medalhão, vida. O resto a gente busca depois, se houver depois para esta cidade e para nós."]
      ],
      escolhas: [
        { texto: "Encarar Caio na entrada do moinho", para: "c6-emboscada", custo:0 },
        { texto: "Fugir pelo barranco na tempestade", para: "c6-fuga-tempestade", custo:1 },
        { texto: "Ganhar tempo negociando na porta", para: "c6-negociar-porta", custo:1 }
      ]
    },
    "c6-negociar-porta": {
      cena: "cena-5",
      falas: [
        ["p2", "Caio, a gente sabe que você está aí fora. Se veio por causa da venda, volta para a mansão e diz que o moinho está vazio, como sempre esteve."],
        ["npc7", "Vazio não acende luz, não deixa pegada e não faz prefeito tremer na praça. Abre a porta e conversa como gente, antes que eu precise abrir do meu jeito."],
        ["p1", "Conversar como gente é justamente o que a sua família não fez por doze anos. Então escuta daí mesmo: a meia-noite de vocês não vai ser como planejaram."],
        ["n", "Do lado de dentro, Cida e Tomás tiram Helena pela passagem dos fundos, sem barulho, enquanto {p1} e {p2} mantêm a voz firme na porta como quem segura uma represa."],
        ["npc7", "Vocês não sabem com quem estão mexendo. Essa cidade tem dono, tem papel, tem comprador esperando. Fantasma nenhum vai mudar isso na última hora."],
        ["p2", "Então volta para o dono, para o papel e para o comprador, e avisa que fantasma aprendeu a falar. A gente se vê na praça, Caio, com a cidade acordada."]
      ],
      escolhas: [
        { texto: "Aproveitar o tempo ganho e fugir", para: "c6-fuga-tempestade", custo:0 },
        { texto: "Abrir a porta e encarar Caio", para: "c6-emboscada", custo:1 }
      ]
    },
    "c6-emboscada": {
      cena: "cena-5",
      falas: [
        ["n", "A porta do moinho se abre para a chuva e para Caio, encharcado, com dois homens atrás e a certeza de quem sempre resolveu problema da família no escuro."],
        ["npc7", "Vocês dois de novo. A família pediu para eu ser educado, mas educação tem limite quando gente de fora começa a cavar o que a cidade já enterrou."],
        ["p1", "A cidade não enterrou nada, Caio. Vocês enterraram uma mulher viva no papel e venderam a terra de todo mundo por cima da cova inventada dela."],
        ["npc7", "Cuidado com a língua. Papel assinado vale mais que grito em porta de moinho, e à meia-noite o papel final vai estar assinado, com ou sem vocês."],
        ["p2", "Então por que você está aqui, na chuva, antes da meia-noite? Quem tem certeza não manda capanga conferir fantasma. Vocês estão com medo, e medo entrega."],
        ["n", "Um trovão corta a conversa e, no clarão, Caio vê movimento atrás do moinho. Tarde demais para ele entender, cedo o bastante para os dois aproveitarem e correrem."]
      ],
      escolhas: [
        { texto: "Correr pelo barranco com Helena", para: "c6-fuga-tempestade", custo:1 },
        { texto: "Dispersar e se encontrar na torre", para: "c6-esconderijo-novo", custo:2 }
      ]
    },
    "c6-fuga-tempestade": {
      cena: "cena-1",
      falas: [
        ["n", "O barranco atrás do moinho vira escorregador de lama. Helena desce com a prática de quem ensaiou a fuga em silêncio por anos, e os outros descem como podem."],
        ["npc1", "Por aqui, entre as pedras, onde a água não leva. Cida, segura minha mão. Tomás, apaga qualquer luz. Se eles perderem a gente agora, ganhamos a praça."],
        ["p2", "Eu não acredito que a gente está fugindo de capanga em noite de tempestade com uma morta viva e a prova de uma cidade inteira no bolso do casaco."],
        ["p1", "Acredita e corre. Se a gente parar para achar absurdo, Caio alcança, a família assina e amanhã o absurdo vira cerca, placa e estacionamento na praça."],
        ["n", "Lá em cima, vozes gritam ordens que a chuva dissolve. Um farol varre o barranco, passa por eles sem ver e segue para a estrada errada, graças à tempestade."],
        ["npc2", "Deus é grande e a chuva é maior ainda esta noite. Agora para a rua de baixo, onde a delegada pode ver a gente antes que eles vejam de novo."]
      ],
      escolhas: [
        { texto: "Procurar a delegada na rua de baixo", para: "c6-rua-ajuda", custo:0 },
        { texto: "Voltar escondidos para a torre", para: "c6-esconderijo-novo", custo:1 }
      ]
    },
    "c6-rua-ajuda": {
      cena: "cena-1",
      falas: [
        ["n", "Na rua de baixo, uma viatura está parada com o giroflex desligado, como quem também espera a meia-noite sem saber exatamente de que lado vai estar."],
        ["npc4", "Vocês dois, de novo, no meio da tempestade e no meio de confusão. Um dia eu vou entender por que Santa Bruma resolve tudo na pior noite do ano."],
        ["p1", "Delegada Ramos, a gente precisa que a senhora veja uma coisa antes de decidir qualquer coisa. Não é boato, não é papel: é uma pessoa que a cidade enterrou."],
        ["n", "Helena sai da sombra da marquise, molhada, viva, com o rosto que a delegada conhece de foto antiga e de processo arquivado há doze anos sem solução."],
        ["npc4", "Meu Deus. Eu li seu nome em relatório, em certidão, em missa de sétimo dia. Você está viva, e eu tenho um problema enorme nas mãos agora."],
        ["npc1", "Problema é o nome que dão para a verdade quando ela chega fora de hora, delegada. A venda é à meia-noite. A senhora decide se a lei chega antes ou depois."]
      ],
      escolhas: [
        { texto: "Pedir proteção até a meia-noite", para: "c6-esconderijo-novo", custo:1 },
        { texto: "Ir direto decidir a estratégia", para: "c6-helena-decisao", custo:1 }
      ]
    },
    "c6-esconderijo-novo": {
      cena: "cena-7",
      falas: [
        ["n", "De volta à torre, com a porta reforçada e a luz apagada, o grupo respira pela primeira vez desde o motor sem farol. Lá fora, a tempestade continua, mas muda o tom."],
        ["npc5", "Caio perdeu a gente no barranco, mas não vai perder duas vezes. Se voltarem, voltam com mais gente e menos paciência. O esconderijo acabou, Helena."],
        ["npc1", "Eu sei. Doze anos cabem numa sacola, afinal. Papel, roupa, medalhão e a certeza de que não volto para cá do mesmo jeito que entrei naquela primeira noite."],
        ["npc2", "Você volta para a cidade, minha filha, ou a gente foge para longe e deixa essa gente vender até a alma. Eu fico do seu lado em qualquer uma das duas."],
        ["p2", "A decisão é sua, Helena, mas o relógio é de todo mundo. Praça, fuga ou negociação: cada caminho cobra um preço, e a meia-noite não aceita parcelamento."],
        ["p1", "A gente trouxe prova, trouxe testemunha, trouxe a verdade até a porta. Agora falta escolher como a verdade entra na cidade: gritando, fugindo ou sentando à mesa."]
      ],
      escolhas: [
        { texto: "Ouvir a decisão de Helena", para: "c6-helena-decisao", custo:1 },
        { texto: "Ir direto à escolha de estratégia", para: "c6-estrategia", custo:0 }
      ]
    },
    "c6-helena-decisao": {
      cena: "cena-7",
      falas: [
        ["npc1", "Eu passei doze anos imaginando este momento e, em todas as versões, eu era mais corajosa, mais jovem e menos molhada. A vida real tem senso de humor péssimo."],
        ["p2", "Você não precisa ser heroína de discurso, Helena. Precisa ser você, viva, na frente de quem acreditou na sua morte. Isso já é maior que qualquer discurso."],
        ["npc1", "Se eu for à praça, eles tentam me calar na frente de todos. Se eu fugir, salvo minha vida e perco a cidade. Se eu negociar, talvez salve os dois e perca a alma."],
        ["p1", "Nenhum caminho é limpo. A gente escolhe o que dá para defender amanhã de manhã, olhando no espelho e olhando para Santa Bruma sem baixar a cabeça."],
        ["npc2", "Eu escondi você para viver, não para vencer. Mas se vencer for o jeito de viver daqui para frente, então que seja, com Deus e com a cidade inteira olhando."],
        ["n", "O relógio da torre range e avança mais um palmo. A meia-noite, que parecia distante no começo da noite, agora respira no pescoço de todo mundo dentro daquele quarto."]
      ],
      escolhas: [
        { texto: "Escolher a estratégia para a meia-noite", para: "c6-estrategia", custo:1 },
        { texto: "Ter uma última conversa antes de decidir", para: "c6-conversa-final", custo:0 }
      ]
    },
    "c6-conversa-final": {
      cena: "cena-7",
      falas: [
        ["p2", "Antes de decidir, me diz uma coisa: se tudo der certo, o que você faz amanhã de manhã, quando Santa Bruma acordar e você não for mais fantasma?"],
        ["npc1", "Tomo café na praça, com o sol na cara, e deixo todo mundo olhar. Depois choro, provavelmente. Depois começo a cobrar, com calma, cada ano que me tiraram."],
        ["p1", "E se der errado? Se a família assinar, se a cidade duvidar, se a gente tiver que sair daqui correndo com a prova debaixo do braço e a chuva atrás?"],
        ["npc1", "Aí eu continuo viva, que já é a derrota maior deles. Morta no papel eu não volto a ser. O resto, a gente briga na justiça, na rua, onde precisar."],
        ["npc5", "Então está decidido o essencial: ninguém volta para o esconderijo. Agora falta só o como, e o como, nesta cidade, sempre foi a parte que separa coragem de loucura."],
        ["n", "Helena olha para {p1} e {p2} com uma gratidão sem enfeite, daquelas que não cabem em discurso. Depois olha o mapa, a praça, a estrada e a mansão, e respira fundo."]
      ],
      escolhas: [
        { texto: "Escolher a estratégia agora", para: "c6-estrategia", custo:1 },
        { texto: "Confirmar que ninguém volta a se esconder", para: "c6-estrategia", custo:0 }
      ]
    },
    "c6-estrategia": {
      cena: "cena-7",
      falas: [
        ["n", "O mapa volta para o centro da mesa, agora com três caminhos desenhados a lápis: a praça cheia, a estrada de fuga e a porta da mansão, onde a família espera o comprador."],
        ["npc1", "Praça é verdade na frente de todos, com risco de confusão. Fuga é vida salva e cidade entregue. Negociar é sentar com quem me enterrou e cobrar preço alto."],
        ["p1", "Cada caminho usa o que a gente conseguiu esta noite de um jeito diferente: prova, gravação, testemunha, Rafael, delegada, tempo. Não existe escolha sem perda."],
        ["p2", "Então a gente escolhe a perda que consegue carregar. E escolhe junto, sem deixar Helena sozinha na decisão que vai marcar o resto da vida dela."],
        ["npc2", "Eu preparo o que for preciso: gente na praça, carro na estrada ou café forte para negociar com demônio. Só não me peçam para esconder ela de novo."],
        ["n", "Lá fora, o sino da igreja bate uma vez, fora de hora, talvez pelo vento, talvez por mão humana. Todos olham para o relógio. Falta pouco. Muito pouco."]
      ],
      escolhas: [
        { texto: "Estratégia da praça: revelar tudo em público", para: "c6-plano-praca", custo:1, flag: "estrategia-praca" },
        { texto: "Estratégia da fuga: salvar Helena e a prova", para: "c6-plano-fuga", custo:1, flag: "estrategia-fuga" },
        { texto: "Estratégia de negociar: confrontar a família à mesa", para: "c6-plano-negociar", custo:1, flag: "estrategia-negociar" }
      ]
    },
    "c6-plano-praca": {
      cena: "cena-3",
      falas: [
        ["npc1", "Praça, então. Se a cidade foi vendida em silêncio, ela vai ser salva em voz alta, com todo mundo molhado, acordado e olhando para a minha cara."],
        ["p1", "A gente chama gente pela pousada, pela igreja, pelas casas da rua principal. Sem multidão, eles chamam de loucura. Com multidão, eles chamam advogado."],
        ["p2", "Helena entra pelo coreto, com a prova na mão e a delegada por perto. Rafael, se tiver coragem, abre a prefeitura e confirma que a venda é fraude."],
        ["npc2", "Eu bato de porta em porta como fazia para festa de santo. Quem me deve favor, paga esta noite acordando. Quem não deve, acorda por curiosidade mesmo."],
        ["npc5", "Eu cuido do sino e da luz da praça. Quando Helena aparecer, quero todo mundo vendo ao mesmo tempo, para ninguém dizer depois que foi imaginação."],
        ["n", "O plano da praça nasce ali, entre mapa molhado e café requentado: verdade pública, testemunha viva e o relógio marcando a meia-noite na frente de todos."]
      ],
      escolhas: [
        { texto: "Preparar a praça para a revelação", para: "c6-preparacao-praca", custo:1 },
        { texto: "Ir direto para a meia-noite", para: "c6-meia-noite", custo:0 }
      ]
    },
    "c6-plano-fuga": {
      cena: "cena-1",
      falas: [
        ["npc1", "Fuga, então. Não porque eu tenha medo de aparecer, mas porque morta de verdade eu não salvo ninguém, e viva, com a prova, eu volto com a lei do meu lado."],
        ["p1", "A gente sai pela estrada de baixo, com Helena escondida no carro de Tomás, prova e gravação separadas, para uma perda não significar a perda de tudo."],
        ["p2", "Cida fica e espalha a notícia aos poucos, sem entregar o caminho. Rafael e a delegada seguram a família na praça enquanto a gente ganha distância."],
        ["npc5", "Conheço cada buraco dessa estrada e cada atalho que a chuva não apagou. Se Caio seguir, segue poeira molhada e lanterna apagada até a divisa do município."],
        ["npc2", "Eu escondi ela doze anos para viver. Se fugir for viver mais um pouco até a verdade poder andar sozinha, então foge, minha filha, e volta grande."],
        ["n", "O plano da fuga não tem discurso bonito, mas tem lógica de sobrevivente: salvar a testemunha, salvar a prova e transformar a meia-noite deles em começo de processo."]
      ],
      escolhas: [
        { texto: "Preparar a fuga pela estrada", para: "c6-preparacao-fuga", custo:1 },
        { texto: "Ir direto para a meia-noite", para: "c6-meia-noite", custo:1 }
      ]
    },
    "c6-plano-negociar": {
      cena: "cena-6",
      falas: [
        ["npc1", "Negociar, então. Eu sento à mesa da família que me enterrou, olho nos olhos de cada um e mostro que a meia-noite deles pode virar escândalo ou acordo."],
        ["p1", "A gente entra com prova, com gravação ou com a ameaça das duas, e exige: venda cancelada, terra devolvida, nome de Helena limpo na frente da cidade."],
        ["p2", "Sem grito, sem multidão, sem fuga. Só a verdade colocada sobre a mesa, entre a caneta da assinatura e a mão de quem achava que fantasma não negocia."],
        ["npc2", "Negociar com demônio exige testemunha e saída aberta. Eu fico na porta, Tomás no carro, e ninguém assina nada sem ler em voz alta, tintim por tintim."],
        ["npc5", "Se eles tentarem fechar a porta, eu faço barulho de sino, de buzina e de escândalo até a rua inteira acordar. Mansão nenhuma aguenta vizinho curioso."],
        ["n", "O plano de negociar é o mais frio dos três e talvez o mais perigoso: entrar na casa do inimigo, na hora dele, e sair de lá com a cidade de volta."]
      ],
      escolhas: [
        { texto: "Preparar a negociação na mansão", para: "c6-preparacao-negociar", custo:1 },
        { texto: "Ir direto para a meia-noite", para: "c6-meia-noite", custo:0 }
      ]
    },
    "c6-preparacao-praca": {
      cena: "cena-3",
      falas: [
        ["n", "A praça começa a acordar aos poucos: uma janela, depois outra, guarda-chuvas surgindo nas portas, gente de pijama e casaco perguntando se é enchente ou festa."],
        ["npc2", "Não é enchente nem festa, é a cidade chamando. Venham para o coreto, tragam lanterna, e não acreditem em nada até verem com os próprios olhos."],
        ["p2", "Helena espera na sombra do coreto, com a mão tremendo e a cabeça erguida. Doze anos de esconderijo terminam a poucos passos de distância, sob chuva fina."],
        ["p1", "Quando o relógio marcar meia-noite, a gente mostra tudo: pessoa, prova, verdade. Se a família tentar assinar no escuro, vai assinar na frente de todos."],
        ["npc5", "Luz da praça pronta, sino pronto, caminho livre. Só falta a coragem coletiva chegar, e ela vem vindo de guarda-chuva em guarda-chuva pela rua alagada."],
        ["n", "Rafael aparece na porta da prefeitura, pálido, e não manda ninguém embora. É pouco, mas nesta noite, pouco já é uma forma de começo para Santa Bruma."]
      ],
      escolhas: [
        { texto: "Esperar a meia-noite na praça", para: "c6-meia-noite", custo:1 },
        { texto: "Chamar mais gente antes da meia-noite", para: "c6-meia-noite", custo:0 }
      ]
    },
    "c6-preparacao-fuga": {
      cena: "cena-1",
      falas: [
        ["n", "O carro de Tomás espera na rua de baixo, com o motor quente e os faróis apagados. Dentro, cobertor, água, roupa seca e espaço para uma mulher voltar a existir."],
        ["npc5", "Prova com um, gravação com outro, Helena no meio. Se pararem a gente, ninguém carrega tudo, e ninguém entrega tudo de uma vez para mão errada."],
        ["p1", "A gente sai quando o sino bater, aproveitando o barulho e a confusão da praça. Caio vai olhar para a multidão enquanto a estrada leva a verdade para longe."],
        ["p2", "Fugir não é desistir, Helena. É trocar a praça de hoje pelo tribunal de amanhã, com você viva para contar e a cidade inteira sabendo por que fugiu."],
        ["npc1", "Eu sei. Só dói deixar Santa Bruma de novo, mesmo sabendo que é para voltar. Doze anos escondida e a primeira viagem é outra fuga, que ironia."],
        ["npc2", "Viaja, minha filha, e volta pelo portão da frente, com papel na mão e nome limpo. Eu cuido da cidade até lá, como cuidei de você até aqui."]
      ],
      escolhas: [
        { texto: "Esperar o sino para partir", para: "c6-meia-noite", custo:1 },
        { texto: "Partir antes, sem esperar o sino", para: "c6-meia-noite", custo:1 }
      ]
    },
    "c6-preparacao-negociar": {
      cena: "cena-6",
      falas: [
        ["n", "A mansão está toda acesa agora, com carros na frente e vozes atrás das janelas. O comprador deve estar a caminho, e a família ensaia o sorriso da assinatura."],
        ["p1", "A gente entra pela porta da frente desta vez, sem jardim, sem janela, sem vergonha. Quem tem a verdade na mão não precisa pedir licença para existir."],
        ["p2", "Helena no meio, prova guardada, saída combinada. Se eles gritarem, a rua ouve. Se calarem, a gente fala. Se ameaçarem, a delegada fica sabendo."],
        ["npc1", "Eu conheço cada cômodo desta casa e cada mentira que contaram nela. Entrar de novo, viva, vai ser a primeira verdade que essas paredes ouvem em anos."],
        ["npc5", "Carro pronto, sino pronto, buzina pronta. Se a negociação virar armadilha, eu transformo a rua da mansão na praça mais barulhenta de Santa Bruma."],
        ["npc2", "Vai com Deus, minha filha, e volta com a cidade. Eu fico aqui fora rezando e contando os minutos, como contei os anos, só que agora com esperança."]
      ],
      escolhas: [
        { texto: "Esperar a meia-noite diante da mansão", para: "c6-meia-noite", custo:0 },
        { texto: "Bater na porta antes da meia-noite", para: "c6-meia-noite", custo:1 }
      ]
    },
    "c6-meia-noite": {
      cena: "cena-7",
      falas: [
        ["n", "O relógio da torre começa a bater, pesado, lento, como se cada badalada precisasse atravessar doze anos de silêncio antes de chegar à cidade lá embaixo."],
        ["p2", "É agora. Não tem mais busca, não tem mais esconderijo, não tem mais depois a gente resolve. A meia-noite chegou e trouxe todo mundo para o mesmo lugar."],
        ["p1", "Helena, olha para mim. Você não está sozinha desta vez. Aconteça o que acontecer nos próximos minutos, a sua morte inventada termina aqui, esta noite."],
        ["npc1", "Então vamos. Se eu tremer, segura minha mão. Se eu calar, fala por mim. Se eu cair, levanta a prova e continua, porque Santa Bruma não pode esperar outro fantasma."],
        ["n", "Lá embaixo, luzes se acendem, vozes se levantam e um carro para onde não devia parar. A família percebe, tarde demais, que a noite saiu do roteiro deles."],
        ["npc2", "Deus proteja vocês, que eu já fiz a minha parte escondendo. Agora é a vez da cidade inteira fazer a dela, acordada, molhada e de olhos bem abertos."]
      ],
      escolhas: [
        { texto: "Avançar com a escritura original na mão", para: "c6-gancho", custo:1, exigePista: "escritura" },
        { texto: "Avançar com a gravação pronta para tocar", para: "c6-gancho", custo:1, exigePista: "gravacao" },
        { texto: "Avançar só com Helena, viva, ao lado de vocês", para: "c6-gancho", custo:1 },
        { texto: "Avançar sem olhar para trás", para: "c6-gancho", custo:0 }
      ]
    },
    "c6-gancho": {
      cena: "cena-7",
      falas: [
        ["n", "A última badalada ainda ecoa quando as portas se abrem, as luzes se acendem e Santa Bruma inteira entende, ao mesmo tempo, que alguma coisa enorme está acontecendo."],
        ["p1", "Segura firme. A partir daqui, cada palavra conta, cada prova conta, cada pessoa acordada conta. A família não vai entregar a cidade sem lutar."],
        ["p2", "Então que lutem na frente de todo mundo, com Helena viva olhando para eles. Chega de papel escondido, de nome apagado, de medo decidindo pela cidade."],
        ["npc1", "Eu voltei. Não sei ainda como esta noite termina, mas sei como ela começa: comigo de pé, com meu nome na boca e com vocês dois ao meu lado."],
        ["n", "Do outro lado da praça, da estrada e da porta da mansão, os Vasconcellos percebem a presença que enterraram há doze anos e, pela primeira vez, recuam."],
        ["n", "A tempestade diminui por um instante, como se a própria noite quisesse escutar. E então, antes do amanhecer, Santa Bruma prende a respiração para o capítulo final."]
      ],
      escolhas: [
        { texto: "Enfrentar a meia-noite de frente", para: "c7-inicio", custo:1 },
        { texto: "Proteger Helena e avançar juntos", para: "c7-inicio", custo:1 },
        { texto: "Mostrar a verdade para Santa Bruma", para: "c7-inicio", custo:1 }
      ]
    }
  }
};
