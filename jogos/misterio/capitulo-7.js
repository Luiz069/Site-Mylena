window.MISTERIO_CAPITULOS = window.MISTERIO_CAPITULOS || {};
window.MISTERIO_CAPITULOS[7] = {
  numero: 7,
  titulo: "Antes da meia-noite",
  inicio: "c7-inicio",
  nos: {
    "c7-inicio": {
      cena: "cena-1",
      falas: [
        ["n", "Santa Bruma respirava devagar demais para uma cidade prestes a mudar de dono. Nas ruas de pedra, as janelas estavam acesas atrás das cortinas, mas quase ninguém ousava aparecer nas soleiras."],
        ["p1", "{p2}, olha para a praça. Eles montaram tudo como se fosse uma festa. Mesas, cadeiras, uma faixa nova... Só faltou chamarem isso de comemoração."],
        ["p2", "É exatamente isso que eles querem que pareça, {p1}. Se amanhã alguém perguntar, vão dizer que a cidade inteira estava lá, que ninguém reclamou, que foi tudo limpo e bonito."],
        ["n", "Ao longe, sob as luzes amareladas, a família Vasconcellos recebia cumprimentos com sorrisos treinados."],
        ["p1", "Então é agora. Seja qual for o plano, a gente não pode mais adiar. Helena está viva, a escritura verdadeira existiu, e eles sabem que a gente sabe."],
        ["p2", "E é por isso que eles estão com medo, mesmo fingindo que não. Vamos fazer do jeito que combinamos. E, aconteça o que acontecer, a gente não se separa. Combinado?"],
        ["n", "Vocês apertaram as mãos no escuro da esquina, sem promessas grandiosas, apenas com aquela certeza silenciosa que só aparece quando duas pessoas já atravessaram perigo demais juntas para fingir coragem sozinhas."]
      ],
      escolhas: [
        { texto: "Seguir o plano: ir direto para a praça e enfrentar os Vasconcellos em público", para: "c7-praca-chegada", custo:0, exigeFlag: "estrategia-praca" },
        { texto: "Seguir o plano: preparar a fuga e tirar Helena da cidade antes da assinatura", para: "c7-fuga-chegada", custo:0, exigeFlag: "estrategia-fuga" },
        { texto: "Seguir o plano: procurar os Vasconcellos e negociar antes que assinem", para: "c7-negociar-chegada", custo:1, exigeFlag: "estrategia-negociar" },
        { texto: "Avançar com cuidado, observando a cidade antes de decidir o confronto", para: "c7-padrao-chegada", custo:1 }
      ]
    },
    "c7-praca-chegada": {
      cena: "cena-3",
      falas: [
        ["n", "Vocês entraram na praça pelo lado da fonte, onde a sombra das árvores ainda protegia quem não queria ser visto de imediato."],
        ["npc6", "Vocês vieram mesmo. Eu achei que, depois de tudo, iam pensar duas vezes. Olhem bem: metade dessa gente está aqui porque foi chamada, a outra metade porque está com medo de ficar em casa e acordar sem nada."],
        ["p1", "Lúcia, quem está perto da mesa dos documentos?"],
        ["npc6", "Os Vasconcellos, dois advogados de fora e um tabelião que chegou hoje de manhã e já parece arrependido de ter vindo. A Delegada Ramos está do outro lado, fingindo que só veio manter a ordem. Mas ela não tira os olhos da mesa."],
        ["n", "O relógio da torre marcava vinte e três horas e quarenta e dois minutos."],
        ["p2", "Se a gente subir lá agora, não tem volta. Eles vão tentar nos calar na frente de todo mundo."],
        ["p1", "É justamente por isso que tem que ser na frente de todo mundo. No escuro, eles sempre ganharam. Hoje a gente acende a luz."]
      ],
      escolhas: [
        { texto: "Misturar-se à multidão e ouvir o que a cidade está dizendo", para: "c7-praca-multidao", custo:0 },
        { texto: "Ir direto ao palco improvisado, diante da mesa da assinatura", para: "c7-praca-palco", custo:1 },
        { texto: "Subir discretamente até a torre para ver a praça inteira de cima", para: "c7-torre-sino", custo:1 },
        { texto: "Procurar Helena antes de aparecer em público", para: "c7-helena-aparece", custo:1 }
      ]
    },
    "c7-fuga-chegada": {
      cena: "cena-1",
      falas: [
        ["n", "O plano de fuga começava longe das luzes da praça, numa rua estreita onde as casas antigas quase se tocavam e o cheiro de lenha se misturava ao de terra molhada."],
        ["p2", "O carro está do outro lado do moinho, certo? Se a estrada principal estiver vigiada, a gente corta pela trilha do rio."],
        ["p1", "Está. Tanque cheio, documentos separados, e a Cida deixou uma muda de roupa e comida na pousada. O problema é atravessar a cidade sem que os capangas deles percebam quem está com a gente."],
        ["npc2", "Vocês dois têm cara de quem não dorme há uma semana. Escutem: o Tomás foi visto perto do moinho há pouco, e ele não estava sozinho. Se forem por lá, vão com os olhos bem abertos e sem fazer barulho."],
        ["n", "Cida falava baixo, com as mãos torcendo o avental, mas havia uma firmeza nova na voz dela, a firmeza de quem finalmente decidiu de que lado da própria história queria ficar."],
        ["p1", "Obrigado por tudo, Cida. Se der errado, você nunca viu a gente esta noite. Entendido?"],
        ["npc2", "Entendido nada. Se der errado, eu conto tudo para quem quiser ouvir. Cansei de enterrar segredo dos outros, meu filho. Cansei."]
      ],
      escolhas: [
        { texto: "Atravessar as ruas laterais em direção à saída da cidade", para: "c7-fuga-rua", custo:1 },
        { texto: "Verificar o moinho antes de levar Helena até lá", para: "c7-moinho-emboscada-prep", custo:0 },
        { texto: "Buscar Helena e confirmar que ela está pronta para partir", para: "c7-helena-aparece", custo:1 }
      ]
    },
    "c7-negociar-chegada": {
      cena: "cena-6",
      falas: [
        ["n", "A mansão dos Vasconcellos ficava no ponto mais alto da rua principal, com as janelas acesas e o portão entreaberto, como uma boca que sorri mostrando os dentes."],
        ["p2", "Eles aceitaram conversar rápido demais, {p1}. Isso me preocupa. Quem está prestes a ganhar tudo não para para ouvir ninguém, a não ser que queira ganhar tempo."],
        ["p1", "Ou a não ser que esteja com medo do que a gente tem. Eles não sabem exatamente o que a gente encontrou. Esse é o nosso trunfo: a dúvida."],
        ["npc7", "Olha só quem resolveu aparecer. Meu pai disse que vocês viriam. Ele sempre acerta essas coisas, sabe? Entrem, mas deixem os celulares aqui fora. Conversa de família não precisa de plateia."],
        ["n", "Caio sorria com a boca, mas não com os olhos. Havia nele um cansaço que o dinheiro da família nunca conseguira disfarçar, e por um instante vocês se perguntaram quanto daquela história ele realmente conhecia e quanto apenas repetia por lealdade ou por medo."],
        ["p2", "Celular nenhum fica aqui fora, Caio. Se a conversa é honesta, ela aguenta ser ouvida."],
        ["npc7", "Como quiserem. Mas depois não digam que eu não avisei: dentro desta casa, quem faz as regras não somos nós três."]
      ],
      escolhas: [
        { texto: "Entrar e sentar-se à mesa de negociação", para: "c7-negociacao-mesa", custo:1 },
        { texto: "Recuar e ir para a praça, onde haverá testemunhas", para: "c7-praca-palco", custo:1 },
        { texto: "Falar com Helena antes de encarar os Vasconcellos", para: "c7-helena-aparece", custo:0 }
      ]
    },
    "c7-padrao-chegada": {
      cena: "cena-1",
      falas: [
        ["n", "Sem um plano fechado, vocês fizeram o que Santa Bruma inteira parecia fazer naquela noite: avançaram devagar, medindo cada esquina, escutando cada janela."],
        ["p1", "A praça está cheia, a mansão está acesa e o moinho está escuro demais. Qualquer caminho que a gente escolher, eles já pensaram nele antes."],
        ["p2", "Então a gente escolhe o caminho que eles menos querem: aquele em que a verdade aparece na frente de testemunhas. Mas primeiro eu quero saber onde a Helena está e quem está do nosso lado de verdade."],
        ["n", "Uma bicicleta passou sem farol, um sino pequeno tocou dentro de alguma casa, e ao longe o alto-falante da praça testou o som com um chiado que fez todo mundo estremecer."],
        ["p1", "Decide comigo, então. Praça, negociação ou fuga. Mas decide agora, porque o relógio não vai esperar a gente criar coragem."],
        ["p2", "Coragem a gente já tem, {p1}. O que falta é não desperdiçar ela no lugar errado."]
      ],
      escolhas: [
        { texto: "Ir para a praça e misturar-se à multidão", para: "c7-praca-multidao", custo:0 },
        { texto: "Procurar os Vasconcellos para negociar", para: "c7-negociacao-mesa", custo:1 },
        { texto: "Preparar uma rota de fuga pelas ruas laterais", para: "c7-fuga-rua", custo:1 },
        { texto: "Procurar Helena antes de qualquer movimento", para: "c7-helena-aparece", custo:1 }
      ]
    },
    "c7-praca-multidao": {
      cena: "cena-3",
      falas: [
        ["n", "No meio da multidão, as conversas eram fragmentos: uma vizinha jurava que o pai dela tinha assinado um papel em branco anos atrás; um rapaz dizia que a terra da praça sempre fora de todos; uma senhora repetia, baixinho, o nome de Helena como quem reza e como quem acusa ao mesmo tempo."],
        ["npc2", "Vocês estão ouvindo? O povo não está aqui para aplaudir, não. Está aqui para ver se alguém tem coragem de dizer em voz alta o que todo mundo sussurra na cozinha."],
        ["p2", "Cida, se a gente falar, você confirma o que viu na pousada naquela época?"],
        ["npc2", "Confirmo. Com nome, sobrenome e endereço. Chega de deixar os Vasconcellos contarem a história sozinhos. Eu vi a Helena viva depois do dia em que disseram que ela tinha morrido, e não vou levar isso para o túmulo."],
        ["n", "Algumas cabeças se viraram. Um homem tirou o chapéu, como se estivesse numa igreja."],
        ["p1", "Então a gente não está sozinho. Só precisava alguém começar."],
        ["npc2", "Pois comecem logo, antes que o sino comece por vocês."]
      ],
      escolhas: [
        { texto: "Subir ao palco e pedir a palavra diante de todos", para: "c7-praca-palco", custo:0 },
        { texto: "Pedir que Cida conte o que sabe, ali mesmo", para: "c7-cida-testemunha", custo:1 },
        { texto: "Observar quem, na multidão, parece estar vigiando vocês", para: "c7-acusacao-escolha", custo:1 }
      ]
    },
    "c7-praca-palco": {
      cena: "cena-3",
      falas: [
        ["n", "O palco era só um tablado de madeira com uma faixa azul e duas caixas de som, mas naquela noite ele parecia o centro do mundo."],
        ["npc6", "Boa noite, Santa Bruma. Sei que muita gente veio achando que hoje era só uma formalidade. Mas formalidade nenhuma deveria precisar de segurança na porta e de pressa no relógio."],
        ["n", "Lúcia falava ao microfone com a voz firme de quem ensaiou aquele discurso no espelho e mesmo assim tremia por dentro."],
        ["p1", "É a nossa deixa, {p2}. Se a gente tem prova, é agora que ela precisa aparecer. Se não tem, é agora que a gente descobre o preço de falar só com a verdade na boca."],
        ["p2", "Então vamos. E olha para mim antes de subir: seja o que for que aconteça lá em cima, eu estou do seu lado, não atrás de você."],
        ["n", "A multidão abriu caminho sem que ninguém pedisse. Havia medo naquele silêncio, mas havia também uma expectativa antiga, quase infantil, de que enfim alguém dissesse as palavras certas na hora certa e a cidade pudesse voltar a ser de quem nela vivia."]
      ],
      escolhas: [
        { texto: "Apresentar a escritura verdadeira diante da praça inteira", para: "c7-provas-escritura", custo:1, exigePista: "escritura" },
        { texto: "Tocar a gravação no alto-falante da praça", para: "c7-provas-gravacao", custo:0, exigePista: "gravacao" },
        { texto: "Encarar os Vasconcellos e exigir que parem a assinatura", para: "c7-confronto-vasconcellos", custo:1 },
        { texto: "Falar mesmo sem provas nas mãos, só com o que vocês sabem", para: "c7-sem-provas", custo:1 },
        { texto: "Ganhar tempo enquanto o relógio se aproxima da meia-noite", para: "c7-relogio-2355", custo:1 }
      ]
    },
    "c7-torre-sino": {
      cena: "cena-7",
      falas: [
        ["n", "A escada da torre era estreita, cheirava a poeira e a madeira antiga, e cada degrau rangia como se denunciasse vocês para a cidade inteira."],
        ["p2", "Daqui dá para ver tudo. Olha: tem gente posicionada nas três saídas da praça. E aquele carro preto, perto do arquivo, não estava aí antes."],
        ["p1", "Eles fecharam a cidade como quem fecha uma armadilha. Se a assinatura acontecer, ninguém sai daqui esta noite sem ser visto."],
        ["n", "O sino pendia sobre vocês, enorme e silencioso, com a corda balançando de leve no vento que entrava pelas aberturas da torre."],
        ["p2", "Se o sino tocar e a gente não tiver feito nada, acabou, {p1}. Eles assinam, registram e amanhã a terra já tem outro dono no papel."],
        ["p1", "Então a gente desce e faz alguma coisa. Ou usa esta torre do nosso jeito, para todo mundo ouvir."]
      ],
      escolhas: [
        { texto: "Descer correndo para a praça antes da última badalada", para: "c7-relogio-2355", custo:0 },
        { texto: "Usar a torre como rota de fuga pelos telhados baixos", para: "c7-fuga-torre", custo:0 },
        { texto: "Amplificar a gravação a partir da torre, para a cidade ouvir", para: "c7-provas-gravacao", custo:1, exigePista: "gravacao" },
        { texto: "Mostrar o mapa antigo e as marcações da terra comunal", para: "c7-provas-objetos", custo:1, exigePista: "mapa" }
      ]
    },
    "c7-moinho-emboscada-prep": {
      cena: "cena-5",
      falas: [
        ["n", "O moinho velho ficava onde o rio fazia a curva e a cidade acabava de repente, como se Santa Bruma tivesse sido interrompida no meio de uma frase."],
        ["npc3", "Não cheguem mais perto. Eu segui o Tomás até aqui e contei pelo menos três homens lá dentro. Eles não estão guardando o moinho, estão esperando alguém. E esse alguém são vocês."],
        ["p1", "Rafael, você tem certeza? Se a gente mudar a rota agora, perde o carro e perde tempo."],
        ["npc3", "Tenho certeza do que vi. E tem mais: levaram galões para dentro. Galões, {p1}. Ninguém guarda galão em moinho velho à meia-noite por boa intenção."],
        ["n", "O cheiro chegou antes da compreensão: combustível, misturado ao odor de madeira úmida e de rio."],
        ["p2", "Eles prepararam o final da história para a gente aqui. Então a gente não entra no capítulo que eles escreveram."],
        ["npc3", "Eu conheço um caminho pelo leito seco. É feio, é escorregadio, mas sai do outro lado sem passar pela porta. Vocês decidem, e decidem rápido."]
      ],
      escolhas: [
        { texto: "Contornar o moinho pela trilha do rio com Rafael", para: "c7-rafael-ajuda", custo:1 },
        { texto: "Recuar e tentar a fuga pelas ruas da cidade", para: "c7-fuga-rua", custo:0 },
        { texto: "Entrar mesmo assim, para descobrir o que prepararam", para: "c7-tomas-armadilha", custo:2 }
      ]
    },
    "c7-helena-aparece": {
      cena: "cena-2",
      falas: [
        ["n", "Helena esperava no quarto dos fundos da pousada, sentada numa cadeira de palhinha, com um xale sobre os ombros e as mãos muito quietas no colo."],
        ["npc1", "Vocês voltaram. Eu passei o dia achando que iam embora, que iam concluir que uma velha escondida não vale o risco. Não vou mentir: parte de mim torcia para que fossem. Viver escondida cansa, mas aparecer também assusta."],
        ["p2", "Helena, se a senhora aparecer na praça, a mentira deles desmorona. Ninguém assina venda de terra comunal com a dona viva olhando."],
        ["npc1", "Dona, não. Guardadora, talvez. Aquela terra nunca foi minha sozinha, e é exatamente isso que eles nunca entenderam. Era de todos, por isso não podia ser vendida por ninguém. Nem por mim."],
        ["n", "Ela se levantou devagar, apoiando-se na parede, e naquele gesto simples havia mais coragem do que em todos os discursos preparados para a praça."],
        ["p1", "A senhora não precisa carregar isso sozinha outra vez. A gente entra junto, fala junto e sai junto."],
        ["npc1", "Então vamos. Mas me prometam uma coisa: se eu tremer, vocês não me escondem. Eu já fui escondida tempo demais."]
      ],
      escolhas: [
        { texto: "Levar Helena para depor diante da praça", para: "c7-helena-depoe", custo:1 },
        { texto: "Mostrar a certidão que prova que Helena nunca morreu no papel certo", para: "c7-provas-certidao-foto", custo:1, exigePista: "certidao" },
        { texto: "Mostrar a foto antiga de Helena com os fundadores da terra comunal", para: "c7-provas-certidao-foto", custo:0, exigePista: "foto" },
        { texto: "Levar Helena para negociar, cara a cara com os Vasconcellos", para: "c7-negociacao-mesa", custo:1 },
        { texto: "Esconder Helena e ir sozinhos ao confronto", para: "c7-acusacao-escolha", custo:0 }
      ]
    },
    "c7-provas-escritura": {
      cena: "cena-3",
      falas: [
        ["n", "A escritura verdadeira pesava pouco na mão e muito na história. O papel amarelado, com o selo antigo e as assinaturas dos fundadores, dizia em letra caprichada aquilo que Santa Bruma sempre soubera e os Vasconcellos sempre negaram: a terra da praça, do moinho e das margens do rio era comunal, inalienável, guardada por gerações para quem nela vivesse."],
        ["p1", "Leiam. Não acreditem em mim, acreditem no papel que eles tentaram enterrar. Aqui está escrito, com firma reconhecida e testemunha: esta terra não tem dono único. Nunca teve."],
        ["n", "Um murmúrio atravessou a praça como vento em plantação. O tabelião pegou o documento com as duas mãos, ajustou os óculos e leu a primeira página em silêncio, depois a segunda, e a cor foi saindo do rosto dele a cada linha."],
        ["npc4", "Ninguém toca nesse documento. Ninguém sai da praça. Eu sou a Delegada Ramos e, a partir deste momento, esta assinatura está suspensa até que esse papel seja conferido por quem de direito."],
        ["p2", "Vocês ouviram? Suspensa. Não é amanhã, não é depois. É agora, na frente de todo mundo."],
        ["n", "A caneta dourada continuou sobre a mesa, inútil como um enfeite de festa depois que a festa acaba."]
      ],
      escolhas: [
        { texto: "Entregar a escritura à Delegada Ramos, diante das câmeras", para: "c7-delegada-chega", custo:0 },
        { texto: "Ler a escritura em voz alta, do começo ao fim", para: "c7-multidao-reage", custo:1 },
        { texto: "Exigir que os Vasconcellos respondam ali mesmo", para: "c7-confronto-vasconcellos", custo:0 }
      ]
    },
    "c7-provas-gravacao": {
      cena: "cena-3",
      falas: [
        ["n", "A gravação começou com um chiado e depois veio a voz, inconfundível, falando com a calma de quem acredita que ninguém importante está ouvindo."],
        ["npc6", "Aumenta o som. Aumenta, que a praça inteira precisa ouvir isso. Não é fofoca, não é boato. É a voz deles, dizendo com todas as letras o que fizeram."],
        ["n", "Ninguém filmava mais por curiosidade; filmavam como quem guarda uma prova. Na mesa dos documentos, os advogados de fora começaram a guardar as próprias pastas com uma pressa que denunciava tudo, e o tabelião deu um passo para trás, afastando-se dos papéis como se eles tivessem pegado fogo."],
        ["p2", "Vocês podem negar a gente. Podem dizer que somos forasteiros, que não entendemos a cidade. Mas não podem negar a própria voz."],
        ["npc7", "Isso foi tirado de contexto. Vocês não sabem do que estavam falando, não sabem o que aconteceu antes, não sabem..."],
        ["p1", "Então explica, Caio. Explica para a praça inteira, com o microfone aberto. A gente tem tempo. Quem não tem mais tempo são vocês."],
        ["n", "O silêncio que se seguiu foi o som mais alto da noite. Caio olhou para o pai, o pai olhou para a mesa, e ninguém encontrou a frase que, durante tantos anos, sempre estivera pronta na ponta da língua daquela família."]
      ],
      escolhas: [
        { texto: "Repetir a gravação e deixar a multidão reagir", para: "c7-multidao-reage", custo:1 },
        { texto: "Entregar a gravação à Delegada Ramos", para: "c7-delegada-chega", custo:0 },
        { texto: "Pressionar Caio a contar o resto em público", para: "c7-acusacao-certa", custo:1 }
      ]
    },
    "c7-provas-certidao-foto": {
      cena: "cena-3",
      falas: [
        ["n", "Havia provas que gritavam e provas que apenas existiam, quietas, esperando alguém ter coragem de mostrá-las."],
        ["p2", "Se Helena morreu na data que eles dizem, como é que ela assinou, testemunhou e foi vista depois? A conta não fecha porque a conta foi inventada."],
        ["npc2", "Eu vi. Eu servi café para ela, eu ouvi a voz dela, eu guardei a mala dela quando ela precisou sumir. Morto não pede café com pouco açúcar, gente. Morto não chora na cozinha da pousada."],
        ["n", "Uma risada nervosa escapou de alguém na multidão e morreu depressa, porque todo mundo entendeu o tamanho daquilo."],
        ["p1", "Não é só um papel. É uma pessoa. E ela está viva para dizer isso com a própria boca, se vocês deixarem."],
        ["npc4", "Deixem. Quem tentar impedir testemunha de falar vai se explicar comigo, e eu não estou de bom humor esta noite."]
      ],
      escolhas: [
        { texto: "Chamar Helena para depor diante de todos", para: "c7-helena-depoe", custo:1 },
        { texto: "Entregar os documentos à Delegada Ramos", para: "c7-delegada-chega", custo:0 },
        { texto: "Pedir que Cida confirme o que viu, em público", para: "c7-cida-testemunha", custo:1 }
      ]
    },
    "c7-provas-carta-diario": {
      cena: "cena-3",
      falas: [
        ["n", "As palavras escritas à mão têm um peso que nenhum documento oficial consegue imitar."],
        ["p1", "Ela escreveu tudo. Cada visita, cada proposta, cada ameaça. Não é a nossa palavra contra a deles. É a palavra dela, escrita na época, quando ninguém imaginava que um dia isso seria lido numa praça."],
        ["npc6", "Lê a parte da assinatura. Lê devagar, para ninguém dizer depois que não entendeu."],
        ["n", "{p2} leu. Leu sobre a noite em que ofereceram uma fortuna pela assinatura de Helena, sobre o dia em que disseram que ela estava doente demais para decidir e sobre a manhã em que o nome dela apareceu numa certidão que ela nunca vira."],
        ["npc2", "Eu guardei essas páginas como quem guarda foto de família. Sabia que um dia elas iam precisar falar, porque a gente, sozinha, não tinha força para gritar."],
        ["p2", "Pois hoje elas falam, Cida. E a cidade inteira está ouvindo."]
      ],
      escolhas: [
        { texto: "Deixar a multidão absorver o que foi lido", para: "c7-multidao-reage", custo:0 },
        { texto: "Pedir o depoimento de Cida para confirmar as páginas", para: "c7-cida-testemunha", custo:1 },
        { texto: "Confrontar os Vasconcellos com as datas da carta", para: "c7-confronto-vasconcellos", custo:1 }
      ]
    },
    "c7-provas-objetos": {
      cena: "cena-4",
      falas: [
        ["n", "Nem toda prova é um papel. Às vezes é um medalhão gasto pelo tempo, uma chave que abre uma porta que disseram não existir, um mapa desenhado à mão com os limites antigos da terra ou um registro de arquivo com a página arrancada exatamente onde a verdade deveria estar."],
        ["p2", "Este medalhão era da Helena. Esta chave abre o arquivo morto. Este mapa mostra os limites que eles apagaram. E este registro mostra a página que falta. Juntem as peças, que a história aparece inteira."],
        ["npc3", "Eu trabalhei no arquivo e vi o buraco no livro. Página arrancada não some sozinha, não. Alguém entrou lá com chave, com tempo e com ordem de cima."],
        ["n", "Rafael falava com a raiva contida de quem passou anos sendo tratado como suspeito por ter feito perguntas simples demais."],
        ["p1", "Vocês podem chamar a gente de exagerado. Mas não podem explicar o medalhão, a chave, o mapa e o registro ao mesmo tempo. Mentira nenhuma aguenta tanto detalhe."],
        ["npc4", "Isso aqui vai ser apreendido e conferido, peça por peça. E quem tiver explicação, que traga documento, não discurso."]
      ],
      escolhas: [
        { texto: "Entregar tudo à Delegada Ramos para apreensão", para: "c7-delegada-chega", custo:0 },
        { texto: "Usar os objetos para pressionar os Vasconcellos", para: "c7-confronto-vasconcellos", custo:1 },
        { texto: "Chamar Helena para reconhecer o que é dela", para: "c7-helena-depoe", custo:1, exigePista: "medalhao" }
      ]
    },
    "c7-sem-provas": {
      cena: "cena-3",
      falas: [
        ["n", "Falar a verdade sem prova nas mãos é como atravessar um rio a nado sabendo que a outra margem existe, mas sem saber se as forças vão bastar."],
        ["npc7", "É só isso? Histórias? Vocês invadiram casas, mexeram em papéis dos outros, assustaram metade da cidade, e na hora de mostrar alguma coisa, mostram palavras? Santa Bruma merece mais respeito que isso."],
        ["n", "Parte da multidão balançou a cabeça, dividida. Era o efeito mais antigo do poder: fazer a verdade parecer exagero e a mentira parecer sensatez."],
        ["p2", "Vocês sabem que é verdade. Dá para ver na cara de vocês. O problema é que saber e provar são coisas diferentes, e eles construíram a vida inteira nessa diferença."],
        ["p1", "Então a gente muda de estratégia agora. Negocia, foge, acusa quem dá para acusar ou ganha tempo. Mas ficar aqui sendo desmontado em público, isso a gente não fica."],
        ["npc6", "Não desistam na frente deles. A cidade está ouvindo, mesmo quando parece que não. Às vezes a primeira palavra é só a que abre a porta."]
      ],
      escolhas: [
        { texto: "Acusar alguém diante da praça, mesmo sem prova completa", para: "c7-acusacao-escolha", custo:0 },
        { texto: "Aceitar negociar em particular, longe da multidão", para: "c7-negociacao-oferta", custo:0 },
        { texto: "Recuar e tentar a fuga antes que prendam vocês", para: "c7-fuga-rua", custo:1 },
        { texto: "Insistir e ganhar tempo até perto da meia-noite", para: "c7-relogio-2355", custo:1 }
      ]
    },
    "c7-negociacao-mesa": {
      cena: "cena-6",
      falas: [
        ["n", "A sala de jantar da mansão tinha uma mesa comprida demais para qualquer conversa honesta."],
        ["npc7", "Vamos ser práticos. Vocês querem o quê? Dinheiro? Uma casa? Que a gente deixe a cidade em paz? Tudo tem preço, e a gente prefere pagar agora a ter dor de cabeça depois."],
        ["p1", "A gente quer que a assinatura não aconteça. Quer que a terra continue sendo de todos e que a Helena possa viver sem se esconder. Isso não é preço, Caio. É o mínimo."],
        ["n", "Um dos advogados sorriu como quem ouve uma criança pedir a lua. O pai de Caio, porém, não sorriu."],
        ["p2", "Vocês estão calculando errado se acham que a gente veio vender silêncio. A gente veio dar uma chance de vocês pararem antes que a praça inteira saiba."],
        ["npc7", "Chance? Vocês chamam isso de chance? Na minha família, isso tem outro nome. E a gente não costuma aceitar esse tipo de proposta."]
      ],
      escolhas: [
        { texto: "Mostrar a escritura e encerrar a negociação na hora", para: "c7-provas-escritura", custo:0, exigePista: "escritura" },
        { texto: "Mostrar a gravação e ver a reação deles", para: "c7-provas-gravacao", custo:1, exigePista: "gravacao" },
        { texto: "Mostrar a carta ou o diário com as ameaças registradas", para: "c7-provas-carta-diario", custo:1, exigePista: "carta" },
        { texto: "Mostrar o diário de Helena, página por página", para: "c7-provas-carta-diario", custo:1, exigePista: "diario" },
        { texto: "Ouvir a oferta deles até o fim", para: "c7-negociacao-oferta", custo:1 },
        { texto: "Levantar da mesa e recusar qualquer acordo", para: "c7-negociacao-recusa", custo:0 }
      ]
    },
    "c7-negociacao-oferta": {
      cena: "cena-6",
      falas: [
        ["n", "A oferta veio embrulhada em palavras bonitas: um fundo para a cidade, empregos, uma praça reformada, uma casa nova para Helena longe dali e, para vocês, uma quantia que resolveria muitos problemas e criaria um único, enorme, no espelho todas as manhãs."],
        ["npc7", "Pensem bem. A cidade ganha uma praça nova, a velha ganha conforto, vocês ganham uma vida tranquila. Ninguém precisa sair machucado dessa história. É só assinar um papel de confidencialidade e ir embora."],
        ["p2", "E a terra? E quem mora nela? E quem foi enganado a vida inteira?"],
        ["npc7", "A terra vai ser administrada por quem entende de administração. O povo vai continuar morando lá, pagando um aluguel justo. Todo mundo ganha. Vocês só precisam parar de romantizar uma escritura velha."],
        ["n", "Era uma proposta feita para cansar, não para convencer. Cada frase empurrava vocês um pouco mais para o cansaço, para a dúvida, para aquela vontade humana e perigosa de aceitar o caminho mais fácil e chamar isso de sabedoria."],
        ["p1", "Se a gente aceitar, a gente vira parte da mentira. Se recusar, a gente pode perder tudo esta noite. Não vou fingir que é uma escolha fácil."],
        ["p2", "Não é fácil. Mas é nossa. E eu sei com quem eu quero estar quando o sino tocar, aceitando ou recusando."]
      ],
      escolhas: [
        { texto: "Aceitar o acordo e guardar silêncio em troca de segurança", para: "c7-silencio-acordo", custo:0 },
        { texto: "Recusar a oferta e voltar ao confronto", para: "c7-negociacao-recusa", custo:1 },
        { texto: "Pedir tempo e usar a pausa para fugir com Helena", para: "c7-liberdade-estrada", custo:1 }
      ]
    },
    "c7-negociacao-recusa": {
      cena: "cena-6",
      falas: [
        ["n", "A recusa caiu na sala como um copo quebrando. Os advogados fecharam as pastas, Caio se levantou de repente e o pai dele, pela primeira vez, perdeu a compostura que sustentara a família por décadas."],
        ["npc7", "Vocês acabaram de escolher o caminho mais difícil. Depois não digam que a gente não tentou ser civilizado."],
        ["p1", "Civilizado não é comprar silêncio, Caio. Civilizado é não roubar a terra de uma cidade inteira com papel falso."],
        ["n", "Vocês saíram da mansão com o coração batendo na garganta e a sensação clara de que a noite tinha acabado de ficar mais perigosa."],
        ["p2", "Eles vão acelerar tudo agora. A assinatura, a vigilância, talvez coisa pior. A gente precisa chegar à praça antes deles ou tirar a Helena daqui já."],
        ["p1", "Então corre. E se alguém perguntar, a gente nunca esteve aqui. A negociação acabou; agora é confronto."]
      ],
      escolhas: [
        { texto: "Correr para a praça e enfrentar os Vasconcellos em público", para: "c7-confronto-vasconcellos", custo:1 },
        { texto: "Acusar publicamente quem comandou a fraude", para: "c7-acusacao-escolha", custo:0 },
        { texto: "Ir ao moinho verificar a rota de fuga", para: "c7-fogo-moinho", custo:0 },
        { texto: "Esperar o relógio avançar e agir no último minuto", para: "c7-relogio-2359", custo:1 }
      ]
    },
    "c7-fuga-rua": {
      cena: "cena-1",
      falas: [
        ["n", "As ruas laterais de Santa Bruma eram um labirinto de muros baixos, quintais com cheiro de erva e portões que rangiam ao menor toque."],
        ["p2", "Ali, na esquina da padaria. Dois homens parados sem fazer nada. Ninguém fica parado sem fazer nada a essa hora, {p1}. Eles estão esperando alguém passar."],
        ["p1", "Então a gente não passa. Corta pelo beco do arquivo e sai atrás da igreja. É mais longo, mas ninguém vigia beco que nem nome tem."],
        ["n", "O beco cheirava a papel velho e a chuva antiga. Ao passarem pela janela do arquivo, vocês viram uma luz acesa lá dentro e uma sombra se movendo entre as prateleiras, apressada demais para ser trabalho honesto àquela hora."],
        ["p2", "Eles não param. Mesmo agora, com todo mundo olhando, eles continuam apagando a história."],
        ["p1", "Por isso a gente precisa sair daqui com a Helena viva e com o que a gente sabe. Se a gente cair nesta rua, a história cai junto."]
      ],
      escolhas: [
        { texto: "Seguir para o moinho, onde o carro espera", para: "c7-fuga-moinho", custo:1 },
        { texto: "Subir pela torre e sair pelos telhados baixos", para: "c7-fuga-torre", custo:1 },
        { texto: "Usar a chave antiga para abrir a passagem do arquivo", para: "c7-liberdade-estrada", custo:0, exigePista: "chave" },
        { texto: "Arriscar a rua principal e correr para a saída da cidade", para: "c7-tomas-armadilha", custo:2 }
      ]
    },
    "c7-fuga-moinho": {
      cena: "cena-5",
      falas: [
        ["n", "O caminho até o moinho descia entre pedras e mato alto, com o rio fazendo um barulho constante que escondia os passos de vocês e, ao mesmo tempo, escondia os passos de qualquer outra pessoa."],
        ["p1", "O carro está depois da ponte velha. Se a gente atravessar sem ser visto, em dez minutos está na estrada e em uma hora está longe daqui."],
        ["p2", "E a Helena? A gente não vai embora sem ela, {p1}. Nem que precise voltar."],
        ["n", "Antes que a resposta viesse, um estalo seco cortou o barulho do rio. Não era tiro; era madeira quebrando sob um pé descuidado, perto demais para ser coincidência."],
        ["npc3", "Não se mexam. Sou eu, o Rafael. Eles estão do outro lado, esperando vocês tentarem a ponte. Tem outro caminho, mas ele passa por dentro do moinho. E lá dentro não está vazio."],
        ["p2", "Rafael, você está pedindo para a gente escolher entre a armadilha da ponte e a armadilha do moinho."],
        ["npc3", "Estou pedindo para vocês escolherem rápido. O relógio não parou porque a gente está com medo."]
      ],
      escolhas: [
        { texto: "Seguir Rafael pela trilha escondida do leito seco", para: "c7-rafael-ajuda", custo:1 },
        { texto: "Entrar no moinho e atravessar por dentro", para: "c7-fogo-moinho", custo:0 },
        { texto: "Correr para a ponte e apostar na velocidade", para: "c7-liberdade-estrada", custo:2 }
      ]
    },
    "c7-fuga-torre": {
      cena: "cena-7",
      falas: [
        ["n", "Do alto da torre, a fuga parecia possível e absurda ao mesmo tempo: telhados baixos encostados uns nos outros, calhas enferrujadas, quintais escuros e, ao fundo, a estrada saindo da cidade como uma promessa."],
        ["p2", "Eu vou primeiro. Se a telha aguentar meu peso, aguenta o seu. E, {p1}, se eu cair, você continua. Promete?"],
        ["p1", "Não prometo nada disso. Se você cair, eu desço atrás. A gente combinou: não se separa. Nem no telhado, nem em lugar nenhum."],
        ["n", "A primeira telha rangeu, a segunda escorregou, e por um instante o mundo inteiro ficou suspenso entre o sino silencioso e a praça iluminada lá embaixo."],
        ["npc6", "Vocês estão aí em cima? Eu consigo ver vocês daqui. Desçam pelo quintal da escola, o portão dos fundos está aberto. E corram, porque o relógio já passou dos cinquenta e cinco."],
        ["p2", "Lúcia salvando a gente de novo. Um dia a gente paga essa dívida."],
        ["p1", "Um dia. Hoje a gente só corre e tenta continuar vivo para poder pagar."]
      ],
      escolhas: [
        { texto: "Descer pelo quintal da escola e ganhar a estrada", para: "c7-liberdade-estrada", custo:1 },
        { texto: "Voltar à torre e tocar o sino antes da hora, para alertar a cidade", para: "c7-torre-sino", custo:0 },
        { texto: "Esconder-se até o último minuto e então agir", para: "c7-relogio-2359", custo:0 }
      ]
    },
    "c7-acusacao-escolha": {
      cena: "cena-3",
      falas: [
        ["n", "Acusar alguém em público é apontar uma arma feita de palavras: se acertar, desmonta uma mentira; se errar, destrói uma pessoa inocente e entrega aos verdadeiros culpados o melhor presente possível, a confusão."],
        ["p1", "A gente precisa ter certeza, {p2}. Não basta parecer culpado. Não basta estar perto demais da história. Se a gente errar o nome, eles ganham a noite inteira."],
        ["p2", "Eu sei. Mas ficar em silêncio também é uma escolha, e é a escolha que eles querem. Então pensa: quem tinha acesso, quem tinha motivo, quem mentiu para a gente olhando nos nossos olhos?"],
        ["n", "Os rostos na multidão pareciam, de repente, todos possíveis: Caio, herdeiro e mensageiro da família; Lúcia, que sabia demais e ajudava demais; Tomás, sempre aparecendo onde o perigo estava; Rafael, com a raiva de quem foi acusado antes."],
        ["npc4", "Se vão acusar, acusem com fundamento. Eu não prendo ninguém por grito de praça, mas também não deixo ninguém sair daqui se houver prova de crime."],
        ["p1", "Então vamos escolher com a cabeça, não com o medo. Porque o medo já escolheu errado muitas vezes nesta cidade."]
      ],
      escolhas: [
        { texto: "Acusar Caio de comandar a fraude e as ameaças", para: "c7-acusacao-caio", custo:1 },
        { texto: "Acusar Lúcia de vazar informações e armar a armadilha", para: "c7-acusacao-lucia", custo:1 },
        { texto: "Acusar os Vasconcellos com base no registro do arquivo", para: "c7-acusacao-certa", custo:1, exigePista: "registro" },
        { texto: "Não acusar ninguém ainda e buscar mais uma confirmação", para: "c7-sem-provas", custo:0 }
      ]
    },
    "c7-acusacao-caio": {
      cena: "cena-3",
      falas: [
        ["n", "O nome de Caio caiu na praça e, por um segundo, pareceu funcionar. Ele empalideceu, a multidão murmurou e os advogados se mexeram."],
        ["npc7", "Vocês acham que eu mando em alguma coisa? Eu sou o mensageiro, o filho que aparece nas fotos, o nome limpo da família. Quem assina, quem manda, quem decide, nunca fui eu. E vocês acabaram de dar a eles exatamente o que queriam: um culpado errado para a praça discutir."],
        ["n", "A Delegada Ramos avançou com a expressão de quem viu uma investigação inteira escorregar por entre os dedos."],
        ["p2", "A gente errou o alvo, {p1}. Ele está envolvido, mas não é a cabeça. E agora eles vão usar nosso erro para dizer que tudo é invenção."],
        ["npc4", "Vocês dois, comigo. Agora. Se têm alguma prova de verdade, mostrem. Se não têm, vão explicar na delegacia por que acusaram um homem em público sem fundamento."],
        ["p1", "Delegada, a gente ainda pode consertar isso. Só precisa de uma chance de mostrar o que a gente tem."]
      ],
      escolhas: [
        { texto: "Mostrar a gravação à delegada para corrigir a acusação", para: "c7-delegada-chega", custo:1, exigePista: "gravacao" },
        { texto: "Aceitar ser levado para depor e tentar explicar tudo", para: "c7-prisao-caminho", custo:1 },
        { texto: "Fugir da praça no meio da confusão", para: "c7-fuga-rua", custo:2 }
      ]
    },
    "c7-acusacao-lucia": {
      cena: "cena-3",
      falas: [
        ["n", "Acusar Lúcia foi o erro que a praça não perdoou. Ela, que abrira portas, que avisara vocês, que colocara o próprio nome em risco para que a verdade tivesse uma chance, ouviu a acusação com os olhos marejados e a cabeça erguida, e naquele instante vocês entenderam que o medo tinha falado mais alto que a memória."],
        ["npc6", "Eu? Depois de tudo? Vocês sabem quantas noites eu passei acordada juntando papel, ouvindo conversa, arriscando meu emprego e minha casa? Se eu quisesse armar para vocês, não precisava ajudar tanto antes."],
        ["n", "A multidão, que até então pendia para o lado de vocês, recuou. Era assim que uma mentira bem plantada funcionava: bastava uma acusação errada para transformar aliados em suspeitos e suspeitos em vítimas."],
        ["p2", "Lúcia, me desculpa. A gente entrou em pânico. A gente viu você em todo lugar e confundiu ajuda com vigilância."],
        ["npc6", "Desculpa não desmancha o que a praça ouviu. Mas, se vocês ainda querem salvar alguma coisa esta noite, parem de atirar para todos os lados e escutem quem sempre esteve do lado de vocês."],
        ["npc2", "Ela está certa. E eu posso confirmar onde a Lúcia estava em cada noite dessas. Se a cidade quer testemunha, testemunha eu sou."]
      ],
      escolhas: [
        { texto: "Pedir que Cida confirme a inocência de Lúcia em público", para: "c7-cida-testemunha", custo:0 },
        { texto: "Aceitar as consequências e ir depor com a delegada", para: "c7-prisao-caminho", custo:1 },
        { texto: "Tentar recuperar a praça com uma prova concreta", para: "c7-provas-carta-diario", custo:1, exigePista: "carta" }
      ]
    },
    "c7-acusacao-certa": {
      cena: "cena-3",
      falas: [
        ["n", "Desta vez, a acusação tinha nome, data e documento. Vocês apontaram não para um mensageiro nem para uma aliada, mas para o centro da máquina: a família que forjara uma morte, apagara um registro, escondera uma escritura e marcara uma assinatura para a meia-noite, contando que a cidade estivesse cansada demais para reagir."],
        ["p1", "Não é um erro de papel. É um plano. Primeiro, fizeram Helena desaparecer. Depois, apagaram o registro. Depois, inventaram uma escritura. E hoje, à meia-noite, iam vender o que nunca foi deles."],
        ["n", "O pai de Caio tentou interromper, mas a voz dele, acostumada a salas fechadas, não encontrou eco na praça aberta."],
        ["npc7", "Pai, chega. Chega de fingir que isso é só negócio. Olha para essa gente. Olha para o que a gente virou para proteger um papel."],
        ["p2", "Caio, se você sabe de mais alguma coisa, agora é a hora. Não por nós. Pela cidade que você também chama de casa."],
        ["n", "Caio respirou fundo, como quem vai mergulhar em água gelada, e a praça inteira percebeu que alguma coisa antiga estava prestes a rachar por dentro daquela família."]
      ],
      escolhas: [
        { texto: "Pressionar os Vasconcellos a responder diante de todos", para: "c7-confronto-vasconcellos", custo:0 },
        { texto: "Chamar a Delegada Ramos para formalizar a denúncia", para: "c7-delegada-chega", custo:0 },
        { texto: "Pedir que Helena confirme a acusação com a própria voz", para: "c7-verdade-praca", custo:0 }
      ]
    },
    "c7-confronto-vasconcellos": {
      cena: "cena-3",
      falas: [
        ["n", "O confronto, quando finalmente aconteceu, não teve gritos de filme nem gestos grandiosos. Teve uma mesa, papéis, uma caneta dourada e duas pessoas comuns dizendo, diante de uma cidade inteira, que aquilo não podia acontecer."],
        ["p1", "Vocês podem assinar esse papel. Podem carimbar, registrar, publicar. Mas não podem fazer Santa Bruma acreditar que isso é justo. E uma cidade que não acredita, mais cedo ou mais tarde, desfaz o que foi feito contra ela."],
        ["npc7", "Vocês falam bonito. Mas bonito não paga conta, não gera emprego, não traz investimento. A gente está trazendo progresso para um lugar que parou no tempo."],
        ["p2", "Progresso que precisa de uma mulher morta no papel não é progresso, Caio. É roubo com assessoria de imprensa."],
        ["n", "Alguém na multidão aplaudiu, depois outro, depois vários, até que o som virou uma onda curta e firme."],
        ["npc6", "Santa Bruma está ouvindo. Continuem. Não deixem a conversa voltar para a sala fechada, porque é lá que eles sempre ganharam."],
        ["p1", "Então vamos mostrar o que a gente tem. Aqui, agora, com todo mundo vendo."]
      ],
      escolhas: [
        { texto: "Apresentar a escritura verdadeira", para: "c7-provas-escritura", custo:1, exigePista: "escritura" },
        { texto: "Tocar a gravação para a praça inteira", para: "c7-provas-gravacao", custo:1, exigePista: "gravacao" },
        { texto: "Mostrar a foto e a certidão que desmontam a morte inventada", para: "c7-provas-certidao-foto", custo:1, exigePista: "foto" },
        { texto: "Mostrar os objetos e o registro adulterado", para: "c7-provas-objetos", custo:1, exigePista: "registro" },
        { texto: "Continuar sem prova, sustentando a palavra de vocês", para: "c7-sem-provas", custo:0 },
        { texto: "Aceitar a oferta de negociar em particular", para: "c7-negociacao-oferta", custo:1 }
      ]
    },
    "c7-delegada-chega": {
      cena: "cena-3",
      falas: [
        ["n", "A Delegada Ramos não precisou levantar a voz. Bastou atravessar a praça com dois policiais, parar diante da mesa da assinatura e colocar a mão sobre os documentos, como quem coloca a mão sobre uma panela prestes a ferver."],
        ["npc4", "A partir de agora, ninguém assina nada, ninguém remove documento nenhum e ninguém sai da cidade sem falar comigo. Quem tiver prova, apresenta. Quem tiver explicação, prepara. E quem tentar atrapalhar, vai passar a noite explicando por quê."],
        ["p2", "Delegada, a gente tem o que mostrar. Só precisa que a senhora garanta que Helena pode falar sem ser interrompida e sem ser levada daqui."],
        ["npc4", "Garanto. E garanto também que, se vocês estiverem inventando, vão responder por isso. Justiça não é torcida, entenderam? É prova, depoimento e papel conferido."],
        ["n", "Era exatamente o que vocês queriam ouvir, mesmo com a ameaça embutida. Pela primeira vez, a força da cidade não estava do lado de quem tinha mais dinheiro, mas do lado de quem tinha o documento certo na hora certa."],
        ["p1", "Então vamos fazer do jeito certo, delegada. Na frente de todo mundo, sem sala fechada e sem meia-noite decidindo pela gente."]
      ],
      escolhas: [
        { texto: "Levar Helena para depor sob proteção da delegada", para: "c7-helena-depoe", custo:1 },
        { texto: "Apresentar a verdade completa à praça, com a delegada ao lado", para: "c7-verdade-praca", custo:1, exigePista: "escritura" },
        { texto: "Entregar tudo e aguardar a decisão oficial", para: "c7-ultima-chance", custo:1 },
        { texto: "Recusar a proteção e arriscar a fuga", para: "c7-prisao-caminho", custo:1 }
      ]
    },
    "c7-cida-testemunha": {
      cena: "cena-3",
      falas: [
        ["n", "Cida subiu no tablado segurando a barra do vestido, como quem sobe num barco em dia de vento."],
        ["npc2", "Eu conheço essa cidade desde menina. Vi a Helena viva depois que disseram que ela morreu. Vi homem de terno oferecer dinheiro por assinatura. Vi gente chorar na minha cozinha com medo de perder a casa. E vi, também, muita gente boa calar a boca porque calar parecia mais seguro."],
        ["n", "A praça ouvia sem piscar. Havia algo na voz de Cida que nenhum documento conseguia imitar: o cansaço de quem testemunhou a injustiça por dentro da vida comum, entre uma xícara e outra, entre um hóspede e outro, sem nunca ter sido chamada de testemunha até aquela noite."],
        ["npc2", "Hoje eu não calo. Se a terra é de todos, então a verdade também é. E quem quiser me chamar de mentirosa, que chame olhando na minha cara, aqui, na frente de todo mundo."],
        ["p1", "Obrigado, Cida. Você acabou de fazer o que papel nenhum faz sozinho: deu rosto para a verdade."],
        ["npc2", "Não agradece ainda, não. Termina o que vocês começaram. O relógio está andando e eu não subi aqui para passar vergonha à toa."]
      ],
      escolhas: [
        { texto: "Aproveitar o depoimento e revelar a verdade completa", para: "c7-verdade-praca", custo:0, exigePista: "carta" },
        { texto: "Deixar a multidão reagir ao depoimento de Cida", para: "c7-multidao-reage", custo:1 },
        { texto: "Confirmar a acusação certa com o apoio de Cida", para: "c7-acusacao-certa", custo:0 }
      ]
    },
    "c7-rafael-ajuda": {
      cena: "cena-5",
      falas: [
        ["n", "Rafael conhecia o leito seco do rio como quem conhece o quintal de casa: cada pedra firme, cada trecho de lama, cada sombra onde cabia uma pessoa inteira."],
        ["npc3", "Eu passei anos sendo o suspeito conveniente. O rapaz do arquivo, o que fez pergunta demais, o que não tinha família importante para defender. Hoje, se eu ajudar vocês a sair daqui, pelo menos a história muda um pouco."],
        ["p2", "Rafael, você não precisa se arriscar por nós. Já fez mais do que a cidade inteira."],
        ["npc3", "Preciso, sim. Não por vocês. Por mim. Cansei de acordar sabendo que sei a verdade e não fiz nada com ela. Pega esta chave, ela abre o portão de serviço da estrada velha. E não olhem para trás."],
        ["n", "A chave era fria e pesada na palma da mão, um objeto pequeno carregando uma possibilidade enorme."],
        ["p1", "Se a gente sair agora, a gente vive. Mas a assinatura pode acontecer sem a gente lá."],
        ["npc3", "E se vocês voltarem, podem não sair nunca mais. Escolham sabendo disso. Eu já escolhi: vou ficar e contar o que vi, aconteça o que acontecer."]
      ],
      escolhas: [
        { texto: "Pegar a chave e ganhar a estrada velha", para: "c7-liberdade-estrada", custo:1, pista: "chave" },
        { texto: "Voltar para a praça com Rafael como testemunha", para: "c7-cida-testemunha", custo:1 },
        { texto: "Voltar ao moinho para impedir o incêndio preparado", para: "c7-fogo-escolha", custo:1 }
      ]
    },
    "c7-tomas-armadilha": {
      cena: "cena-5",
      falas: [
        ["n", "A armadilha, quando se fechou, fez pouco barulho. Uma porta que bate, uma lanterna que acende, passos que surgem onde antes só havia sombra."],
        ["npc5", "Vocês deviam ter ido embora quando deu tempo. Eu avisei do meu jeito, mas vocês são teimosos. Agora o patrão quer conversar, e conversa com ele, a essa hora, nunca termina bem para quem está do lado errado."],
        ["p1", "Tomás, olha ao redor. Galões, porta trancada, homens escondidos. Isso não é conversa. Isso é crime sendo preparado, e você vai ser o nome que aparece quando der errado."],
        ["n", "Por um instante, algo vacilou no rosto dele. Tomás não era o cérebro de nada; era a mão que executava, o homem que aparecia nas fotos borradas e sumia antes das perguntas."],
        ["npc5", "Eu só faço o que mandam. Sempre fiz. Se eu não fizer, outro faz, e eu ainda perco o emprego, a casa, tudo. Vocês não sabem como é viver devendo favor para essa família."],
        ["p2", "A gente sabe como é viver com medo dela, Tomás. É parecido. A diferença é o que a gente faz com o medo quando a meia-noite chega."]
      ],
      escolhas: [
        { texto: "Usar a chave antiga para abrir a porta dos fundos", para: "c7-escapar-fogo", custo:1, exigePista: "chave" },
        { texto: "Convencer Tomás a deixar vocês passarem", para: "c7-escapar-fogo", custo:0 },
        { texto: "Enfrentar os homens do moinho de frente", para: "c7-fogo-moinho", custo:2 }
      ]
    },
    "c7-fogo-moinho": {
      cena: "cena-5",
      falas: [
        ["n", "O cheiro de combustível ficou forte de repente, e então veio a primeira chama, pequena e azulada, correndo pelo chão de madeira como um animal treinado."],
        ["p2", "{p1}, a porta! Eles trancaram a porta principal. Precisa ter outra saída, uma janela, um alçapão, qualquer coisa."],
        ["p1", "Atrás das engrenagens. O Rafael falou de uma passagem de serviço. Segura minha mão e não solta, aconteça o que acontecer."],
        ["n", "A fumaça descia do teto em camadas, roubando o ar e a orientação. Cada passo era uma aposta entre madeira firme e tábua podre, entre caminho livre e chama escondida."],
        ["npc5", "Saiam daí! Eu não sabia que iam acender com gente dentro. Eu juro que não sabia. A janela dos fundos, força a janela dos fundos!"],
        ["p2", "Tomás está gritando lá fora. Se ele está arrependido, a janela é a nossa chance. Se é outra armadilha, a gente morre tentando."],
        ["p1", "Então a gente tenta. Ficar aqui é a única escolha que certamente mata."]
      ],
      escolhas: [
        { texto: "Forçar a janela dos fundos em meio à fumaça", para: "c7-fogo-escolha", custo:1 },
        { texto: "Seguir a passagem de serviço atrás das engrenagens", para: "c7-escapar-fogo", custo:0 },
        { texto: "Voltar para a porta principal e bater até alguém abrir", para: "c7-final-5", custo:2 }
      ]
    },
    "c7-fogo-escolha": {
      cena: "cena-5",
      falas: [
        ["n", "A janela dos fundos estava emperrada por anos de tinta e umidade, e cada golpe contra a madeira fazia o fogo responder com uma baforada de calor."],
        ["p1", "No três. Um, dois... Agora! Empurra com o ombro, {p2}, com tudo."],
        ["n", "A madeira cedeu com um estalo que soou como um tiro pequeno. Ar frio entrou de uma vez, alimentando as chamas atrás e empurrando vocês para fora num tropeço de fumaça, tosse e alívio."],
        ["npc3", "Vocês saíram. Meu Deus, vocês saíram. Eu vi a fumaça da trilha e achei que tinha chegado tarde. A cidade inteira vai ver esse fogo, e ninguém vai acreditar que foi acidente."],
        ["p2", "Então que vejam. Que a praça veja, que a delegada veja, que os Vasconcellos expliquem por que o moinho pegou fogo na noite da assinatura."],
        ["p1", "A gente pode fugir agora, com a confusão. Ou voltar para a praça e usar esse fogo como a prova que faltava. Decide comigo, rápido."]
      ],
      escolhas: [
        { texto: "Fugir pela trilha enquanto todos olham para o fogo", para: "c7-liberdade-estrada", custo:0 },
        { texto: "Usar o mapa antigo para sair pelo caminho que ninguém vigia", para: "c7-escapar-fogo", custo:1, exigePista: "mapa" },
        { texto: "Voltar à praça e denunciar o incêndio diante de todos", para: "c7-praca-palco", custo:0 },
        { texto: "Entrar de novo para salvar os papéis guardados no moinho", para: "c7-final-5", custo:2 }
      ]
    },
    "c7-relogio-2355": {
      cena: "cena-7",
      falas: [
        ["n", "Vinte e três horas e cinquenta e cinco minutos. O mostrador da torre parecia maior que a cidade, e cada minuto que passava tinha o som de uma porta se fechando em algum lugar."],
        ["p2", "É agora ou nunca, {p1}. Se a gente tem uma última carta, joga. Se não tem, a gente decide como vai perder: fugindo, negociando ou falando a verdade sem prova."],
        ["p1", "Eu não aceito perder sem tentar a verdade primeiro. Mesmo que seja a última coisa que a gente faça nesta cidade."],
        ["n", "O vento trouxe o som da multidão, um murmúrio crescente de gente que começava a entender que estava assistindo a algo maior que uma assinatura."],
        ["npc6", "Faltam cinco minutos. O que vocês vão fazer com eles? Porque eu, se fosse vocês, não gastava nem um segundo a mais decidindo."],
        ["p2", "Então decide comigo, {p1}. Praça, estrada ou acordo. Mas decide agora."]
      ],
      escolhas: [
        { texto: "Ir à praça e revelar a verdade no último minuto", para: "c7-verdade-praca", custo:1 },
        { texto: "Apostar tudo numa última chance diante da delegada", para: "c7-ultima-chance", custo:0 },
        { texto: "Deixar a assinatura acontecer e observar quem comemora", para: "c7-documento-assinado", custo:0 },
        { texto: "Esperar, paralisados, o sino bater meia-noite", para: "c7-final-6", custo:0 }
      ]
    },
    "c7-relogio-2359": {
      cena: "cena-7",
      falas: [
        ["n", "Vinte e três e cinquenta e nove. O ponteiro dos segundos avançava com uma calma cruel, indiferente a provas, medos e planos."],
        ["p1", "Um minuto. Um minuto para a cidade mudar de dono ou para a verdade aparecer. Eu nunca senti um minuto pesar tanto."],
        ["p2", "Então usa esse minuto, {p1}. Não olha para o relógio. Olha para mim e decide o que a gente faz com o último minuto de Santa Bruma como ela sempre foi."],
        ["n", "O sino se preparava para bater, e o som, antes mesmo de existir, já parecia ocupar a praça inteira."],
        ["npc1", "Se vão me apresentar, apresentem agora. Velha eu já estou; morta, eu me recuso a continuar."],
        ["p1", "Então vamos. Agora. Sem esperar o sino decidir por nós."]
      ],
      escolhas: [
        { texto: "Apresentar Helena e a verdade antes da primeira badalada", para: "c7-ultima-chance", custo:1 },
        { texto: "Tocar a gravação no último segundo", para: "c7-provas-gravacao", custo:1, exigePista: "gravacao" },
        { texto: "Hesitar até o sino bater meia-noite", para: "c7-final-6", custo:0 }
      ]
    },
    "c7-ultima-chance": {
      cena: "cena-3",
      falas: [
        ["n", "A última chance nunca chega com aviso nem com música de fundo. Ela chega como uma respiração curta entre duas badaladas, como um olhar trocado no meio da multidão, como a certeza repentina de que, se vocês não falarem agora, vão passar o resto da vida ensaiando o que deveriam ter dito."],
        ["p2", "É aqui, {p1}. Com prova ou sem prova, com medo ou sem medo. A gente fala, foge ou aceita o acordo. Mas a gente escolhe, não o relógio."],
        ["p1", "Eu escolho a verdade. Mesmo que ela custe caro. Mesmo que a cidade demore a acreditar. A verdade é a única coisa que eles não conseguem comprar de volta depois."],
        ["n", "A multidão percebeu a mudança no ar antes de entender o motivo. Cabeças se viraram, celulares se ergueram, e até os seguranças dos Vasconcellos hesitaram, como se o chão da praça tivesse ficado de repente mais inclinado para o lado de vocês."],
        ["npc4", "Falem. Com prova, com testemunha, com o que tiverem. Mas falem agora, porque depois da meia-noite eu vou ter um documento assinado para respeitar, e não uma história para investigar."],
        ["npc1", "Então escutem uma morta falar, minha gente. Garanto que vai ser a conversa mais viva desta noite."]
      ],
      escolhas: [
        { texto: "Revelar a verdade com a escritura nas mãos", para: "c7-verdade-praca", custo:1, exigePista: "escritura" },
        { texto: "Fugir com Helena antes que a praça feche", para: "c7-liberdade-estrada", custo:1 },
        { texto: "Aceitar o acordo de silêncio no último instante", para: "c7-silencio-acordo", custo:0 },
        { texto: "Não conseguir decidir a tempo", para: "c7-final-6", custo:0 }
      ]
    },
    "c7-verdade-praca": {
      cena: "cena-3",
      falas: [
        ["n", "A verdade, quando finalmente foi dita inteira, não soou como um discurso. Soou como uma lista de fatos que a cidade reconhecia um a um: a terra comunal, a escritura escondida, a morte inventada, o registro apagado, as ameaças, o dinheiro oferecido e a assinatura marcada para a meia-noite, quando todo mundo estivesse cansado demais para reagir."],
        ["p1", "Santa Bruma, esta terra é de vocês. Sempre foi. Não deixem uma caneta dourada decidir o que gerações inteiras construíram juntas."],
        ["n", "Helena avançou um passo, depois outro, até ficar sob a luz do tablado. Houve um suspiro coletivo, daqueles que uma cidade inteira solta ao mesmo tempo, e uma senhora na primeira fila começou a chorar sem fazer barulho, reconhecendo naquela mulher o rosto de uma amiga que ela enterrara no coração havia anos."],
        ["npc1", "Eu estou viva. Estive viva todo esse tempo, escondida, com medo, esperando o dia em que falar não fosse morrer de verdade. Esse dia é hoje, e eu não vou gastá-lo com silêncio."],
        ["p2", "Vocês ouviram ela. Não é boato, não é papel, não é a gente. É Helena, viva, diante de vocês. Agora decidam o que Santa Bruma faz com a própria verdade."],
        ["n", "Os Vasconcellos, pela primeira vez, pareceram pequenos. Não porque tivessem encolhido, mas porque a praça tinha crescido ao redor deles, ocupando o espaço que o medo deixara vazio durante tantos anos."]
      ],
      escolhas: [
        { texto: "Deixar a multidão reagir e decidir o destino da assinatura", para: "c7-multidao-reage", custo:0 },
        { texto: "Pedir que Helena deponha formalmente diante da delegada", para: "c7-helena-depoe", custo:0 },
        { texto: "Exigir o cancelamento imediato da venda, com a escritura à mostra", para: "c7-final-1", custo:1, exigePista: "escritura" },
        { texto: "Recuar e deixar a cidade absorver a verdade sozinha", para: "c7-relogio-2359", custo:0 }
      ]
    },
    "c7-documento-assinado": {
      cena: "cena-3",
      falas: [
        ["n", "A assinatura aconteceu sem festa. Uma caneta, um papel, um carimbo e um silêncio constrangido de quem percebe, tarde demais, que participou de algo errado."],
        ["p2", "Eles assinaram, {p1}. Assinaram mesmo com todo mundo olhando. Agora a terra tem dono no papel, e desfazer isso vai levar anos, se desfizer."],
        ["p1", "No papel, sim. Mas papel se contesta, se anula, se rasga quando a fraude aparece. O problema é o tempo que isso leva e o que eles fazem com a cidade enquanto isso."],
        ["n", "O tabelião guardou os documentos numa pasta e saiu escoltado, como quem carrega algo perigoso."],
        ["npc6", "Vocês ainda podem fugir, negociar ou lutar nos tribunais. Mas a noite de hoje, a noite em que dava para impedir, essa acabou."],
        ["p2", "Então a gente decide o que faz com o dia que vem depois da derrota. Porque desistir de vez, eu não desisto."]
      ],
      escolhas: [
        { texto: "Aceitar que a meia-noite venceu e enfrentar as consequências", para: "c7-final-6", custo:0 },
        { texto: "Negociar um acordo para proteger quem ficou", para: "c7-silencio-acordo", custo:1 },
        { texto: "Fugir da cidade antes que fechem as saídas", para: "c7-fuga-rua", custo:0 }
      ]
    },
    "c7-silencio-acordo": {
      cena: "cena-6",
      falas: [
        ["n", "O acordo foi assinado numa sala sem janelas, com café frio e palavras escolhidas por advogados."],
        ["npc7", "Vocês fizeram a escolha sensata. Um dia, vão agradecer por não terem transformado isso num escândalo. A cidade continua, a vida continua, e ninguém precisa sair machucado."],
        ["p1", "A cidade continua, Caio. Mas continua sabendo que foi vendida. E a gente continua sabendo que assinou embaixo do silêncio. Não chama isso de vitória na nossa frente."],
        ["n", "{p2} assinou por último, com a mão firme e os olhos secos, e aquele gesto custou mais que qualquer fuga ou confronto daquela noite."],
        ["p2", "A gente protegeu a Helena. A gente protegeu quem podia. Se isso é covardia ou sabedoria, eu ainda não sei. Só sei que não consigo comemorar."],
        ["npc1", "Vocês me deram uma vida, meus filhos. Não me deram justiça, mas me deram vida. E vida, na minha idade, já é uma forma teimosa de vitória."]
      ],
      escolhas: [
        { texto: "Cumprir o acordo e viver com o silêncio escolhido", para: "c7-final-3", custo:0 },
        { texto: "Romper o acordo no último instante e voltar ao confronto", para: "c7-negociacao-recusa", custo:2 },
        { texto: "Partir com Helena para a nova vida longe de Santa Bruma", para: "c7-liberdade-estrada", custo:1 }
      ]
    },
    "c7-liberdade-estrada": {
      cena: "cena-1",
      falas: [
        ["n", "A estrada saindo de Santa Bruma era estreita, mal iluminada e absolutamente linda naquela hora."],
        ["p2", "A gente conseguiu sair. Não sei se ganhamos, {p1}, mas saímos. E a Helena está aqui, viva, respirando o mesmo ar que a gente. Isso já é alguma coisa que eles não queriam que acontecesse."],
        ["npc1", "Olhem a cidade ficando para trás. Eu passei anos olhando Santa Bruma de longe, escondida. Hoje eu olho de longe, livre. É parecido, mas não é igual. Não é igual, não."],
        ["n", "Atrás, as luzes da praça diminuíam, e o sino, se bateu meia-noite, bateu para uma cidade que vocês já não ocupavam."],
        ["p1", "A gente pode voltar um dia, com prova, com advogado, com a cidade do nosso lado. Ou pode construir uma vida longe e deixar Santa Bruma se resolver com a própria consciência."],
        ["p2", "Um dia a gente decide. Hoje, a gente só dirige, respira e agradece por estar junto. O resto, o amanhecer resolve."]
      ],
      escolhas: [
        { texto: "Seguir estrada afora e começar de novo, livres", para: "c7-final-2", custo:0 },
        { texto: "Parar no mirante e olhar Santa Bruma uma última vez", para: "c7-final-3", custo:1 },
        { texto: "Voltar para a praça e terminar o que começaram", para: "c7-praca-palco", custo:1 }
      ]
    },
    "c7-prisao-caminho": {
      cena: "cena-1",
      falas: [
        ["n", "A viatura estava estacionada onde a rua fazia a curva, com as luzes apagadas e o motor ligado."],
        ["npc4", "Vocês acusaram sem prova, invadiram propriedade, tumultuaram a praça e, pelo que os Vasconcellos estão dizendo, ameaçaram a família inteira. Eu não acredito em metade disso, mas acreditar não é meu trabalho. Meu trabalho é papel, depoimento e procedimento."],
        ["p1", "Delegada, a senhora sabe que a história é outra. Sabe que a Helena está viva, que a escritura foi forjada, que a assinatura de hoje é uma fraude."],
        ["npc4", "Sei o que ouvi. E ouvi muita coisa contraditória esta noite. Sem prova apresentada do jeito certo, quem vai passar a noite na delegacia são vocês, e quem vai assinar papel é eles. É injusto? Pode ser. Mas é assim que a falta de prova cobra a conta."],
        ["n", "{p2} segurou a mão de {p1} enquanto os policiais se aproximavam, sem algemas à mostra, mas com aquela firmeza que dispensa algemas."],
        ["p2", "A gente tentou, {p1}. Tentou do jeito que deu, com o que tinha. Se a cidade não ouviu hoje, um dia ela ouve."],
        ["p1", "Um dia. Mas hoje, quem paga pela verdade mal provada somos nós."]
      ],
      escolhas: [
        { texto: "Mostrar a foto antiga à delegada, como última prova", para: "c7-delegada-chega", custo:1, exigePista: "foto" },
        { texto: "Ir para a delegacia e enfrentar a acusação errada", para: "c7-final-4", custo:0 },
        { texto: "Esperar a meia-noite passar dentro da viatura", para: "c7-final-6", custo:0 }
      ]
    },
    "c7-escapar-fogo": {
      cena: "cena-5",
      falas: [
        ["n", "Sair do moinho em chamas foi como nascer de novo pelo caminho errado: tosse, lágrimas, roupa cheirando a fumaça e uma alegria quase indecente por estar do lado de fora."],
        ["p2", "A gente está vivo. Repete comigo, {p1}: a gente está vivo. Depois a gente pensa no resto."],
        ["p1", "A gente está vivo. E o fogo que eles acenderam para apagar a verdade acabou de acender a cidade inteira. Olha as janelas, {p2}. Todo mundo acordou."],
        ["n", "Era verdade. Santa Bruma, que fingira dormir durante anos, estava nas janelas, nas portas, nas ruas, olhando a coluna de fumaça subir sobre o moinho."],
        ["npc3", "Vocês têm poucos minutos antes que a polícia e os curiosos cheguem. Fujam pela estrada velha ou voltem para a praça e contem tudo enquanto o fogo ainda está aceso."],
        ["p2", "Contar tudo. Com a roupa cheirando a fumaça mesmo. Que a cidade veja o que tentaram fazer com a gente."]
      ],
      escolhas: [
        { texto: "Fugir pela estrada velha enquanto a cidade acorda", para: "c7-liberdade-estrada", custo:1 },
        { texto: "Voltar à praça e denunciar o incêndio diante de todos", para: "c7-praca-palco", custo:0 },
        { texto: "Seguir direto para a liberdade, sem olhar para trás", para: "c7-final-2", custo:1 }
      ]
    },
    "c7-helena-depoe": {
      cena: "cena-3",
      falas: [
        ["n", "Helena falou devagar, como quem atravessa um rio conhecido pedra por pedra. Contou da terra comunal, das assinaturas dos fundadores, das visitas dos Vasconcellos, das propostas, das ameaças e da noite em que percebeu que, para continuar viva, precisaria aceitar ser dada como morta."],
        ["npc1", "Eu não voltei para tomar nada de ninguém. Voltei porque a terra que tentam vender não é minha para dar, nem deles para comprar. É de quem planta, de quem mora, de quem enterra os seus aqui e espera que os netos façam o mesmo."],
        ["n", "A Delegada Ramos ouvia com um caderno aberto, anotando datas e nomes, e cada anotação era um tijolo a mais no muro que separava a verdade da assinatura da meia-noite."],
        ["npc4", "Dona Helena, a senhora confirma que nunca assinou venda nenhuma e que a certidão de óbito em seu nome é falsa?"],
        ["npc1", "Confirmo, delegada. E confirmo olhando para quem inventou minha morte. Estou aqui. Viva. E pretendo continuar assim por um bom tempo ainda."],
        ["p2", "Vocês ouviram. Agora só falta a cidade decidir se vai deixar a meia-noite apagar isso de novo."]
      ],
      escolhas: [
        { texto: "Juntar o depoimento à escritura e encerrar a venda", para: "c7-final-1", custo:0, exigePista: "escritura" },
        { texto: "Juntar o depoimento à certidão falsa e expor a fraude", para: "c7-final-1", custo:1, exigePista: "certidao" },
        { texto: "Deixar a multidão responder ao depoimento de Helena", para: "c7-multidao-reage", custo:0 },
        { texto: "Proteger Helena e levá-la para longe da praça", para: "c7-liberdade-estrada", custo:1 }
      ]
    },
    "c7-multidao-reage": {
      cena: "cena-3",
      falas: [
        ["n", "A reação da multidão não foi um grito único, mas uma soma de vozes que, juntas, viraram uma coisa só: gente dizendo que sempre soubera, gente pedindo desculpa por ter calado, gente exigindo que a assinatura parasse, gente abraçando Helena como quem abraça um parente que voltou de uma viagem longa demais."],
        ["npc2", "Vocês estão vendo? A cidade não estava morta. Estava só esperando alguém ter coragem primeiro. Agora que a coragem apareceu, ela se espalha que nem fogo em mato seco, com perdão da comparação."],
        ["n", "Os Vasconcellos recuaram para perto da mesa, cercados pelos próprios seguranças, e pela primeira vez pareceram o que realmente eram: uma família rica tentando vender o que não era dela, diante dos verdadeiros donos."],
        ["p1", "Acabou a assinatura. Não sei o que vem depois, delegada, processo, tribunal, mas hoje, à meia-noite, Santa Bruma não foi vendida."],
        ["npc6", "Hoje a cidade lembrou quem ela é. Amanhã a gente descobre o que fazer com essa lembrança. Mas hoje, {p1}, hoje a gente venceu uma noite inteira de medo."],
        ["p2", "Então vamos terminar isso do jeito certo. Com a verdade dita, a prova mostrada e a cidade inteira de testemunha."]
      ],
      escolhas: [
        { texto: "Selar a vitória com a escritura diante de todos", para: "c7-final-1", custo:0, exigePista: "escritura" },
        { texto: "Selar a vitória com a gravação repetida para a praça", para: "c7-final-1", custo:0, exigePista: "gravacao" },
        { texto: "Aceitar um acordo para evitar mais conflito", para: "c7-silencio-acordo", custo:0 },
        { texto: "Deixar a confusão crescer até o relógio decidir", para: "c7-relogio-2359", custo:1 }
      ]
    },
    "c7-final-1": {
      cena: "cena-8",
      final: true,
      falas: [
        ["n", "O amanhecer encontrou Santa Bruma ainda acordada. Ninguém tinha dormido de verdade naquela noite; tinham apenas cochilado em cadeiras de praça, em soleiras de porta, em bancos de igreja, esperando a confirmação de que a meia-noite passara sem levar a cidade embora. Quando o sol tocou a torre, o sino bateu seis horas com um som limpo, quase alegre, e uma salva de palmas espontânea atravessou a praça como se fosse feriado."],
        ["npc1", "Eu passei anos imaginando este amanhecer. Imaginava com medo, porque imaginar com esperança doía mais. E agora ele está aqui, e eu estou aqui, viva, com o nome limpo e a terra de volta para quem ela sempre foi. Obrigada por não desistirem de uma velha que o papel tinha matado."],
        ["n", "A escritura verdadeira foi apreendida, copiada, fotografada e guardada em três lugares diferentes antes do café da manhã, porque Santa Bruma aprendera a lição. A Delegada Ramos abriu inquérito, os advogados de fora foram embora sem olhar para trás e os Vasconcellos, pela primeira vez em gerações, tiveram de responder perguntas em vez de fazê-las. Caio, dias depois, entregou documentos que ninguém sabia que existiam, num gesto tardio e imperfeito de quem tentava, enfim, sair da sombra da própria família."],
        ["p2", "A gente conseguiu, {p1}. Não só impedir a venda. A gente devolveu a cidade para ela mesma. Olha a Cida servindo café na praça, a Lúcia rindo, o Rafael sendo abraçado por gente que antes atravessava a rua para não falar com ele."],
        ["p1", "E olha a Helena. Sentada na fonte, no sol, como se sempre tivesse estado ali. Talvez, de algum jeito, ela sempre esteve. A cidade só precisava lembrar."],
        ["n", "Nos meses seguintes, haveria audiências, perícias, discussões e cansaço, porque a verdade, depois de dita, ainda precisa ser defendida em papel timbrado. Mas haveria também festa na praça, mutirão no moinho, crianças aprendendo na escola a história da terra comunal e um mural novo na parede do arquivo, com os nomes dos fundadores e, no centro, o rosto de Helena viva, sorrindo, como quem finalmente voltou para casa."],
        ["npc6", "Vocês dois chegaram aqui como forasteiros e vão embora, se forem, como parte da história. Santa Bruma não esquece quem ficou acordado por ela na noite mais longa."],
        ["p2", "A gente fica mais um pouco, Lúcia. Tem amanhecer demais para ver nesta cidade, e a gente perdeu muitos deles com medo. Agora é hora de recuperar, um por um, de mãos dadas."],
        ["n", "E foi assim, sem fogos de artifício nem discurso final, que a meia-noite perdeu. Perdeu para uma escritura antiga, para uma mulher viva, para uma testemunha de avental, para uma cidade que lembrou a própria voz e para duas pessoas que decidiram, juntas, que a verdade merecia ser dita em voz alta, na praça, antes que o sino batesse. FIM."]
      ]
    },
    "c7-final-2": {
      cena: "cena-8",
      final: true,
      falas: [
        ["n", "O amanhecer pegou vocês na estrada, a muitos quilômetros de Santa Bruma, com o céu clareando em faixas rosadas sobre a serra e o carro cheirando a café de posto e a roupa com fumaça. Helena dormia no banco de trás, enrolada num cobertor, com a respiração tranquila de quem, pela primeira vez em anos, não precisava acordar escondida."],
        ["p2", "A gente não expôs tudo, {p1}. Não teve praça aplaudindo, não teve delegada prendendo ninguém, não teve escritura lida em voz alta. Mas a Helena está livre, a gente está vivo e os Vasconcellos vão acordar sem a peça principal do plano deles."],
        ["p1", "Às vezes vencer é isso: tirar a pessoa do tabuleiro antes que o jogo acabe. A cidade ainda vai ter a luta dela, com papel, com tribunal, com o que for. Mas hoje, ninguém foi vendido junto com a terra."],
        ["n", "Vocês pararam num mirante para ver o sol nascer e dividiram um pão amanhecido em três, como uma família improvável formada pela fuga. Helena contou histórias da Santa Bruma antiga, de festas no moinho e de namoros na fonte, e riu no meio de uma frase, surpresa com o próprio riso, como quem reencontra um objeto querido que julgava perdido para sempre."],
        ["npc1", "Eu não sei para onde a gente vai, e, sinceramente, hoje isso não me assusta. Passei anos sabendo exatamente onde eu estava: escondida. Prefiro não saber, estando livre."],
        ["n", "Haveria perguntas depois, telefonemas, talvez um processo, talvez uma volta. A verdade guardada com vocês, em cópias e memórias, continuaria existindo como uma semente fora da terra, esperando a estação certa. Mas naquela manhã, com a estrada aberta e o passado diminuindo no retrovisor, a liberdade tinha um sabor simples e suficiente."],
        ["p2", "Dirige mais um pouco, {p1}. Até a próxima cidade, até o próximo café, até a gente decidir quem a gente é depois de Santa Bruma."],
        ["p1", "A gente é quem saiu junto, {p2}. E quem sai junto de uma noite dessas, não se separa por qualquer estrada. FIM."]
      ]
    },
    "c7-final-3": {
      cena: "cena-8",
      final: true,
      falas: [
        ["n", "O amanhecer em Santa Bruma foi bonito e estranho, como um quadro pendurado torto numa parede conhecida. A praça estava limpa, a faixa azul tinha sido retirada, a mesa da assinatura sumira e, para quem chegasse de fora, nada indicaria que, horas antes, uma cidade inteira estivera a um minuto de mudar de dono. Só quem sabia, sabia. E quem sabia, carregava aquilo no corpo."],
        ["p2", "A gente fez um acordo, {p1}. A Helena está segura, ninguém foi preso, parte da terra foi preservada no papel que eles assinaram com a gente. Eu repito isso para mim toda manhã, tentando decidir se foi sabedoria ou medo com nome bonito."],
        ["p1", "Talvez tenha sido os dois. A vida real raramente deixa a gente escolher entre o certo e o errado; geralmente é entre o errado e o pior. A gente escolheu o que protegia pessoas. O resto, a consciência cobra em prestações."],
        ["n", "Helena foi morar numa casinha clara, longe da praça, com jardim e vizinhos que a chamavam pelo nome sem baixar a voz. Ela parecia em paz na maioria dos dias, mas às vezes, ao entardecer, olhava na direção da torre e ficava quieta por muito tempo, como quem escuta um sino que só ela consegue ouvir."],
        ["npc1", "Não se culpem tanto, meus filhos. Vocês me deram anos de vida que eu não teria. Se a justiça completa não veio, que venha a vida possível. Ela também é uma forma de teimosia."],
        ["n", "Santa Bruma seguiu: com uma praça reformada, empregos novos e um silêncio antigo, agora com assinatura embaixo. Alguns moradores agradeciam; outros evitavam olhar para vocês na rua. E vocês aprenderam a conviver com aquela ambiguidade, sabendo que a verdade continuava guardada, em cópias escondidas e memórias vivas, esperando um dia em que falar custasse menos caro."],
        ["p2", "Um dia, {p1}, se a cidade estiver pronta, a gente conta tudo. Sem acordo, sem medo."],
        ["p1", "Um dia. Até lá, a gente vive com o que escolheu, juntos, sem fingir que foi fácil e sem deixar o silêncio virar esquecimento. FIM."]
      ]
    },
    "c7-final-4": {
      cena: "cena-8",
      final: true,
      falas: [
        ["n", "O amanhecer foi visto através das grades de uma janela alta, numa sala que cheirava a papel velho e a café requentado. Lá fora, Santa Bruma acordava para um dia comum, com padaria aberta e ônibus passando, como se a noite anterior tivesse sido apenas um boato exagerado. Dentro da delegacia, porém, a noite continuava, em depoimentos, assinaturas e perguntas repetidas."],
        ["npc4", "Vocês acusaram a pessoa errada, sem prova, diante da cidade inteira. Os Vasconcellos registraram queixa, os advogados deles estão trabalhando desde as três da manhã e, enquanto isso, a assinatura que vocês queriam impedir foi remarcada com toda a calma do mundo. Entendem o tamanho do estrago?"],
        ["p1", "Entendemos, delegada. A gente errou o nome, errou a hora e errou o jeito. Mas a história que a gente contou é verdadeira, mesmo que a gente tenha contado mal."],
        ["npc4", "História verdadeira contada mal vira munição para o outro lado. É assim que funciona, infelizmente. Vocês vão responder pelo tumulto e pela acusação, e eles vão usar isso para dizer que tudo o mais também era invenção."],
        ["n", "{p2} segurou a mão de {p1} sobre a mesa fria, e naquele gesto havia cansaço, vergonha e uma lealdade que nem a derrota conseguia diminuir. Eles tinham entrado naquela história querendo salvar uma cidade e saíam dela como réus, enquanto os verdadeiros culpados tomavam café da manhã na mansão, planejando a próxima data para a assinatura."],
        ["p2", "A gente vai sair daqui, {p1}. Vai responder, vai pagar o que tiver de pagar e vai voltar com prova, do jeito certo, sem grito e sem acusação errada."],
        ["p1", "Vai. Mas hoje, quem venceu foi a mentira bem assessorada. E essa é uma lição que eu nunca mais vou esquecer: verdade sem prova e sem calma pode virar a melhor defesa do culpado."],
        ["n", "Quando finalmente saíram, o sol já estava alto e a praça, vazia. Santa Bruma seguia com a própria vida, um pouco mais calada que antes, e vocês seguiram com a de vocês, carregando a certeza amarga de que estar certo não basta: é preciso provar, na hora certa, do jeito certo, diante das pessoas certas. FIM."]
      ]
    },
    "c7-final-5": {
      cena: "cena-5",
      final: true,
      falas: [
        ["n", "O fogo não perdoa hesitação. Ele consome madeira, papel, tecido e tempo com a mesma indiferença, e naquela noite, dentro do moinho velho, o tempo de vocês acabou entre uma chama e outra, entre uma porta trancada e uma janela que não abriu a tempo. Santa Bruma acordou com o cheiro de fumaça entrando pelas casas e com uma coluna escura subindo sobre o rio, marcando o lugar onde a verdade quase escapou."],
        ["npc3", "Eu tentei chegar. Juro que tentei. Vi a fumaça da trilha, corri pelo leito seco, gritei os nomes de vocês até perder a voz. Quando cheguei, já não havia porta para abrir. Só fogo, e gente olhando, e os homens deles fingindo surpresa."],
        ["n", "Disseram que foi acidente. Disseram que o moinho era velho, que havia material inflamável esquecido, que duas pessoas imprudentes entraram onde não deviam. A versão oficial coube num parágrafo, e o parágrafo foi repetido até parecer verdade, como tantas outras coisas em Santa Bruma."],
        ["npc2", "Acidente coisa nenhuma. Eu conheci vocês, eu sei por que estavam lá, eu sei quem preparou aquela armadilha. Se a cidade quiser fingir que não sabe, que finja. Eu vou contar esta história até o fim dos meus dias, para quem quiser e para quem não quiser ouvir."],
        ["n", "Helena, escondida mais uma vez, chorou em silêncio ao saber. A escritura, as provas, os planos, tudo o que dependia da coragem de duas pessoas comuns, ficou suspenso entre a fumaça e a memória de quem testemunhara. Os Vasconcellos adiaram a assinatura por respeito, disseram, e assinaram semanas depois, sem festa, sem praça cheia, sem ninguém para se recusar a sair da frente."],
        ["npc6", "Eles não morreram por uma terra. Morreram porque acreditaram que uma cidade podia ser salva por quem tivesse coragem de falar. Que Santa Bruma nunca esqueça o preço que foi pago por esse silêncio."],
        ["n", "Anos depois, crianças passariam diante das ruínas do moinho e ouviriam a história contada baixinho, como lenda, como aviso, como dívida. E talvez, um dia, alguém com a mesma teimosia e um pouco mais de sorte terminasse o que ficou interrompido entre as chamas. Mas naquela noite, a armadilha venceu, e o fogo escreveu o final que os Vasconcellos sempre quiseram: um final sem testemunhas. FIM."]
      ]
    },
    "c7-final-6": {
      cena: "cena-8",
      final: true,
      falas: [
        ["n", "A meia-noite chegou como sempre chega: sem pedir licença. O sino bateu uma, duas, três vezes, e a cada badalada Santa Bruma parecia ficar um pouco mais distante de si mesma. Quando a décima segunda badalada se dissolveu no ar frio da serra, a assinatura já estava feita, o carimbo já estava seco e a terra comunal já tinha, no papel, um dono novo."],
        ["p2", "Acabou o tempo, {p1}. Não foi falta de coragem, não foi falta de verdade. Foi o relógio. A gente correu, juntou prova, atravessou a cidade inteira, e mesmo assim a meia-noite chegou primeiro."],
        ["p1", "Eu fico repassando cada minuto, procurando onde a gente perdeu. Uma rua errada, uma conversa longa demais, uma hesitação. É cruel pensar que uma cidade inteira pode mudar de dono por causa de minutos."],
        ["n", "O amanhecer trouxe uma Santa Bruma aparentemente igual: a mesma fonte, a mesma torre, as mesmas ruas de pedra. Mas havia placas novas sendo medidas, cercas sendo planejadas e um silêncio diferente nas conversas da padaria, o silêncio de quem percebeu, tarde demais, que o que era de todos agora precisaria de permissão para ser usado."],
        ["npc1", "Não se culpem sozinhos, meus filhos. Essa derrota foi construída durante anos, por muita gente calada, inclusive por mim, que me escondi. Vocês foram os únicos que tentaram correr contra o relógio. Isso não apaga a derrota, mas muda o nome dela: não foi covardia, foi tempo."],
        ["n", "Haveria, depois, advogados, recursos, audiências e a longa paciência dos tribunais. Talvez um dia a fraude fosse desfeita; talvez a cidade aprendesse a viver com a cerca nova. O que não haveria era aquela noite de volta, aquela praça cheia, aquela última chance antes do sino. O tempo, uma vez esgotado, não devolve os minutos que levou."],
        ["p2", "Então a gente continua daqui, {p1}. Com a verdade guardada, com a Helena viva e com a lição mais dura de todas: na próxima vez, a gente começa antes. Muito antes."],
        ["p1", "Na próxima vez, a gente não deixa a meia-noite decidir. Hoje, ela venceu. Mas vencer uma noite não é vencer a história inteira. FIM."]
      ]
    }
  }
};
