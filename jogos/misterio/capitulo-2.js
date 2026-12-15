window.MISTERIO_CAPITULOS = window.MISTERIO_CAPITULOS || {};
window.MISTERIO_CAPITULOS[2] = {
  numero: 2,
  titulo: "Primeiras perguntas",
  inicio: "c2-inicio",
  nos: {
    "c2-inicio": {
      cena: "cena-2",
      falas: [
        ["n","A porta da pousada bate atrás de {p1} e {p2} com um estalo seco, e o sino de latão sobre o balcão continua tremendo muito depois de o vento já ter ficado do lado de fora."],
        ["n","Cida surge da cozinha enxugando as mãos no avental. Ela olha primeiro para as roupas encharcadas, depois para a rua vazia através do vidro, como quem confere se a tempestade trouxe mais alguém junto."],
        ["npc2","Vocês voltaram depressa demais para quem saiu só para dar uma volta. Sentem perto do fogão antes que pingue água no assoalho inteiro, e me contem o que aconteceu lá fora."],
        ["p1","A gente encontrou uma mulher na rua, Cida. Ela sabia nossos nomes, sabia em que quarto estamos, e disse que precisamos sair de Santa Bruma antes da meia-noite."],
        ["p2","Quando a luz do poste falhou, ela simplesmente sumiu. Não ouvimos passos, não vimos para onde foi. Só ficou o aviso, repetindo na cabeça como se ainda estivesse aqui."],
        ["npc2","Antes da meia-noite... Quem anda por aí distribuindo prazo para visitante em noite de tempestade? Descrevam essa mulher sem enfeitar, porque nesta cidade boato cresce mais rápido que mato depois da chuva."]
      ],
      escolhas: [
        {"texto":"Contar tudo com calma, desde o primeiro encontro na rua","para":"c2-cida-calma","custo":3},
        {"texto":"Perguntar direto se ela conhece a mulher do aviso","para":"c2-cida-direto","custo":2},
        {"texto":"Esperar em silêncio e observar a reação de Cida","para":"c2-cida-silencio","custo":2}
      ]
    },
    "c2-cida-calma": {
      cena: "cena-2",
      falas: [
        ["p1","Ela estava perto da esquina, sem guarda-chuva, como se a chuva não fosse problema dela. Falou baixo, sem pressa, e mesmo assim parecia que cada palavra tinha hora marcada para acabar."],
        ["p2","Disse que a estrada fecha quando o rio sobe e que, se a gente ficasse, ia acabar preso no meio de uma história que não começou com a gente. Depois pediu para não confiar em papel assinado."],
        ["npc2","Papel assinado... Isso é frase de gente antiga daqui. Os novos falam em contrato, em projeto, em desenvolvimento. Quem cresceu ouvindo a água do rio sabe que papel também afoga."],
        ["n","Cida coloca duas xícaras na mesa sem perguntar se querem. O chá cheira a erva-doce e fumaça de lenha, mas as mãos dela demoram um instante a mais sobre a bandeja, como se escutassem outra conversa."]
      ],
      escolhas: [
        {"texto":"Repetir as palavras exatas que ela usou sobre a meia-noite","para":"c2-cida-mulher","custo":2},
        {"texto":"Perguntar por que a estrada e o rio preocupam tanto a cidade","para":"c2-cida-chuva","custo":3}
      ]
    },
    "c2-cida-direto": {
      cena: "cena-2",
      falas: [
        ["p2","Cida, sem rodeio: existe alguma mulher em Santa Bruma que todo mundo evita nomear? Porque o jeito que ela falou parecia de quem já foi apagada das conversas faz tempo."],
        ["n","A pergunta acerta antes de terminar. Cida para de enxugar as mãos, dobra o pano com um cuidado exagerado e só então levanta os olhos, já com a resposta ensaiada de quem se defende."],
        ["npc2","Nesta cidade todo mundo evita nomear metade das coisas. Evitam o rio quando sobe, evitam a casa grande quando a luz acende, evitam parente quando a herança aparece. Isso não quer dizer nada."],
        ["p1","Quer dizer alguma coisa, sim. A senhora não perguntou como ela era. Perguntou o que ela disse, como se já soubesse quem poderia aparecer numa noite dessas."]
      ],
      escolhas: [
        {"texto":"Descrever a mulher e esperar Cida reconhecer alguém","para":"c2-cida-mulher","custo":2},
        {"texto":"Perguntar quem é a família da casa grande","para":"c2-cida-familia","custo":3}
      ]
    },
    "c2-cida-silencio": {
      cena: "cena-2",
      falas: [
        ["n","Ninguém fala por alguns segundos. Lá fora, a calha despeja água num balde de zinco com um ritmo irregular, e cada gota parece marcar uma pergunta que ainda não foi feita."],
        ["n","Cida sustenta o olhar por um tempo, depois desvia para a janela. O reflexo dela no vidro escuro parece mais velho, cercado pela rua molhada e pelas luzes fracas da praça ao longe."],
        ["npc2","Silêncio também é resposta, meus filhos. E o de vocês está dizendo que a mulher falou coisa séria. Se fosse só um susto, já teriam rido e pedido toalha seca."],
        ["p1","A gente não quer acusar ninguém, Cida. Só não dá para fingir que foi imaginação e ir dormir enquanto a cidade inteira parece saber de algo que esconde de visitante."]
      ],
      escolhas: [
        {"texto":"Contar o aviso e observar se Cida reconhece a mulher","para":"c2-cida-mulher","custo":2},
        {"texto":"Perguntar o que a tempestade costuma revelar em Santa Bruma","para":"c2-cida-chuva","custo":3}
      ]
    },
    "c2-cida-chuva": {
      cena: "cena-2",
      falas: [
        ["npc2","Quando o rio sobe, Santa Bruma fica ilhada de um jeito que mapa nenhum mostra. A ponte baixa some, a estrada de terra vira lama e quem está dentro precisa resolver tudo com quem está dentro."],
        ["npc2","É por isso que aviso de meia-noite mexe comigo. Não é hora de relógio, é hora de água. Depois que a correnteza cobre a passagem, nem prefeito, nem delegada, nem santo de igreja tira ninguém daqui."],
        ["p2","Então ela não estava falando de um prazo qualquer. Estava falando do momento em que a gente perde a chance de ir embora e vira parte do problema."],
        ["npc2","Ou do momento em que vocês viram testemunha. Testemunha de fora incomoda mais, porque não deve favor para ninguém e pode contar a história sem pedir licença para a família certa."]
      ],
      escolhas: [
        {"texto":"Voltar à mulher e pedir que Cida diga quem ela pode ser","para":"c2-cida-mulher","custo":2},
        {"texto":"Pedir para ver o livro de registro da pousada","para":"c2-separacao-sugestao","custo":3}
      ]
    },
    "c2-cida-familia": {
      cena: "cena-2",
      falas: [
        ["npc2","Casa grande é a dos Vasconcellos, no alto, onde a luz nunca apaga de uma vez. Dona Lúcia manda no nome, o neto Caio manda na pressa, e o resto da cidade aprendeu a baixar a voz."],
        ["p1","Eles têm alguma coisa a ver com terras, com o rio, com papel assinado? A mulher falou como se uma assinatura pudesse prender a cidade inteira sem precisar de cerca."],
        ["npc2","Têm a ver com tudo que rende. Terra perto da água, caminho do moinho, margem onde o povo sempre plantou e pescou. Quando uma família quer comprar o que era de todos, primeiro precisa convencer que nunca foi de ninguém."],
        ["p2","Isso soa menos como negócio e mais como uma história antiga sendo reescrita. Quem perdeu nessa reescrita, Cida? Quem saiu da cidade ou quem ficou sem poder falar?"]
      ],
      escolhas: [
        {"texto":"Insistir na identidade da mulher que fez o aviso","para":"c2-cida-mulher","custo":2},
        {"texto":"Pedir para consultar o livro de registro da pousada","para":"c2-separacao-sugestao","custo":3}
      ]
    },
    "c2-cida-mulher": {
      cena: "cena-2",
      falas: [
        ["p1","Ela tinha o cabelo preso, um casaco escuro até os joelhos e uma cicatriz fina perto da sobrancelha. Falava como quem conhecia cada pedra da rua, mas olhava para as casas como quem não podia entrar."],
        ["p2","E usava um medalhão? Não deu para ver direito. Havia alguma coisa brilhando no pescoço quando o poste acendeu, antes de apagar de novo e levar ela junto com a luz."],
        ["n","Cida fica imóvel. Não é o susto teatral de quem ouve um fantasma; é o reconhecimento lento de quem passou anos treinando para não reagir àquela descrição."],
        ["npc2","Cicatriz na sobrancelha... Vocês têm certeza? Porque certeza é palavra perigosa aqui. Muita gente confunde sombra com lembrança quando a chuva bate forte no telhado."],
        ["p1","Tenho certeza do que vi, Cida. E, pelo seu rosto, a senhora também tem. Quem é ela? Por que todo mundo age como se essa mulher não devesse existir mais?"]
      ],
      escolhas: [
        {"texto":"Perguntar o nome dela sem deixar Cida desviar","para":"c2-cida-nome","custo":2},
        {"texto":"Detalhar a roupa, a voz e o jeito de andar dela","para":"c2-cida-descricao","custo":3},
        {"texto":"Perguntar há quanto tempo ela não aparece na cidade","para":"c2-cida-horario","custo":2}
      ]
    },
    "c2-cida-nome": {
      cena: "cena-2",
      falas: [
        ["npc2","Se for quem eu penso, o nome dela não se fala alto depois que escurece. Não por superstição, entendam. É porque nome chama parente, chama dívida, chama gente que prefere a história enterrada."],
        ["p2","A gente já ouviu o aviso dela. Esconder o nome agora não protege ninguém, só deixa a gente andando no escuro enquanto todo mundo sabe onde pisa."],
        ["npc2","Helena. Pronto. Helena Vasconcellos, se ainda couber sobrenome nela. A cidade deu essa mulher como morta há doze anos, com missa, com luto e com papel passado em cartório."],
        ["n","O nome muda o ar da sala. Até o relógio parece hesitar entre um tique e outro, e Cida cruza os braços como quem acabou de abrir uma porta que passou anos mantendo trancada."],
        ["p1","Morta há doze anos, mas falando com a gente na rua há dez minutos. Ou alguém está usando a história dela, ou Santa Bruma enterrou uma pessoa viva no papel."]
      ],
      escolhas: [
        {"texto":"Perguntar como Helena teria morrido, segundo a cidade","para":"c2-cida-reacao","custo":3},
        {"texto":"Confrontar a descrição com o que Cida lembra de Helena","para":"c2-cida-descricao","custo":2}
      ]
    },
    "c2-cida-descricao": {
      cena: "cena-2",
      falas: [
        ["p2","Ela não parecia uma aparição de história de terror. Tinha lama na barra do casaco, respirava rápido e segurava a própria mão como quem tenta não tremer na frente de estranhos."],
        ["npc2","Helena fazia isso desde menina. Quando queria esconder medo, apertava os dedos até a unha marcar a palma. Eu reconheceria esse gesto mesmo sem ver o rosto, e é isso que me assusta."],
        ["p1","Então não era alguém fantasiado de lenda local. Era uma pessoa com medo de verdade, pedindo para a gente sair antes que alguma coisa acontecesse com ela ou conosco."],
        ["npc2","Medo de verdade não combina com morta de papel. Combina com quem vive escondido e só sai quando a tempestade cobre o barulho dos passos e apaga a luz das esquinas."]
      ],
      escolhas: [
        {"texto":"Perguntar por que Helena viveria escondida por tanto tempo","para":"c2-cida-reacao","custo":3},
        {"texto":"Perguntar quando foi a última vez que alguém a viu","para":"c2-cida-horario","custo":2}
      ]
    },
    "c2-cida-horario": {
      cena: "cena-2",
      falas: [
        ["npc2","Doze anos é o tempo oficial. Mas oficial, aqui, quer dizer o que foi carimbado, não necessariamente o que aconteceu. Houve uma noite de rio alto, uma busca curta e um caixão que ninguém abriu."],
        ["p1","Um caixão fechado, uma família poderosa e uma mulher que reaparece avisando visitante para fugir. Isso não parece luto, Cida. Parece um acordo que alguém quebrou agora."],
        ["npc2","Acordo é palavra limpa demais. Às vezes é cansaço. Às vezes é ameaça repetida até a pessoa aceitar sumir para os outros poderem continuar vendendo, mandando e dormindo em paz."],
        ["p2","E por que voltar justo hoje, justo para falar com a gente? Se ela se escondeu por doze anos, alguma coisa mudou nesta noite a ponto de valer o risco."],
        ["npc2","Mudou a água, mudou a pressa da família, mudou a visita de vocês. Gente de fora enxerga o que morador aprendeu a não ver. Talvez Helena tenha escolhido testemunha, não salvador."]
      ],
      escolhas: [
        {"texto":"Perguntar o que a família Vasconcellos quer vender agora","para":"c2-cida-reacao","custo":3},
        {"texto":"Pedir o livro de registro para checar quem passou pela pousada","para":"c2-separacao-sugestao","custo":2}
      ]
    },
    "c2-cida-reacao": {
      cena: "cena-2",
      falas: [
        ["npc2","Eu não devia ter dito o nome. Amanhã, se perguntarem, vocês ouviram de qualquer boca menos da minha. Não por covardia, entendam: eu ainda moro aqui quando a estrada abrir e vocês forem embora."],
        ["p1","A gente não veio para expor a senhora, Cida. Mas também não dá para aceitar o aviso, fazer as malas e deixar Helena sozinha com quem quer ela morta no papel."],
        ["npc2","Vocês falam bonito, mas coragem de visitante às vezes vira problema de morador. Se forem mexer nisso, mexam com prova. Boato a família desmente; documento, ela precisa explicar."],
        ["p2","Documento de quê? Da morte dela, das terras, da água? A mulher falou de papel assinado como se uma folha pudesse decidir quem pertence a Santa Bruma e quem deve sumir."],
        ["npc2","Comecem pelo que está perto. Meu livro de registro guarda quem dormiu aqui, quem pagou, quem saiu sem assinar. Gente some, mas letra em livro velho costuma ficar esperando quem saiba ler."]
      ],
      escolhas: [
        {"texto":"Aceitar a dica e pedir o livro de registro agora","para":"c2-separacao-sugestao","custo":2},
        {"texto":"Fazer uma última pergunta sobre Helena antes de investigar","para":"c2-cida-ultima-pergunta","custo":3},
        {"texto":"Perguntar quem mais na cidade ainda fala de Helena","para":"c2-cida-ultima-pergunta","custo":2}
      ]
    },
    "c2-cida-ultima-pergunta": {
      cena: "cena-2",
      falas: [
        ["p2","Se Helena está viva, quem ela procuraria primeiro? Alguém da família, alguém da igreja, alguém que guardou prova durante esses doze anos sem coragem de mostrar?"],
        ["npc2","Ela procuraria quem não deve favor. Por isso falou com vocês na rua, não comigo na porta. Eu devo favor, devo silêncio, devo até o telhado novo desta pousada a gente que cobra sem recibo."],
        ["p1","Então o aviso não foi só para proteger a gente. Foi um jeito de colocar a história nas mãos de quem pode sair da cidade e contar sem ser calado no dia seguinte."],
        ["npc2","Talvez. Ou foi o jeito dela de dizer que a meia-noite não é só da água. Tem reunião, tem assinatura, tem gente esperando a tempestade para fazer o que não faria com a praça cheia."]
      ],
      escolhas: [
        {"texto":"Ir ao livro de registro antes que o carro volte","para":"c2-separacao-sugestao","custo":2},
        {"texto":"Perguntar quem costuma vigiar a pousada em noite assim","para":"c2-separacao-sugestao","custo":3}
      ]
    },
    "c2-separacao-sugestao": {
      cena: "cena-2",
      falas: [
        ["npc2","O livro fica na gaveta do balcão, mas não vou entregar na frente da janela. Se querem olhar, olhem como quem procura um recibo perdido, sem alarde e sem espalhar página pela sala."],
        ["p1","E o quintal? A mulher sumiu na direção dos fundos, entre a cerca e o beco. Se ela passou por aqui, pode ter deixado pegada, tecido, qualquer sinal que a chuva ainda não apagou."],
        ["p2","A gente pode se separar por alguns minutos: uma parte examina o livro com a Cida, a outra procura o quintal com a lanterna. Ganhamos tempo, mas cada um fica sem o outro por perto."],
        ["npc2","Separar em noite assim é decisão de vocês. Só não gritem meu nome se acharem alguma coisa. Batem na porta da cozinha duas vezes, como hóspede pedindo água, e eu abro sem acender tudo."]
      ],
      escolhas: [
        {"texto":"Separar-se por alguns minutos para cobrir livro e quintal","para":"c2-separacao","custo":1},
        {"texto":"Ficar juntos e examinar apenas o livro de registro","para":"c2-livro-aberto","custo":3}
      ]
    },
    "c2-separacao": {
      cena: "cena-2",
      falas: [
        ["n","Cida entrega a lanterna com a mão firme e aponta os dois caminhos sem dizer palavra: o balcão, onde o livro dorme entre recibos, e a porta dos fundos, onde a chuva desenha cortinas no quintal."],
        ["p1","A gente se encontra aqui em poucos minutos, aconteça o que acontecer. Se algo parecer errado, volta sem discutir e sem tentar bancar herói de cidade desconhecida."],
        ["p2","Combinado. Nada de seguir sombra sozinho, nada de abrir porta trancada, nada de confiar em quem aparecer chamando pelo nome como se já fosse amigo."],
        ["npc2","E lembrem: livro se lê pela falta, quintal se lê pelo rastro. Quem procura só o que espera encontrar acaba voltando com a história que trouxe de casa, não com a que a cidade escondeu."]
      ],
      separacao: {
        "custo": 4,
        "opcoes1": [
          {
            "texto": "Examinar o livro de registro da pousada",
            "pista": "registro",
            "flag": "examinou-livro"
          },
          {
            "texto": "Procurar rastros no quintal dos fundos",
            "pista": "medalhao",
            "flag": "procurou-quintal"
          }
        ],
        "opcoes2": [
          {
            "texto": "Examinar o livro de registro da pousada",
            "pista": "registro",
            "flag": "examinou-livro"
          },
          {
            "texto": "Procurar rastros no quintal dos fundos",
            "pista": "medalhao",
            "flag": "procurou-quintal"
          }
        ],
        "resultados": {
          "0-0": "c2-sep-ambos-livro",
          "0-1": "c2-sep-divididos-a",
          "1-0": "c2-sep-divididos-b",
          "1-1": "c2-sep-ambos-quintal"
        }
      }
    },
    "c2-sep-ambos-livro": {
      cena: "cena-2",
      falas: [
        ["n","Juntos diante do balcão, {p1} e {p2} folheiam o livro sob a luz baixa enquanto Cida finge arrumar copos. As páginas cheiram a mofo, café e tinta antiga, e cada nome parece guardar uma estação inteira."],
        ["p1","Aqui tem uma página arrancada bem no mês em que Helena teria morrido. Não cortaram com tesoura; rasgaram com pressa, deixando fiapos de papel presos na costura do livro."],
        ["p2","E na página seguinte, alguém reescreveu os hóspedes com outra letra, tentando imitar a sua, Cida. Só que esqueceu que a senhora sempre marca o dia da semana ao lado da data."],
        ["npc2","Eu percebi anos depois, quando já não adiantava gritar. Quem mexeu aí sabia que eu guardava o livro, mas não sabia como eu escrevia. Isso me diz que não foi gente da casa."]
      ],
      escolhas: [
        {"texto":"Comparar a página rasgada com as assinaturas seguintes","para":"c2-livro-falta","custo":3},
        {"texto":"Perguntar a Cida quem teve acesso ao balcão naquela época","para":"c2-cida-ultima","custo":2}
      ]
    },
    "c2-sep-divididos-a": {
      cena: "cena-2",
      falas: [
        ["n","Quando se reencontram na cozinha, um traz o cheiro de papel velho nas mãos e o outro traz lama até a barra da roupa. Cida fecha a porta com o ombro e espera sem interromper."],
        ["p1","No livro, falta uma página do mês da suposta morte de Helena. A página seguinte foi reescrita por outra mão, com datas copiadas e um cuidado que entrega o medo de quem falsificou."],
        ["p2","No quintal, achei pegadas recentes indo para o beco e um medalhão preso no arame da cerca. Não é enfeite novo: o metal está gasto, e o fecho foi arrebentado na pressa."],
        ["npc2","Medalhão de Helena tinha uma flor gravada por dentro, coisa de mãe para filha. Se esse é o dela, ela não sumiu como fantasma. Saiu correndo de alguém, ou de alguma lembrança."]
      ],
      escolhas: [
        {"texto":"Juntar as duas pistas e decidir o próximo passo","para":"c2-livro-falta","custo":2},
        {"texto":"Mostrar o medalhão a Cida e confirmar o detalhe da flor","para":"c2-cida-ultima","custo":3}
      ]
    },
    "c2-sep-divididos-b": {
      cena: "cena-2",
      falas: [
        ["n","O reencontro acontece em voz baixa, entre o fogão apagado e a porta dos fundos ainda pingando. Cada um volta com uma metade da noite, e as metades não combinam por acaso."],
        ["p2","O livro tem uma página arrancada e outra reescrita com letra imitada. Quem fez isso queria apagar um nome sem deixar a pousada vazia naquela semana, como se hóspede inventado escondesse gente de verdade."],
        ["p1","E no quintal havia um medalhão enganchado na cerca, perto de pegadas que a chuva já estava desfazendo. Alguém passou correndo por ali pouco antes de a gente voltar para dentro."],
        ["npc2","Então ela esteve aqui, ou alguém quis que vocês pensassem que esteve. Em Santa Bruma, até prova pode ser armadilha quando a família certa aprende a plantar pista."]
      ],
      escolhas: [
        {"texto":"Analisar o que a página faltante pode ter escondido","para":"c2-livro-falta","custo":3},
        {"texto":"Perguntar a Cida se o medalhão pode ter sido plantado","para":"c2-cida-ultima","custo":2}
      ]
    },
    "c2-sep-ambos-quintal": {
      cena: "cena-2",
      falas: [
        ["n","No quintal, a lanterna recorta poças, folhas grudadas e a cerca torta que separa a pousada do beco. A chuva cai fina agora, o bastante para brilhar no feixe e esconder o resto."],
        ["p1","Pegadas aqui, indo e voltando. Alguém esperou perto da porta da cozinha, depois correu quando a gente entrou. Não é rastro de quem passeia; é de quem escuta e foge."],
        ["p2","E isto ficou preso no arame: um medalhão antigo, com o fecho rompido. Se caiu na fuga, Helena passou por aqui. Se foi deixado, alguém quer que a gente siga esse caminho."],
        ["npc2","Vocês não olharam o livro, então não sabem o que o papel diz. Mas esse medalhão eu conheço. Helena não tirava do pescoço nem para nadar no rio quando era menina."]
      ],
      escolhas: [
        {"texto":"Voltar para dentro e pensar no que o medalhão prova","para":"c2-livro-falta","custo":2},
        {"texto":"Perguntar a Cida por que Helena nunca tirava o medalhão","para":"c2-cida-ultima","custo":3}
      ]
    },
    "c2-livro-aberto": {
      cena: "cena-2",
      falas: [
        ["n","Cida tira o livro da gaveta com as duas mãos, como quem carrega uma travessa cheia. A capa de couro está rachada nas bordas e o nome da pousada, pintado à mão, já quase sumiu."],
        ["npc2","Aqui está minha vida inteira em letra torta. Quem chegou, quem pagou, quem fugiu devendo, quem voltou anos depois fingindo que nunca tinha estado em Santa Bruma."],
        ["p1","A gente procura a época em que Helena teria morrido. Se ela passou pela pousada, se alguém pagou por um quarto sem nome, se houve hóspede que não combinava com a estação."],
        ["p2","E procura também o contrário: semana vazia demais, página limpa demais, silêncio onde deveria haver movimento. Às vezes o que falta no registro grita mais alto que assinatura."]
      ],
      escolhas: [
        {"texto":"Procurar a página do mês da suposta morte de Helena","para":"c2-livro-pagina","custo":4,"pista":"registro"},
        {"texto":"Comparar as assinaturas de anos diferentes","para":"c2-livro-assinatura","custo":3}
      ]
    },
    "c2-livro-pagina": {
      cena: "cena-2",
      falas: [
        ["p2","Aqui. A página foi arrancada e a seguinte foi reescrita. Reparem: as datas estão certas, mas os dias da semana sumiram, e Cida sempre anotava o dia ao lado de cada chegada."],
        ["npc2","Eu anoto porque feira, missa e rio mudam o movimento da casa. Quem copiou meu livro sabia copiar nome, mas não sabia viver minha rotina. Foi alguém de fora da pousada, com acesso e pressa."],
        ["p1","Isso é prova de adulteração, mesmo sem a página original. Alguém apagou quem esteve aqui naquela semana e inventou hóspedes para a casa não parecer vazia."],
        ["n","A borda rasgada guarda fiapos claros contra o papel amarelado. É uma ferida pequena no livro, mas suficiente para mostrar que a história oficial de Santa Bruma foi costurada à mão."]
      ],
      escolhas: [
        {"texto":"Examinar os detalhes da página reescrita com atenção","para":"c2-registro-detalhe","custo":3},
        {"texto":"Perguntar o que a página arrancada provavelmente escondia","para":"c2-livro-falta","custo":2}
      ]
    },
    "c2-registro-detalhe": {
      cena: "cena-2",
      falas: [
        ["p1","Os nomes inventados são comuns demais: Silva, Santos, Oliveira, todos sem cidade de origem. Quem falsificou queria preencher linha, não criar pessoa que alguém pudesse procurar depois."],
        ["p2","E os valores pagos são redondos, sem troco, sem fiado, sem observação. Na sua letra, Cida, sempre tem um comentário: pagou com peixe, deve uma diária, chegou de carona."],
        ["npc2","Porque gente de verdade deixa bagunça no papel. Mentira bem feita deixa tudo limpo. Foi assim com a morte de Helena também: limpa, rápida e sem corpo para atrapalhar."],
        ["n","Um nome quase apagado no rodapé chama atenção: uma inicial, um borrão de tinta e a palavra rio escrita com letra menor, como anotação feita depois, quando ninguém mais olhava."],
        ["p1","Se a página original falava do rio, talvez Helena não tenha morrido nele. Talvez tenha atravessado, fugido ou sido levada para o outro lado enquanto a cidade ensaiava o luto."]
      ],
      escolhas: [
        {"texto":"Guardar os detalhes e decidir sair para a praça","para":"c2-livro-falta","custo":2},
        {"texto":"Perguntar a Cida sobre a anotação com a palavra rio","para":"c2-cida-ultima","custo":3}
      ]
    },
    "c2-livro-assinatura": {
      cena: "cena-2",
      falas: [
        ["p2","As assinaturas mudam com os anos, mas a sua letra, Cida, tem um jeito próprio de fechar o a e de sublinhar o total. Nesta página aqui, alguém tentou imitar e exagerou no capricho."],
        ["npc2","Capricho é o que entrega. Eu escrevo cansada, com a panela no fogo e hóspede chamando. Quem fez isso estava sentado, com tempo, copiando minha mão como quem copia desenho."],
        ["p1","Então houve planejamento. Não foi um rasgo de pânico na noite da suposta morte; foi uma limpeza feita depois, quando a história já precisava parecer antiga e indiscutível."],
        ["n","Cida fecha o livro por um instante e apoia a palma na capa, como quem pede desculpa ao objeto. Quando reabre, vai direto à página adulterada, sem precisar procurar."]
      ],
      escolhas: [
        {"texto":"Olhar a página adulterada e guardar os detalhes","para":"c2-registro-detalhe","custo":3,"pista":"registro"},
        {"texto":"Perguntar quem poderia ter sentado para falsificar o livro","para":"c2-livro-falta","custo":2}
      ]
    },
    "c2-livro-falta": {
      cena: "cena-2",
      falas: [
        ["p1","O que falta aqui não é só uma página. Falta uma semana inteira da cidade: quem chegou, quem saiu, quem pagou para não ser lembrado e quem foi apagado para a história caber."],
        ["npc2","E falta coragem minha, se querem saber. Eu guardei o livro, mas não mostrei para delegada nenhuma. Na época, delegada era outra, prefeito era outro, e o medo era o mesmo com roupa diferente."],
        ["p2","Agora a gente precisa de gente na praça, de testemunha acordada, de saber quem manda hoje e quem finge que não manda. Ficar só na pousada deixa a cidade contar a versão dela sem plateia."],
        ["npc2","Vão para a praça, então. Mas não cheguem perguntando por Helena como quem procura endereço. Perguntem pela estrada, pelo rio, pela reunião. Deixem os outros entregarem o nome sozinhos."]
      ],
      escolhas: [
        {"texto":"Ouvir o último conselho de Cida antes de sair","para":"c2-cida-ultima","custo":2},
        {"texto":"Sair direto para a rua em direção à praça","para":"c2-praca-saida","custo":3}
      ]
    },
    "c2-cida-ultima": {
      cena: "cena-2",
      falas: [
        ["npc2","Escutem bem: em Santa Bruma, quem sorri primeiro nem sempre é quem ajuda. Tem gente que oferece café para ouvir, gente que oferece carona para desviar e gente que oferece silêncio cobrando depois."],
        ["p1","E em quem a senhora confiaria, se tivesse que escolher hoje, com a água subindo e Helena aparecendo depois de doze anos de morte oficial?"],
        ["npc2","Eu confiaria em quem faz pergunta incômoda para o lado forte também. Delegada nova, prefeito velho de cargo, arquivista calado: cada um guarda um pedaço. Nenhum guarda a verdade inteira sozinho."],
        ["p2","Então a gente não procura um salvador. Procura contradição. Onde as versões não encaixarem, é ali que a história verdadeira está tentando respirar."]
      ],
      escolhas: [
        {"texto":"Sair para a praça seguindo o conselho de Cida","para":"c2-praca-saida","custo":3},
        {"texto":"Perguntar o caminho mais discreto até a praça","para":"c2-praca-saida","custo":2}
      ]
    },
    "c2-praca-saida": {
      cena: "cena-1",
      falas: [
        ["n","A rua desce em direção à praça como um riacho improvisado. Água marrom corre junto ao meio-fio, carregando folhas, tampinhas e um cartaz rasgado que promete futuro em letras já desbotadas."],
        ["p2","Repara nas janelas. Tem luz acesa em casa demais para uma cidade que deveria estar dormindo. E quase toda cortina se mexe quando a gente passa, como se a rua fosse um palco."],
        ["p1","Visitante em Santa Bruma vira notícia antes de virar pessoa. Se Helena falou com a gente, talvez já tenha gente sabendo, gente esperando para ver se a gente foge ou pergunta."],
        ["n","Um cachorro atravessa a rua com a barriga molhada e some no beco da farmácia fechada. Ao longe, o sino da igreja marca uma hora que ninguém confere, porque todos já sabem que o tempo está curto."],
        ["p2","Então vamos perguntar. Não por Helena de cara, como a Cida disse. Pela estrada, pelo rio, pela reunião que ninguém anunciou. Quem tiver medo da pergunta vai entregar mais que quem responder."]
      ],
      escolhas: [
        {"texto":"Seguir para a praça e observar quem ainda está acordado","para":"c2-praca-chegada","custo":3},
        {"texto":"Parar sob a marquise e escutar a rua antes de aparecer","para":"c2-praca-chegada","custo":2}
      ]
    },
    "c2-praca-chegada": {
      cena: "cena-3",
      falas: [
        ["n","A praça de Santa Bruma é um quadrado de pedra cercado por casas baixas, uma igreja de torre estreita e um coreto onde a chuva bate como dedos impacientes sobre madeira oca."],
        ["n","Apesar da hora e da tempestade, há gente sob as marquises: dois homens perto da banca fechada, uma mulher com criança no colo na porta da padaria, rapazes de capa de chuva junto ao chafariz seco."],
        ["p1","Isso não é cidade dormindo. É cidade esperando. Esperando a água baixar, esperando uma notícia, ou esperando alguém mandar todo mundo para casa com uma explicação pronta."],
        ["p2","Olha a igreja: porta entreaberta, luz acesa lá dentro. E o sino tocou fora de hora. Alguém chamou gente para cá, ou alguém quer que pareça que chamou."]
      ],
      escolhas: [
        {"texto":"Aproximar-se dos moradores perto da banca","para":"c2-moradores","custo":2},
        {"texto":"Ir até a porta entreaberta da igreja","para":"c2-igreja-porta","custo":3},
        {"texto":"Olhar para a torre e perguntar quem tocou o sino","para":"c2-sino","custo":2}
      ]
    },
    "c2-moradores": {
      cena: "cena-3",
      falas: [
        ["n","Perto da banca fechada, um homem de boné molhado finge ler um jornal encharcado, enquanto uma senhora de xale segura uma sacola vazia como escudo. Nenhum dos dois parece ter saído para comprar nada."],
        ["p1","Boa noite. A gente está hospedado na pousada da Cida e ouviu que a estrada pode fechar antes da meia-noite. Vocês sabem se ainda dá para sair de Santa Bruma hoje?"],
        ["n","A pergunta simples produz um silêncio complicado. O homem olha para a senhora, a senhora olha para a igreja, e os dois respondem ao mesmo tempo, com versões que não combinam."],
        ["p2","Um diz que a ponte já fechou, outro diz que só fecha depois da meia-noite. Vocês estão falando da mesma estrada ou cada um está repetindo o aviso que recebeu de alguém diferente?"]
      ],
      escolhas: [
        {"texto":"Insistir com gentileza e perguntar quem avisou cada um","para":"c2-moradores-conversa","custo":3},
        {"texto":"Recuar e esperar a autoridade que eles mencionaram","para":"c2-delegada-chega","custo":2}
      ]
    },
    "c2-moradores-conversa": {
      cena: "cena-3",
      falas: [
        ["p2","A gente não quer colocar ninguém em encrenca. Só precisamos saber se o aviso de sair antes da meia-noite veio da prefeitura, da delegacia ou de alguém que passou pela rua mais cedo."],
        ["n","A palavra alguém faz a senhora do xale respirar fundo. Ela não diz nome nenhum, mas a mão dela sobe ao pescoço, procurando um colar que talvez tenha usado a vida inteira."],
        ["p1","Teve mulher avisando gente na rua hoje? Não precisa dizer quem. Só confirma se a gente não foi a única visita a receber prazo em noite de tempestade."],
        ["n","O homem do boné responde olhando para o chão molhado: diz que Santa Bruma tem costume de avisar tarde e culpar cedo. A senhora completa, quase sem voz, que quem volta depois de morto não volta por saudade."],
        ["p2","Então o nome já está na praça, mesmo que ninguém queira pronunciar. A cidade inteira está esperando para ver quem vai ter coragem de dizer Helena em voz alta primeiro."]
      ],
      escolhas: [
        {"texto":"Esperar na praça até a autoridade aparecer","para":"c2-delegada-chega","custo":2},
        {"texto":"Ir à porta da igreja antes que a conversa se feche","para":"c2-igreja-porta","custo":3}
      ]
    },
    "c2-igreja-porta": {
      cena: "cena-3",
      falas: [
        ["n","A porta da igreja está entreaberta o suficiente para deixar sair um fio de luz e cheiro de vela. Lá dentro, bancos vazios encaram o altar com a paciência de quem já ouviu confissão demais."],
        ["p1","Tem vela acesa para alguém, mas nenhum padre à vista. Ou abriram a igreja para o povo se abrigar da chuva, ou abriram para uma conversa que não podia acontecer na praça."],
        ["p2","Repara no quadro de avisos: missa, novena, reunião sobre as terras do rio remarcada sem data nova. Alguém arrancou o papel de baixo e deixou só os grampos enferrujados."],
        ["n","Uma mulher idosa sai da lateral com um terço entre os dedos e para ao ver {p1} e {p2}. Ela não pergunta nomes; pergunta se a pousada da Cida ainda tem quarto seco."]
      ],
      escolhas: [
        {"texto":"Perguntar pelo sino e pela reunião remarcada","para":"c2-sino","custo":2},
        {"texto":"Voltar ao centro da praça quando ouvirem um carro oficial","para":"c2-delegada-chega","custo":3}
      ]
    },
    "c2-sino": {
      cena: "cena-3",
      falas: [
        ["n","A torre se ergue sobre a praça com uma janela estreita e escura. O sino, agora imóvel, ainda balança quase nada, como se lembrasse do toque que chamou metade da cidade para a chuva."],
        ["p2","Sino fora de hora em cidade pequena é telefone antigo: todo mundo entende, ninguém admite. Chamaram para reunião, para alerta de rio, ou para espalhar que Helena voltou?"],
        ["p1","Se foi alerta, cadê a orientação? Se foi reunião, cadê a pauta? A praça está cheia de gente esperando ordem, e ordem nenhuma chegou até agora."],
        ["n","Como resposta, faróis cortam a cortina de chuva na esquina da delegacia. Um carro oficial entra devagar na praça, sem sirene, e o silêncio dos moradores muda de qualidade."]
      ],
      escolhas: [
        {"texto":"Esperar o carro parar e observar quem desce","para":"c2-delegada-chega","custo":2},
        {"texto":"Voltar aos moradores e ver a reação deles ao carro","para":"c2-moradores-conversa","custo":3}
      ]
    },
    "c2-delegada-chega": {
      cena: "cena-3",
      falas: [
        ["n","A mulher que desce do carro não usa capa de chuva. Usa uma jaqueta escura, botas firmes na pedra molhada e um olhar que percorre a praça inteira antes de pousar em {p1} e {p2}."],
        ["npc4","Boa noite. Sou a delegada Ramos. Antes que a praça vire tribunal de boato, quero saber quem ouviu aviso de meia-noite, quem viu mulher na rua e quem está só repetindo medo alheio."],
        ["p1","A gente ouviu, delegada. E viu. Ela sabia nossos nomes e pediu para sairmos antes da meia-noite. Depois sumiu quando a luz falhou, como se a rua tivesse engolido ela."],
        ["npc4","Visitante que recebe aviso vira testemunha, queira ou não. Não vou mandar vocês para o quarto fingindo que nada aconteceu, mas também não vou transformar praça molhada em delegacia."]
      ],
      escolhas: [
        {"texto":"Apresentar-se e contar o encontro em detalhes","para":"c2-delegada-apresenta","custo":3},
        {"texto":"Perguntar o que ela já sabe sobre a mulher do aviso","para":"c2-delegada-apresenta","custo":2}
      ]
    },
    "c2-delegada-apresenta": {
      cena: "cena-3",
      falas: [
        ["npc4","Eu cheguei a Santa Bruma há oito meses. Tempo suficiente para aprender que aqui documento velho manda mais que testemunha viva, e que família antiga chama privilégio de tradição."],
        ["p2","Então a senhora já ouviu falar de Helena Vasconcellos, dada como morta há doze anos. A descrição que a gente viu fez a Cida reconhecer cicatriz, gesto e medo."],
        ["npc4","Ouvi falar. Ouvi também que perguntar por Helena é falta de educação nesta cidade. Como delegada, falta de educação me interessa menos que caixão fechado e página arrancada."],
        ["p1","A senhora fala como quem já tentou abrir essa história e bateu em porta trancada. Quem tranca, delegada: a família, a prefeitura, ou o arquivo onde guardam o papel?"]
      ],
      escolhas: [
        {"texto":"Responder às perguntas da delegada ali mesmo","para":"c2-delegada-perguntas","custo":3},
        {"texto":"Esperar, pois outro carro oficial está entrando na praça","para":"c2-prefeito-chega","custo":2}
      ]
    },
    "c2-delegada-perguntas": {
      cena: "cena-3",
      falas: [
        ["npc4","Ela tocou em vocês? Entregou papel, objeto, endereço? Pediu ajuda para si ou só mandou vocês irem embora? Detalhe pequeno separa ameaça de pedido de socorro."],
        ["p1","Não entregou nada na hora. Falou de papel assinado, de rio subindo e de não confiar em explicação pronta. Parecia proteger a gente e, ao mesmo tempo, plantar uma pergunta que não desse para largar."],
        ["p2","E olhava para as casas como quem calcula janela acesa. Não era medo genérico da tempestade. Era medo de ser vista pela pessoa errada antes de terminar de falar."],
        ["npc4","Isso combina com quem vive escondido e escolheu testemunha de fora. Também combina com encenação bem feita para arrastar visitante para uma briga de família. Eu preciso separar as duas coisas."]
      ],
      escolhas: [
        {"texto":"Perguntar se ela acredita que Helena está viva","para":"c2-prefeito-chega","custo":2},
        {"texto":"Confrontar a praça com a pergunta que ninguém faz","para":"c2-confronto-praca","custo":3}
      ]
    },
    "c2-prefeito-chega": {
      cena: "cena-3",
      falas: [
        ["n","O segundo carro para atravessado, como quem não pretende ficar. Dele desce Rafael, o prefeito, com guarda-chuva grande, sapato limpo demais para a pedra molhada e sorriso treinado para foto."],
        ["npc3","Delegada, boa noite. Vejo que a tempestade juntou a cidade na praça e os visitantes no meio da conversa. Santa Bruma recebe bem, mas não precisa transformar susto em espetáculo."],
        ["npc4","Prefeito, susto com nome e prazo merece pergunta, não espetáculo nem silêncio. Se o senhor veio tranquilizar, comece dizendo se a estrada fecha ou não fecha antes da meia-noite."],
        ["npc3","A estrada está sendo monitorada. O rio sobe, como sobe todo ano, e a prefeitura já tomou providências. O que não ajuda é espalhar história antiga para assustar quem veio conhecer nossa cidade."],
        ["p1","História antiga com mulher viva na rua, prefeito? A gente não trouxe esse nome de fora. Santa Bruma já estava sussurrando Helena antes de a gente abrir a boca na praça."]
      ],
      escolhas: [
        {"texto":"Ouvir a versão oficial do prefeito Rafael","para":"c2-prefeito-fala","custo":3},
        {"texto":"Colocar prefeito e delegada frente a frente na praça","para":"c2-confronto-praca","custo":2}
      ]
    },
    "c2-prefeito-fala": {
      cena: "cena-3",
      falas: [
        ["npc3","Helena Vasconcellos morreu há doze anos, numa tragédia que a família ainda sente. Reabrir isso em noite de tempestade, com boato e visitante assustado, é crueldade disfarçada de curiosidade."],
        ["p2","Crueldade também é enterrar alguém no papel e chamar de luto qualquer pergunta. Se a morte foi tão clara, por que caixão fechado, página arrancada e cidade inteira com medo do nome?"],
        ["npc3","Página arrancada? Vocês andaram mexendo em registro alheio e já voltaram com teoria pronta. Cuidado: em cidade pequena, acusação sem prova vira processo, e processo vira manchete que ninguém controla."],
        ["npc4","Ameaça de processo não é resposta, prefeito. Se há documento da morte, do inventário e das terras, o caminho é mostrar documento, não assustar testemunha com vocabulário jurídico."]
      ],
      escolhas: [
        {"texto":"Exigir que as versões sejam ditas diante dos moradores","para":"c2-confronto-praca","custo":3},
        {"texto":"Afastar-se e pensar nos lugares que ainda faltam visitar","para":"c2-hub-intro","custo":2}
      ]
    },
    "c2-confronto-praca": {
      cena: "cena-3",
      falas: [
        ["p1","Vamos organizar sem gritar: uma mulher avisou a gente para sair antes da meia-noite. A cidade reconhece a descrição como Helena, dada como morta há doze anos. Alguém aqui vai dizer que isso é invenção nossa?"],
        ["n","Ninguém diz. O silêncio da praça é mais eloquente que qualquer discurso, e Rafael percebe tarde demais que calar morador também é uma forma de confirmação."],
        ["npc3","Silêncio de gente cansada não é prova. Santa Bruma tem um projeto importante para as terras do rio, emprego, estrada nova, futuro. Há quem queira sabotar isso com fantasma e papel velho."],
        ["npc4","Projeto importante não dispensa escritura limpa, prefeito. Se a terra era comunal, se a água era de todos, a venda precisa nascer de documento que aguente luz do dia, não só chuva da noite."],
        ["p2","Então é isso que está em jogo: terra e água de todos virando negócio de poucos, com uma mulher apagada no caminho. Helena não voltou por saudade. Voltou porque a assinatura está perto."]
      ],
      escolhas: [
        {"texto":"Ouvir o aviso final da delegada Ramos","para":"c2-delegada-aviso","custo":2},
        {"texto":"Sair do centro da praça e explorar os arredores","para":"c2-hub-intro","custo":3}
      ]
    },
    "c2-delegada-aviso": {
      cena: "cena-3",
      falas: [
        ["npc4","Escutem, vocês dois: eu não posso proteger quem decide investigar sozinho em beco escuro, mas também não vou fingir que não ouvi o que foi dito na frente da praça inteira."],
        ["p1","A senhora está pedindo para a gente parar ou está avisando que, se a gente continuar, precisa fazer isso do jeito certo, com prova e testemunha?"],
        ["npc4","Estou dizendo que Santa Bruma pune curioso desorganizado e respeita, a contragosto, quem junta documento. Se forem olhar a cidade, olhem com olhos abertos e voltem para falar comigo."],
        ["npc3","Delegada, incentivar visitante a fuçar a cidade em noite de tempestade é irresponsável. O melhor para todos é voltar para a pousada, descansar e deixar a prefeitura cuidar do rio."]
      ],
      escolhas: [
        {"texto":"Explorar a praça e os arredores antes de decidir","para":"c2-hub-intro","custo":2},
        {"texto":"Perguntar à delegada por onde ela começaria","para":"c2-hub-intro","custo":3}
      ]
    },
    "c2-hub-intro": {
      cena: "cena-3",
      falas: [
        ["n","Rafael se afasta para falar ao telefone sob a marquise da prefeitura, e Ramos volta ao carro para registrar a ocorrência. A praça, sem autoridade no centro, respira de novo e se parte em conversas baixas."],
        ["p1","A gente tem pouco tempo e três direções possíveis: a banca e os moradores, a lateral da igreja, ou a rua das casas antigas que leva ao caminho do moinho. Cada lugar guarda um pedaço."],
        ["p2","E cada lugar cobra um preço em minutos. Não dá para ver tudo com calma, mas dá para escolher a ordem e voltar aqui antes de procurar a delegada para a conversa séria."],
        ["n","A chuva afina até virar névoa sobre a pedra. Santa Bruma parece menor agora, como se todas as ruas levassem ao mesmo segredo por caminhos diferentes e igualmente molhados."]
      ],
      escolhas: [
        {"texto":"Escolher por onde começar a exploração","para":"c2-hub","custo":1},
        {"texto":"Respirar, conferir o relógio e então escolher","para":"c2-hub","custo":2}
      ]
    },
    "c2-hub": {
      cena: "cena-3",
      falas: [
        ["n","Do centro da praça, Santa Bruma se abre em três caminhos curtos e cheios de gente que finge não olhar. A banca, a igreja e a rua antiga esperam, cada um com sua versão da noite."],
        ["p2","A gente volta para cá depois de cada lugar. Se o relógio apertar, seguimos para a delegada com o que tivermos, porque prova incompleta ainda é melhor que silêncio completo."],
        ["p1","E nada de se separar agora. A cidade já mostrou que sabe vigiar visitante; pelo menos que vigie a gente junto, fazendo pergunta que não cabe em boato."],
        ["n","Sob o coreto, um rádio portátil chia a previsão do rio entre músicas antigas. A voz do locutor fala de nível subindo, estrada monitorada e meia-noite como quem lê um destino."]
      ],
      escolhas: [
        {"texto":"Ir à banca e conversar com os moradores","para":"c2-lugar-banca","custo":3,"flag":"visitou-banca","semFlag":"visitou-banca"},
        {"texto":"Contornar a igreja e ver a lateral escura","para":"c2-lugar-igreja","custo":3,"flag":"visitou-igreja","semFlag":"visitou-igreja"},
        {"texto":"Seguir pela rua das casas antigas","para":"c2-lugar-rua","custo":4,"flag":"visitou-rua","semFlag":"visitou-rua"},
        {"texto":"Encerrar a exploração e procurar a delegada","para":"c2-hub-segue","custo":2}
      ]
    },
    "c2-lugar-banca": {
      cena: "cena-3",
      falas: [
        ["n","A banca fechada exala cheiro de jornal molhado e bala de hortelã. Nas grades, capas de revista antigas prometem colheita, festa e progresso, todas desbotadas pelo sol de anos anteriores."],
        ["p1","Vocês viram a mulher passar por aqui? Não precisa nome, não precisa acusação. Só direção: para a igreja, para a rua antiga, para o caminho do rio?"],
        ["n","Um rapaz de capa amarela aponta com o queixo para a lateral da igreja, depois finge que só estava alongando o pescoço. A senhora do xale confirma sem palavras, apertando a sacola vazia."],
        ["p2","E o projeto das terras? Quem ganha emprego de verdade e quem perde o pedaço onde sempre plantou, pescou e buscou água sem pedir licença para sobrenome nenhum?"],
        ["n","As respostas vêm em fragmentos: cerca nova, medição estranha, promessa de indenização que nunca chega, Caio Vasconcellos fotografando margem de rio como quem já é dono do futuro."]
      ],
      escolhas: [
        {"texto":"Ouvir os moradores falarem das terras do rio","para":"c2-banca-conversa","custo":3},
        {"texto":"Agradecer e voltar ao centro da praça","para":"c2-banca-volta","custo":2}
      ]
    },
    "c2-banca-conversa": {
      cena: "cena-3",
      falas: [
        ["n","A senhora do xale finalmente fala, baixo e rápido, como quem despeja um balde antes que alguém feche a torneira. Ela conta da margem comunal, das hortas e do caminho da água."],
        ["p2","Então não era terra abandonada. Era terra usada por todo mundo, sem escritura individual porque o uso era coletivo e antigo. Quem transformou isso em lote vendável precisou apagar a memória do povo."],
        ["p1","E Helena sabia disso. Talvez tenha guardado prova, talvez tenha se recusado a assinar, talvez tenha virado o obstáculo que a família resolveu declarar morto para o negócio andar."],
        ["n","O rapaz de capa amarela acrescenta que Tomás, o arquivista, anda nervoso há semanas, trancando gaveta que antes ficava aberta e saindo do arquivo com pasta debaixo do braço."]
      ],
      escolhas: [
        {"texto":"Voltar à praça com o nome do arquivista na cabeça","para":"c2-banca-volta","custo":2},
        {"texto":"Retornar direto ao ponto de escolha da praça","para":"c2-hub","custo":3}
      ]
    },
    "c2-banca-volta": {
      cena: "cena-3",
      falas: [
        ["n","Ao deixar a banca, {p1} e {p2} percebem que os moradores não se dispersam. Eles apenas mudam de marquise, como peças que aguardam o próximo movimento de um jogo antigo."],
        ["p1","Boato aqui não é fofoca vazia. É arquivo oral de quem não teve acesso ao arquivo de papel. Cada fragmento aponta para terra, água e uma assinatura que alguém quer apressar."],
        ["p2","E aponta para Tomás também. Se o arquivista está nervoso, é porque sabe qual gaveta guarda a versão que a família não quer ver comparada com a oficial."]
      ],
      escolhas: [
        {"texto":"Voltar ao centro e escolher outro lugar","para":"c2-hub","custo":2},
        {"texto":"Seguir para a conversa com a delegada Ramos","para":"c2-hub-segue","custo":3}
      ]
    },
    "c2-lugar-igreja": {
      cena: "cena-3",
      falas: [
        ["n","A lateral da igreja é um corredor de pedra entre parede alta e cerca de ferro, onde a água escorre em fios e o cheiro de vela se mistura ao de terra molhada."],
        ["p2","Aqui o barulho da praça chega abafado. Quem quisesse falar sem plateia escolheria este lado: perto do sino, longe dos olhos, com saída para o beco e para a rua antiga."],
        ["p1","Tem marca de sapato na lama, indo e voltando. E um pedaço de tecido escuro preso na cerca, na altura da mão de quem correu segurando o casaco para não enroscar."],
        ["n","Na parede, uma placa de bronze lista benfeitores da igreja. O sobrenome Vasconcellos aparece três vezes, em letras maiores, como se generosidade também fosse uma forma de escritura."]
      ],
      escolhas: [
        {"texto":"Entrar um pouco e observar as velas acesas","para":"c2-igreja-dentro","custo":3},
        {"texto":"Voltar à praça pela lateral, seguindo as marcas","para":"c2-igreja-volta","custo":2}
      ]
    },
    "c2-igreja-dentro": {
      cena: "cena-3",
      falas: [
        ["n","Dentro da igreja, velas acesas tremem diante de uma imagem antiga, e uma delas, mais nova que as outras, foi colocada sem bilhete, sem nome, sem pedido escrito."],
        ["p1","Alguém acendeu vela por Helena hoje, ou por quem ainda vai precisar de proteção antes da meia-noite. Em cidade que não fala o nome, vela sem bilhete é uma forma de falar."],
        ["p2","E o livro de intenções está aberto numa página com uma linha arrancada. De novo papel faltando. Santa Bruma tem um talento especial para apagar justamente a frase importante."],
        ["n","Um som seco vem da sacristia, talvez madeira estalando, talvez porta encostando. Ninguém aparece, mas a sensação de ser observado atravessa os bancos vazios como corrente de ar."]
      ],
      escolhas: [
        {"texto":"Sair para a praça e retomar a exploração","para":"c2-igreja-volta","custo":2},
        {"texto":"Voltar direto ao centro da praça","para":"c2-hub","custo":3}
      ]
    },
    "c2-igreja-volta": {
      cena: "cena-3",
      falas: [
        ["n","De volta à pedra molhada da praça, o sino parece mais alto na memória do que foi no ar. A igreja fecha a porta devagar, sem mão visível, empurrada pelo vento ou por decisão de alguém."],
        ["p2","Vela sem nome, página arrancada, tecido na cerca. Helena passou perto daqui, ou alguém quer que a gente acredite que passou. De qualquer forma, a cidade está encenando e confessando ao mesmo tempo."],
        ["p1","A diferença entre encenação e confissão está no documento. Boato a família nega, vela a família ignora, mas escritura comparada com registro antigo é difícil de varrer para baixo do tapete."]
      ],
      escolhas: [
        {"texto":"Escolher outro lugar para explorar","para":"c2-hub","custo":2},
        {"texto":"Procurar a delegada para a conversa decisiva","para":"c2-hub-segue","custo":3}
      ]
    },
    "c2-lugar-rua": {
      cena: "cena-1",
      falas: [
        ["n","A rua das casas antigas desce estreita entre muros baixos e portões de ferro. Placas apagadas anunciam conserto de relógio, costura, venda de peixe, negócios que a cidade já não sustenta."],
        ["p1","Esta rua leva ao caminho do moinho e à margem do rio. Quem controlasse a terra daqui controlaria a passagem, a água e o preço de tudo que entra ou sai de Santa Bruma."],
        ["p2","Olha as estacas de medição, novas, com fita vermelha. Alguém mediu lote em terra que o povo usava junto, e mediu antes de explicar para quem sempre plantou aqui."],
        ["n","Num muro, um cartaz do projeto promete parque, marina e empregos, com desenho colorido de um rio que não se parece com o rio barrento que sobe lá embaixo, escuro e barulhento."],
        ["p1","O futuro desenhado não tem horta, não tem pescador, não tem caminho comunal. Tem cerca, catraca e nome de família em placa de inauguração. Helena tinha motivo para voltar."]
      ],
      escolhas: [
        {"texto":"Observar as casas e as estacas de medição","para":"c2-rua-casas","custo":3},
        {"texto":"Voltar à praça antes que a rua escureça mais","para":"c2-rua-volta","custo":2}
      ]
    },
    "c2-rua-casas": {
      cena: "cena-1",
      falas: [
        ["n","Uma janela se abre dois dedos e fecha de novo. Outra deixa escapar cheiro de café e uma voz de rádio falando do nível do rio. A rua inteira sabe que visitante passou medindo a medição."],
        ["p2","As estacas formam uma linha que corta o caminho antigo para a água. Se a escritura nova valer, quem sempre desceu por aqui vai precisar pedir licença para chegar ao próprio rio."],
        ["p1","E a assinatura que falta, ou que foi forjada, é a chave dessa cerca invisível. Helena, o arquivo, o livro da pousada: tudo aponta para papel que não aguenta comparação."],
        ["n","Ao fundo, entre árvores molhadas, a silhueta do moinho aparece por um instante quando um relâmpago clareia o céu. Depois a noite fecha de novo, guardando o resto para outro capítulo."],
        ["p2","Não é hora de ir ao moinho no escuro, sem saber quem vigia. É hora de levar o que a gente viu para a delegada e decidir se ela é aliada ou parte do cerco."]
      ],
      escolhas: [
        {"texto":"Voltar à praça com a imagem das estacas na cabeça","para":"c2-rua-volta","custo":3},
        {"texto":"Retornar direto ao centro da praça","para":"c2-hub","custo":2}
      ]
    },
    "c2-rua-volta": {
      cena: "cena-1",
      falas: [
        ["n","A subida de volta à praça é curta e escorregadia. A água desce contra os passos, como se a rua tentasse devolver {p1} e {p2} ao rio antes que façam a próxima pergunta."],
        ["p1","Terra comunal virando lote, caminho da água virando cerca, mulher viva virando morta oficial. O padrão é o mesmo: apagar o uso antigo para vender o futuro como se fosse começo."],
        ["p2","E a meia-noite é o prazo da água e da assinatura. Se a gente não colocar prova na mesa antes, amanhã a cidade acorda com fato consumado e chama isso de progresso."]
      ],
      escolhas: [
        {"texto":"Escolher outro lugar ou encerrar a exploração","para":"c2-hub","custo":2},
        {"texto":"Ir direto à conversa com a delegada Ramos","para":"c2-hub-segue","custo":3}
      ]
    },
    "c2-hub-segue": {
      cena: "cena-3",
      falas: [
        ["n","A exploração termina não porque a cidade tenha acabado de falar, mas porque o relógio começou a falar mais alto. Cada minuto na praça é um minuto a menos antes da meia-noite."],
        ["p1","A gente juntou fragmentos: livro adulterado, moradores com medo, terra comunal medida, igreja com página faltando, prefeito defendendo projeto e delegada fazendo pergunta incômoda."],
        ["p2","Falta decidir o que entregar para Ramos e o que guardar. Confiar nela pode abrir o arquivo; desconfiar pode proteger a prova, mas também pode deixar a gente sozinho contra a família."],
        ["n","Ramos espera junto ao carro, sem chamar, sem apressar. Essa paciência pode ser respeito por testemunha ou técnica de quem sabe que silêncio faz os outros entregarem mais."],
        ["p1","Vamos falar com ela. Mas vamos falar como quem escolhe, não como quem pede socorro de qualquer jeito. Helena escolheu a gente; agora a gente escolhe em quem confiar."]
      ],
      escolhas: [
        {"texto":"Aproximar-se da delegada Ramos para conversar","para":"c2-delegada-conversa","custo":2},
        {"texto":"Combinar antes o que contar e o que guardar","para":"c2-delegada-conversa","custo":3}
      ]
    },
    "c2-delegada-conversa": {
      cena: "cena-3",
      falas: [
        ["npc4","Vocês voltaram da ronda com cara de quem ouviu mais do que a praça admite em voz alta. Não vou perguntar onde foram; vou perguntar o que estão dispostos a colocar no papel comigo."],
        ["p1","Depende do papel, delegada. A gente viu o que acontece quando documento vira arma: página some, nome some, mulher some. Antes de entregar prova, precisamos saber para onde ela vai."],
        ["npc4","Pergunta justa. Eu posso registrar ocorrência, pedir o arquivo, confrontar prefeito e família. O que eu não posso é garantir que Santa Bruma inteira acorde corajosa amanhã de manhã."],
        ["p2","E se a prova for o livro da pousada adulterado, ou um objeto que Helena perdeu fugindo? A senhora trata isso como evidência ou como boato de visitante que leu romance demais?"],
        ["npc4","Trato como começo. Evidência boa não nasce pronta; nasce comparada, datada, testemunhada. Mostrem o que têm, ou guardem e assumam o risco de carregar sozinhos o que a cidade quer apagar."]
      ],
      escolhas: [
        {"texto":"Mostrar o que o livro de registro revelou","para":"c2-mostrar-registro","custo":3,"exigePista":"registro"},
        {"texto":"Mostrar o medalhão encontrado no quintal","para":"c2-mostrar-medalhao","custo":3,"exigePista":"medalhao"},
        {"texto":"Perguntar o que ela faria com uma prova de verdade","para":"c2-delegada-pergunta-chave","custo":2},
        {"texto":"Ir direto à decisão sobre confiar nela","para":"c2-decisao-intro","custo":2}
      ]
    },
    "c2-mostrar-registro": {
      cena: "cena-3",
      falas: [
        ["p2","O livro da Cida tem página arrancada no mês da suposta morte e página reescrita com letra imitada. Nomes genéricos, valores redondos, nenhum comentário de rotina. Mentira limpa demais."],
        ["npc4","Isso é adulteração de registro privado, mas o valor está no padrão: alguém com acesso e tempo limpou uma semana inteira. Se o arquivo municipal tiver o mesmo buraco, a história muda de tamanho."],
        ["p1","A Cida tem medo de entregar o livro e ser acusada de roubo ou de loucura. Se a senhora for buscar, precisa proteger quem guardou a prova calada por doze anos."],
        ["npc4","Proteção eu prometo tentar, não vender como certeza. Mas registro meu, com testemunha de fora, torna mais caro apagar a Cida depois. É assim que se constrói escudo em cidade pequena."]
      ],
      escolhas: [
        {"texto":"Perguntar qual é o próximo documento a comparar","para":"c2-delegada-pergunta-chave","custo":2},
        {"texto":"Decidir se a confiança nela já é suficiente","para":"c2-decisao-intro","custo":3}
      ]
    },
    "c2-mostrar-medalhao": {
      cena: "cena-3",
      falas: [
        ["p1","Isto ficou preso na cerca do quintal da pousada, perto de pegadas recentes. A Cida reconheceu: medalhão de Helena, com flor gravada por dentro, coisa que ela não tirava do pescoço."],
        ["npc4","Objeto pessoal perdido em fuga vale mais que discurso. Ou Helena passou por ali hoje, ou alguém plantou uma relíquia para guiar vocês. As duas hipóteses interessam, e nenhuma é inocente."],
        ["p2","A senhora não descartou de cara. O prefeito chamaria de teatro, a família chamaria de profanação, a praça chamaria de sinal. A senhora chamou de hipótese. Isso conta a seu favor."],
        ["npc4","Não me promovam a aliada por educação investigativa. Guardem o medalhão com cuidado, anotem onde acharam e não entreguem para mão que sorri antes de perguntar. Nem para a minha, sem decidir antes."],
        ["n","A frase surpreende pela honestidade. Ramos poderia ter pedido o objeto com autoridade; em vez disso, devolve a escolha a {p1} e {p2}, como quem sabe que confiança imposta não serve de prova."]
      ],
      escolhas: [
        {"texto":"Perguntar como o medalhão pode ser verificado","para":"c2-delegada-pergunta-chave","custo":3},
        {"texto":"Passar à decisão sobre confiar na delegada","para":"c2-decisao-intro","custo":2}
      ]
    },
    "c2-delegada-pergunta-chave": {
      cena: "cena-3",
      falas: [
        ["p2","Se a gente confiar, qual é o primeiro passo concreto? Não promessa, não discurso. Passo com hora, lugar e documento, antes que a meia-noite feche a estrada e a assinatura."],
        ["npc4","Arquivo municipal. Comparar escritura das terras do rio com registro antigo de uso comunal e com o inventário de Helena. Tomás guarda as gavetas; eu tenho autoridade para pedir abertura."],
        ["p1","E se Tomás tiver medo, ou se a gaveta já tiver sido limpa como o livro da pousada? A gente entra no arquivo para achar prova ou para descobrir que a prova sumiu a tempo?"],
        ["npc4","As duas coisas servem, se forem registradas na hora. Buraco em arquivo também é documento, quando testemunha vê o buraco antes de alguém tapar com explicação bonita."],
        ["n","A palavra arquivo muda a temperatura da conversa. Na praça, moradores fingem não ouvir; sob a marquise, Rafael encerra a ligação e olha para o grupo com atenção nova."]
      ],
      escolhas: [
        {"texto":"Levar a conversa para a decisão de confiança","para":"c2-decisao-intro","custo":2},
        {"texto":"Perguntar por que Tomás, o arquivista, anda nervoso","para":"c2-decisao-intro","custo":3}
      ]
    },
    "c2-decisao-intro": {
      cena: "cena-3",
      falas: [
        ["n","A chuva diminui outra vez, e a praça inteira parece prender a respiração. Não é só uma conversa com a delegada; é o momento em que a história escolhe um canal para sair do sussurro."],
        ["p1","A gente precisa decidir agora, sem fingir que adiar é neutro. Se confiar em Ramos, ganhamos autoridade e arquivo. Se desconfiar, guardamos a prova e perdemos o escudo oficial."],
        ["p2","Helena confiou na gente sem conhecer a gente. Talvez porque visitante pode ir embora e contar. Ramos mora aqui, trabalha aqui, e já fez pergunta que prefeito não gostou de ouvir."],
        ["npc4","Não decidam por simpatia. Decidam pelo que eu fiz até aqui e pelo que estou disposta a registrar com meu nome. Confiança em investigação é contrato, não abraço."]
      ],
      escolhas: [
        {"texto":"Encarar a decisão sobre a delegada Ramos","para":"c2-decisao-delegada","custo":1},
        {"texto":"Pedir um minuto para pensar longe da praça","para":"c2-decisao-delegada","custo":2}
      ]
    },
    "c2-decisao-delegada": {
      cena: "cena-3",
      falas: [
        ["p1","Delegada, a gente vai ser direto como a senhora foi. Contar tudo pode proteger Helena ou entregar o caminho dela para quem quer apagar de novo. Guardar tudo pode proteger a prova e isolar a gente."],
        ["npc4","Então escolham sabendo o preço. Se confiarem, eu registro, peço o arquivo e coloco meu nome entre vocês e a família. Se não confiarem, eu continuo investigando, mas sem o que vocês sabem."],
        ["p2","E se a família pressionar a senhora amanhã, com prefeito, com Lúcia Vasconcellos, com Caio falando de projeto e futuro? O registro de hoje aguenta a manhã de Santa Bruma?"],
        ["npc4","Registro bem feito aguenta melhor que boato. Não prometo vitória; prometo não apagar página. Nesta cidade, depois do que vocês viram, isso já é uma promessa considerável."]
      ],
      escolhas: [
        {"texto":"Confiar na delegada e contar tudo o que sabem","para":"c2-confiou","custo":3,"flag":"confiou-delegada"},
        {"texto":"Desconfiar e guardar as provas por enquanto","para":"c2-desconfiou","custo":3,"flag":"desconfiou-delegada"},
        {"texto":"Adiar a resposta e observar Ramos mais um pouco","para":"c2-decisao-adiar","custo":2}
      ]
    },
    "c2-decisao-adiar": {
      cena: "cena-3",
      falas: [
        ["p2","A gente precisa de um minuto, delegada. Não por jogo, mas porque cada escolha aqui muda quem fica exposto: Helena, Cida, a gente, até a senhora."],
        ["npc4","Um minuto eu dou. Mais que isso, a cidade decide por vocês, e Santa Bruma decide sempre a favor de quem já tem escritura, sobrenome e telefone de prefeito."],
        ["n","Sob o coreto, o rádio anuncia o nível do rio outra vez. A palavra meia-noite volta como refrão, e os moradores começam a se recolher sem que ninguém tenha mandado."],
        ["p1","Adiar também é escolher o silêncio, e silêncio foi o que enterrou Helena por doze anos. A gente não pode sair desta praça sem dizer, nem que seja para nós, em quem aposta."],
        ["p2","Então decide comigo agora: entregamos a história para a autoridade que fez pergunta incômoda, ou guardamos a prova até termos certeza de que ela não vira página arrancada?"]
      ],
      escolhas: [
        {"texto":"Confiar na delegada Ramos e contar tudo","para":"c2-confiou","custo":2,"flag":"confiou-delegada"},
        {"texto":"Desconfiar e manter as provas guardadas","para":"c2-desconfiou","custo":2,"flag":"desconfiou-delegada"}
      ]
    },
    "c2-confiou": {
      cena: "cena-3",
      falas: [
        ["p1","A gente confia, delegada. Não porque a cidade mereça, mas porque a senhora fez pergunta para o lado forte também. Vamos contar tudo: aviso, livro, praça, terras, arquivo."],
        ["npc4","Então ouçam o combinado: eu registro agora, com hora e testemunha. Vocês não entram em beco sozinhos, não entregam objeto para prefeito e não repetem nome de Helena para provocar família."],
        ["p2","E a Cida? Ela guardou o livro e o medo por doze anos. Se o registro expuser a pousada, a família pode cobrar dela quando a gente for embora e a estrada abrir."],
        ["npc4","Eu coloco a Cida como testemunha protegida no meu relatório e vou pessoalmente buscar o livro. Quem quiser cobrar dela vai ter que passar pelo meu nome primeiro."]
      ],
      escolhas: [
        {"texto":"Seguir para o próximo passo combinado com Ramos","para":"c2-pos-decisao","custo":2},
        {"texto":"Perguntar como o arquivo será aberto ainda hoje","para":"c2-pos-decisao","custo":3}
      ]
    },
    "c2-desconfiou": {
      cena: "cena-3",
      falas: [
        ["p2","Delegada, a gente ainda não consegue confiar. Não é acusação pessoal; é que nesta cidade todo papel passa por mão interessada, e a gente não sabe onde a sua autoridade termina."],
        ["npc4","Entendido. Desconfiança também é informação, e prefiro desconfiança declarada a colaboração fingida. Só não confundam guardar prova com proteger prova para sempre."],
        ["p1","A gente vai continuar perguntando, mas sem entregar o que pode ser apagado. Se a senhora mostrar, com ato, que registro aqui não vira página arrancada, a conversa muda."],
        ["npc4","Justo. Eu sigo pelo arquivo do meu jeito, vocês sigam pelo caminho de vocês. Se cruzarem com perigo de verdade, chamem. Orgulho de visitante já encheu cemitério de cidade pequena."]
      ],
      escolhas: [
        {"texto":"Assumir o caminho sem o escudo da delegada","para":"c2-pos-decisao","custo":2},
        {"texto":"Perguntar, mesmo assim, onde fica o arquivo municipal","para":"c2-pos-decisao","custo":3}
      ]
    },
    "c2-pos-decisao": {
      cena: "cena-3",
      falas: [
        ["n","A praça começa a esvaziar em pequenos grupos, como se a decisão tomada tivesse liberado os moradores de vigiar. Restam o coreto molhado, a igreja fechada e o som do rio subindo."],
        ["p1","Confiar ou desconfiar não encerra nada. Só muda o jeito de chegar ao arquivo, que é onde a escritura, o inventário e o registro antigo vão ter que se encarar."],
        ["p2","Tomás, o arquivista, é a próxima pessoa. Se ele está nervoso, é porque sabe qual gaveta range. E gaveta que range em cidade assim costuma guardar papel que alguém quer calado."],
        ["n","Sob a marquise da prefeitura, Rafael guarda o telefone e sorri para ninguém em particular. O sorriso de quem já preparou a próxima explicação antes de a pergunta ser feita."],
        ["p1","Antes do arquivo, talvez o prefeito tente uma última conversa de corredor, dessas que oferecem ajuda e cobram silêncio. A gente ouve, mas não assina nada, nem com a cabeça."]
      ],
      escolhas: [
        {"texto":"Ouvir o aviso que o prefeito Rafael quer dar","para":"c2-prefeito-aviso","custo":3},
        {"texto":"Ir direto ao gancho do arquivo municipal","para":"c2-arquivo-gancho","custo":2},
        {"texto":"Pedir a Ramos que indique o caminho do arquivo","para":"c2-arquivo-gancho","custo":2,"exigeFlag":"confiou-delegada"},
        {"texto":"Evitar a delegada e procurar o arquivo por conta própria","para":"c2-arquivo-gancho","custo":3,"exigeFlag":"desconfiou-delegada"}
      ]
    },
    "c2-prefeito-aviso": {
      cena: "cena-3",
      falas: [
        ["npc3","Um minuto, visitantes. Santa Bruma é uma cidade acolhedora, mas também é uma cidade que se defende. Mexer com família antiga, arquivo velho e luto alheio pode custar mais que uma noite de chuva."],
        ["p2","Isso é conselho de prefeito ou recado de quem defende projeto? Porque as duas coisas, na sua boca, estão soando exatamente iguais, Rafael."],
        ["npc3","É preocupação. Amanhã a estrada abre, vocês seguem viagem e a cidade fica com a bagunça. Quem planta dúvida em praça cheia raramente volta para colher a consequência."],
        ["p1","A consequência já foi plantada há doze anos, quando uma mulher virou morta oficial e terra de todos virou lote. A gente só chegou a tempo de ver a cerca sendo medida."],
        ["n","Rafael sustenta o sorriso por mais dois segundos, depois o guarda junto com o telefone. Ao se afastar, ele olha para a rua do arquivo, e esse olhar entrega o próximo destino."]
      ],
      escolhas: [
        {"texto":"Seguir para o arquivo municipal antes da meia-noite","para":"c2-arquivo-gancho","custo":3},
        {"texto":"Esperar o prefeito sair e só então se mover","para":"c2-arquivo-gancho","custo":2}
      ]
    },
    "c2-arquivo-gancho": {
      cena: "cena-4",
      falas: [
        ["n","O arquivo municipal fica numa casa estreita entre a prefeitura e a antiga estação, com janelas altas, grade enferrujada e uma placa onde a palavra arquivo perdeu metade das letras."],
        ["p1","É aqui que a cidade guarda a própria memória quando não quer lembrar em voz alta. Escritura, inventário, registro de terra comunal: tudo dormindo em gaveta que alguém trancou com pressa."],
        ["p2","E Tomás, o arquivista, é quem conhece a ordem desse sono. Se ele está nervoso há semanas, talvez já tenha visto a página que falta ou recebido ordem para não ver."],
        ["n","Uma luz acende no fundo do prédio, atrás de cortina amarelada. Não é luz de quem encerrou o expediente; é luz de quem voltou escondido ou de quem nunca saiu."],
        ["p1","Antes da meia-noite, a gente precisa entrar nessa história pelo papel. Helena avisou para sair; a cidade, sem querer, avisou onde ficar para entender."]
      ],
      escolhas: [
        {"texto":"Aproximar-se da porta do arquivo e escutar","para":"c2-arquivo-porta","custo":2},
        {"texto":"Observar a janela acesa antes de bater","para":"c2-arquivo-porta","custo":3}
      ]
    },
    "c2-arquivo-porta": {
      cena: "cena-4",
      falas: [
        ["n","A porta do arquivo está fechada, mas não trancada com a firmeza de quem encerrou o dia. A maçaneta guarda calor recente, e um fio de luz escapa por baixo, desenhando linha no chão molhado."],
        ["p2","Alguém está lá dentro, ou saiu há pouco deixando a luz como recado. Em noite de página arrancada, arquivo aceso fora de hora não é detalhe administrativo."],
        ["p1","Tomás? Se for o arquivista, ele pode estar protegendo documento ou apagando documento. A diferença entre as duas coisas é exatamente o que a gente veio descobrir."],
        ["n","Do outro lado da porta, uma gaveta desliza, depois para. Um papel é dobrado com cuidado excessivo. O silêncio seguinte tem a forma de alguém escutando de volta."],
        ["p2","A gente bate, anuncia quem é e não entra como invasor. Se a verdade está em gaveta, ela precisa de testemunha, não de arrombamento que a família possa usar contra a gente."]
      ],
      escolhas: [
        {"texto":"Bater à porta do arquivo e chamar por Tomás","para":"c2-fim-capitulo","custo":2},
        {"texto":"Esperar um instante e ouvir o que acontece lá dentro","para":"c2-fim-capitulo","custo":3}
      ]
    },
    "c2-fim-capitulo": {
      cena: "cena-4",
      falas: [
        ["n","A noite de Santa Bruma se estreita até caber numa porta de arquivo, numa luz acesa fora de hora e num prazo que o rio repete contra as pedras."],
        ["p1","A gente começou a noite recebendo aviso para fugir e termina diante da gaveta que pode explicar por que fugir era tão importante para quem mandou o aviso."],
        ["p2","Helena, Cida, Ramos, Rafael, moradores, igreja, rua antiga: cada um entregou um fragmento. Agora falta o papel que a cidade guardou para não precisar falar."],
        ["n","Do outro lado, passos se aproximam devagar. A fechadura gira uma vez, hesita, gira de novo. Antes da meia-noite, Santa Bruma vai ter que abrir alguma coisa: a porta, o arquivo ou a própria história."],
        ["p1","Prepara a pergunta certa. Não é mais quem viu Helena. É quem assinou por ela, quem vendeu a terra de todos e quem lucrou com o silêncio de doze anos."]
      ],
      escolhas: [
        {"texto":"Entrar no arquivo quando a porta se abrir","para":"c3-inicio","custo":2},
        {"texto":"Anunciar-se e pedir para falar com Tomás","para":"c3-inicio","custo":3}
      ]
    }
  }
};
