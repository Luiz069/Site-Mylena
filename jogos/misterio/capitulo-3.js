window.MISTERIO_CAPITULOS = window.MISTERIO_CAPITULOS || {};
window.MISTERIO_CAPITULOS[3] = {
  numero: 3,
  titulo: "Papéis antigos",
  inicio: "c3-inicio",
  nos: {
    "c3-inicio": {
      cena: "cena-3",
      falas: [
        ["n", "A chuva diminuiu por alguns minutos, mas Santa Bruma continua envolta numa névoa baixa que apaga os contornos da praça. As poças refletem os postes acesos em pleno dia, e cada passo de {p1} e {p2} levanta um som oco das pedras molhadas do calçamento antigo."],
        ["p1", "Se o aviso de Helena era para ser levado a sério, precisamos de algo mais sólido do que boatos de pousada e conversas interrompidas. Papel antigo não muda de versão conforme quem pergunta. Ou muda, mas pelo menos deixa marcas."],
        ["p2", "O arquivo da cidade fica do outro lado da praça, segundo a Cida. Ela falou do lugar como quem fala de um cemitério: com respeito, um pouco de medo e a certeza de que ninguém entra lá sem um motivo muito bom."],
        ["n", "Do outro lado da praça, entre a farmácia fechada e uma loja de tecidos com a vitrine embaçada, uma placa de madeira escura indica o arquivo municipal. As janelas do prédio estão acesas, embora o relógio da torre marque uma hora em que repartições costumam estar vazias."]
      ],
      escolhas: [
        { texto: "Atravessar a praça direto até o arquivo", para: "c3-caminho-arquivo", custo:0 },
        { texto: "Observar quem mais está na praça antes de ir", para: "c3-caminho-arquivo", custo:0 },
        { texto: "Combinar o que vão perguntar, sem revelar tudo", para: "c3-caminho-arquivo", custo:1 }
      ]
    },
    "c3-caminho-arquivo": {
      cena: "cena-3",
      falas: [
        ["n", "No caminho, passam pelo coreto onde cartazes desbotados anunciam festas de anos diferentes, colados uns sobre os outros como camadas de uma mesma parede. Nenhum deles menciona as terras comunais, embora metade da cidade tenha sido construída ao redor da história delas."],
        ["p2", "Reparou que todo mundo aqui sabe exatamente onde não deve olhar? Na pousada, a Cida baixou a voz. Na praça, o pessoal da farmácia fingiu que a gente não existia. É como se a cidade inteira tivesse ensaiado esse silêncio."],
        ["p1", "Silêncio ensaiado costuma proteger alguém. Se Helena está viva, como o aviso sugere, então alguém precisou que ela estivesse morta no papel. E papel, diferente de gente, fica guardado em algum lugar. Vamos começar por onde guardam os papéis."],
        ["n", "Um homem de guarda-chuva preto atravessa a praça na direção oposta e, ao passar por eles, diminui o passo por um instante. Não diz nada. Apenas olha, com uma atenção demorada demais para ser casual, e segue para a rua da mansão."]
      ],
      escolhas: [
        { texto: "Seguir até a porta do arquivo sem olhar para trás", para: "c3-porta-arquivo", custo:1 },
        { texto: "Parar e encarar o homem até ele desviar o olhar", para: "c3-porta-arquivo", custo:0 },
        { texto: "Anotar mentalmente o rosto dele e continuar", para: "c3-porta-arquivo", custo:1 }
      ]
    },
    "c3-porta-arquivo": {
      cena: "cena-4",
      falas: [
        ["n", "A porta do arquivo é de madeira maciça, inchada pela umidade, com uma aldraba de ferro em forma de anel. Ao lado, uma placa de latão anuncia o horário de atendimento ao público, encerrado há mais de uma hora. Mesmo assim, por baixo da porta escapa uma faixa de luz amarelada."],
        ["p1", "Luz acesa fora do horário. Ou o arquivista mora aqui, ou alguém avisou que a gente vinha. Em Santa Bruma, ultimamente, as duas hipóteses parecem igualmente possíveis, e nenhuma das duas me tranquiliza."],
        ["p2", "Bate de uma vez. Se a gente ficar aqui fora pensando, a tempestade volta e decide por nós. E eu prefiro enfrentar um arquivista desconfiado do que outra noite de perguntas sem resposta na pousada."],
        ["n", "Antes que a aldraba toque a madeira pela segunda vez, ouvem-se passos arrastados do outro lado, seguidos pelo som de várias trancas sendo abertas, uma após a outra, com a paciência de quem não tem pressa nenhuma de receber visitas."]
      ],
      escolhas: [
        { texto: "Esperar com as mãos visíveis e um sorriso educado", para: "c3-tomas-recepcao", custo:1 },
        { texto: "Chamar pelo nome do arquivista através da porta", para: "c3-tomas-recepcao", custo:1 },
        { texto: "Recuar um passo para não parecerem uma ameaça", para: "c3-tomas-recepcao", custo:1 }
      ]
    },
    "c3-tomas-recepcao": {
      cena: "cena-4",
      falas: [
        ["n", "A porta se abre apenas o suficiente para revelar um homem magro, de óculos de aro fino e cardigã cinza, segurando uma xícara de chá como se ela fosse um escudo. Tomás, o arquivista, examina {p1} e {p2} por cima das lentes, sem nenhuma pressa de convidá-los a entrar."],
        ["npc5", "O arquivo fechou às quatro. Está na placa. Se for sobre certidão de nascimento para algum concurso, voltem amanhã com documento de identidade e um pouco mais de sorte com o tempo, porque a estrada vai fechar de novo."],
        ["p2", "Não é certidão nossa, Tomás. É sobre uma moradora antiga daqui. Helena. A gente só queria ver os jornais da época e o registro do falecimento dela. Coisa rápida, prometo, e a gente não encosta em nada sem permissão."],
        ["n", "O nome produz um efeito imediato: a xícara treme de leve, e Tomás olha por cima do ombro dos dois, para a praça vazia, como se esperasse encontrar alguém escutando. Quando volta a encará-los, a voz saiu um tom mais baixa."]
      ],
      escolhas: [
        { texto: "Explicar com calma que são apenas viajantes curiosos", para: "c3-primeira-pergunta", custo:0 },
        { texto: "Perguntar por que o nome dela o assustou tanto", para: "c3-primeira-pergunta", custo:1 },
        { texto: "Mostrar que não trazem gravador nem câmera", para: "c3-primeira-pergunta", custo:1 }
      ]
    },
    "c3-primeira-pergunta": {
      cena: "cena-4",
      falas: [
        ["npc5", "Assustado? Eu? Vocês chegam na minha porta fora de hora, com a cidade alagando, perguntando por uma mulher morta há doze anos. Qualquer pessoa sensata ficaria, no mínimo, curiosa com o motivo de tanto interesse repentino."],
        ["p1", "A gente recebeu um aviso com o nome dela. Não sabemos se é brincadeira de mau gosto ou outra coisa. Antes de tirar conclusões, queremos ver o que a cidade registrou oficialmente. Se estiver tudo certo, vamos embora e o senhor nunca mais ouve falar da gente."],
        ["n", "Tomás estuda os dois por um longo momento. Atrás dele, o corredor do arquivo cheira a papel velho, cera e chuva guardada. Uma lâmpada verde de leitura acende e apaga no fundo, falhando com a oscilação da rede elétrica da cidade."],
        ["npc5", "Aviso com o nome dela. Vocês têm ideia de quantas vezes, nesses doze anos, alguém apareceu aqui com uma história dessas? Duas. E nas duas vezes, quem apareceu sumiu da cidade antes do fim da semana, sem se despedir de ninguém."]
      ],
      escolhas: [
        { texto: "Prometer que não vão sumir e pedir só uma hora", para: "c3-tomas-resistencia", custo:1 },
        { texto: "Perguntar quem eram essas duas pessoas", para: "c3-tomas-resistencia", custo:0 },
        { texto: "Dizer que o medo dele já é uma resposta importante", para: "c3-tomas-resistencia", custo:0 }
      ]
    },
    "c3-tomas-resistencia": {
      cena: "cena-4",
      falas: [
        ["npc5", "Não vou dizer nomes. Não porque eu seja misterioso, mas porque aprendi que, nesta cidade, nome dito em voz alta vira problema para quem disse. E eu já tenho problemas suficientes com goteira, rato e orçamento cortado pela prefeitura."],
        ["p2", "Tomás, a gente não é daqui, não conhece ninguém e não deve favor a ninguém. Se existe algo errado nos papéis, somos talvez as únicas pessoas que podem olhar sem medo de perder emprego, casa ou parente. Pensa nisso."],
        ["n", "O arquivista gira a xícara entre as mãos. Lá fora, um trovão distante faz as vidraças vibrarem, e a chuva recomeça a tamborilar no telhado de zinco da varanda, primeiro devagar, depois com a força de quem pretende durar a noite inteira."],
        ["npc5", "Uma hora. Vocês olham o que eu trouxer para a mesa de leitura, não circulam sozinhos entre as estantes e não fotografam nada sem me mostrar antes. E se alguém perguntar, vocês vieram pesquisar a história da festa da padroeira. Entendido?"]
      ],
      escolhas: [
        { texto: "Aceitar as condições sem discutir", para: "c3-argumento-casal", custo:1 },
        { texto: "Aceitar, mas pedir também os jornais daquele ano", para: "c3-argumento-casal", custo:1 },
        { texto: "Perguntar o que ele ganha ajudando vocês", para: "c3-argumento-casal", custo:1 }
      ]
    },
    "c3-argumento-casal": {
      cena: "cena-4",
      falas: [
        ["npc5", "O que eu ganho? Talvez dormir uma noite sem sonhar com caixas de papelão. Trabalhei neste arquivo a vida inteira. Conheço cada prateleira pelo cheiro. E há uma caixa, uma única caixa, que eu evito abrir há doze anos."],
        ["p1", "Então o senhor também desconfia de alguma coisa. Não precisa contar tudo agora. Só nos deixa ver os documentos públicos: jornais, registro de óbito, o que qualquer cidadão poderia pedir em horário normal, sem precisar de tempestade nem de súplica."],
        ["n", "Tomás abre a porta de vez, com um gesto resignado de quem acaba de perder uma discussão consigo mesmo. O corredor é estreito, forrado de caixas etiquetadas à mão, com datas que recuam década após década até o século passado."],
        ["npc5", "Entrem, entrem. Sapatos molhados no tapete, por favor, que o assoalho já sofreu demais. E fechem a porta com as três trancas. Se a tempestade quiser entrar, que pelo menos tenha o trabalho de bater como gente civilizada."]
      ],
      escolhas: [
        { texto: "Entrar e trancar a porta como ele pediu", para: "c3-acesso-permitido", custo:0 },
        { texto: "Entrar observando as etiquetas das caixas", para: "c3-acesso-permitido", custo:1 },
        { texto: "Agradecer e oferecer ajuda com a goteira depois", para: "c3-acesso-permitido", custo:1 }
      ]
    },
    "c3-acesso-permitido": {
      cena: "cena-4",
      falas: [
        ["n", "Por dentro, o arquivo é maior do que a fachada sugere: um salão comprido de estantes de madeira escura, com escadas móveis, fichários de gavetinhas e uma mesa de leitura enorme sob luminárias de cúpula verde. O ar tem gosto de poeira antiga e de chá de erva-cidreira."],
        ["npc5", "Sentem-se. Vou buscar os jornais do mês do falecimento e o livro de registros. Não toquem nas caixas do fundo, aquelas com fita vermelha. São processos judiciais antigos e a prefeitura adora inventar regra quando quer esconder preguiça."],
        ["p2", "Ele fala da prefeitura como quem fala de um parente difícil. Rafael, o prefeito, não deve ser muito fã deste lugar. Arquivo é o tipo de instituição que só lembra da gente quando a gente preferia esquecer."],
        ["n", "Enquanto Tomás some entre as estantes, {p1} repara num quadro de avisos com recortes amarelados: editais, convocações, uma lista de terras comunais com nomes de famílias escritos a lápis. Alguns nomes foram riscados e reescritos tantas vezes que o papel quase rasgou."]
      ],
      escolhas: [
        { texto: "Examinar o quadro de avisos de perto", para: "c3-salao-leitura", custo:1 },
        { texto: "Sentar e preparar caderno e caneta", para: "c3-salao-leitura", custo:0 },
        { texto: "Conversar baixo sobre o que esperam encontrar", para: "c3-salao-leitura", custo:1 }
      ]
    },
    "c3-salao-leitura": {
      cena: "cena-4",
      falas: [
        ["n", "Tomás retorna empurrando um carrinho de metal que range a cada volta das rodinhas. Sobre ele, três caixas de papelão reforçado, um volume encadernado em couro gasto e uma pasta fina amarrada com barbante, que ele deposita na mesa com um cuidado quase cerimonioso."],
        ["npc5", "Jornais locais, do ano inteiro. O livro de registros de óbitos do cartório, que veio parar aqui depois da reforma. E esta pasta, que oficialmente não existe no inventário, mas que eu nunca tive coragem de jogar fora. Comecem pelos jornais."],
        ["p1", "Pasta que não existe oficialmente. O senhor guarda muitas coisas assim, Tomás? Porque, se guarda, talvez o arquivo de verdade seja o que não está no inventário, e o resto seja só a versão para visitas."],
        ["npc5", "Todo arquivista guarda uma gaveta que não mostra. A diferença é que a minha pode custar meu emprego, minha aposentadoria e, dependendo do humor de certas famílias, bem mais do que isso. Leiam. Eu faço mais chá."]
      ],
      escolhas: [
        { texto: "Abrir a primeira caixa de jornais", para: "c3-jornais-caixa", custo:1 },
        { texto: "Perguntar o que há na pasta amarrada", para: "c3-jornais-caixa", custo:1 },
        { texto: "Folhear o livro de registros primeiro", para: "c3-jornais-caixa", custo:0 }
      ]
    }
,
    "c3-jornais-caixa": {
      cena: "cena-4",
      falas: [
        ["n", "Os jornais de Santa Bruma daquele ano são folhas finas, impressas numa tipografia que já não existe, com manchetes compostas em tipos móveis e anúncios de armazém, farmácia e oficina de bicicletas. O papel quebra nas dobras se for manuseado sem delicadeza."],
        ["p2", "Olha isto: festa da colheita, campeonato de bocha, a inauguração da ponte nova. A cidade parecia normal. É estranho pensar que, no meio dessas notícias pequenas, estava acontecendo a coisa que todo mundo hoje finge que não aconteceu."],
        ["p1", "É assim que as coisas grandes se escondem: entre a receita de bolo e o resultado do futebol. Vamos procurar o mês do desaparecimento. Se Helena era conhecida na cidade, alguma nota deve ter saído, nem que seja pequena."],
        ["n", "Folheiam semana a semana, com Tomás indicando as datas de memória, sem precisar consultar índice nenhum. A chuva aperta lá fora, e a luminária verde desenha um círculo de luz sobre a mesa, deixando o resto do salão em penumbra."]
      ],
      escolhas: [
        { texto: "Ir direto ao mês do desaparecimento", para: "c3-jornal-primeira-pagina", custo:0 },
        { texto: "Ler as edições anteriores para entender o clima", para: "c3-jornal-primeira-pagina", custo:2 },
        { texto: "Pedir a Tomás que indique a edição certa", para: "c3-jornal-primeira-pagina", custo:1 }
      ]
    },
    "c3-jornal-primeira-pagina": {
      cena: "cena-4",
      falas: [
        ["n", "A edição procurada traz, na primeira página, a manchete sobre a audiência das terras comunais: famílias antigas da cidade disputavam, com a família Vasconcellos, o direito sobre uma faixa de terra usada em comum havia gerações, para plantio, pasto e festas."],
        ["p1", "Então era disso que se tratava. Terras comunais, escritura contestada, audiência marcada. E Helena aparece aqui no meio, citada como representante das famílias. Ela não era uma moradora qualquer, era a voz de metade da cidade."],
        ["npc5", "Helena sabia falar em público como pouca gente. Tinha estudado fora, voltou com ideias de papel passado e direito adquirido. Os Vasconcellos, que sempre resolveram tudo com aperto de mão e favor, não estavam acostumados a ser contrariados com documento."],
        ["p2", "E a audiência ia decidir quem ficava com a terra. Se ela sumisse antes, as famílias perdiam a representante, o prazo corria e a escritura dos Vasconcellos virava fato consumado. Isso não é só contexto, Tomás. Isso é motivo."]
      ],
      escolhas: [
        { texto: "Ler a reportagem inteira, linha por linha", para: "c3-jornal-noticia", custo:0 },
        { texto: "Procurar o nome de Helena nas páginas seguintes", para: "c3-jornal-noticia", custo:1 },
        { texto: "Perguntar a Tomás como a audiência terminou", para: "c3-jornal-noticia", custo:1 }
      ]
    },
    "c3-jornal-noticia": {
      cena: "cena-4",
      falas: [
        ["n", "Duas semanas depois da manchete, uma nota curta, no pé da página três, informa que Helena está desaparecida desde a noite anterior e que buscas são feitas nas margens do rio e nos arredores do moinho. Não há foto, não há detalhes, não há assinatura de repórter."],
        ["p2", "Nota no pé da página, sem assinatura. Para a mulher que liderava a disputa mais importante da cidade, isso é quase um sussurro. Alguém quis que a notícia existisse, para constar, mas que ninguém prestasse atenção nela."],
        ["npc5", "O jornal era do compadre do então prefeito. Eu trabalhava aqui já, e lembro da gráfica recebendo visita naquela semana. Não sei o que foi conversado. Sei que a edição saiu mais fina e que o editor passou a evitar a praça por um tempo."],
        ["p1", "Desaparecida, buscas no rio e no moinho. Guardem isso: primeiro ela desaparece. Quero ver a edição seguinte, e a outra, e como essa história vai mudando conforme os dias passam e ninguém encontra corpo nenhum."]
      ],
      escolhas: [
        { texto: "Abrir a edição da semana seguinte", para: "c3-jornal-edicao-seguinte", custo:1 },
        { texto: "Comparar o tom com outras notícias de desaparecimento", para: "c3-jornal-edicao-seguinte", custo:1 },
        { texto: "Anotar as datas exatas de cada edição", para: "c3-jornal-edicao-seguinte", custo:0 }
      ]
    },
    "c3-jornal-edicao-seguinte": {
      cena: "cena-4",
      falas: [
        ["n", "A edição seguinte não menciona buscas. Em vez disso, uma nota ainda menor comunica, com linguagem burocrática, o falecimento de Helena e o sepultamento realizado pela família, sem velório aberto, em razão do estado do corpo encontrado nas águas."],
        ["p1", "Em uma semana, ela passa de desaparecida a sepultada, sem velório, sem foto, sem nome de quem encontrou o corpo. A cidade inteira aceitou isso? Ninguém estranhou a pressa, ninguém pediu para ver, ninguém perguntou onde exatamente?"],
        ["npc5", "Estranhar, muita gente estranhou. Perguntar em voz alta é outra história. A audiência das terras aconteceu no mês seguinte, sem representante das famílias, e a escritura dos Vasconcellos foi reconhecida. Depois disso, cada um cuidou da própria vida."],
        ["n", "Tomás desamarra, enfim, a pasta fina que trouxera no carrinho. Dentro, entre papéis de seda, há uma fotografia antiga em preto e branco, que ele desliza sobre a mesa com dois dedos, como quem empurra algo que pode morder."]
      ],
      escolhas: [
        { texto: "Pegar a fotografia antiga com cuidado", para: "c3-foto-antiga", custo:1, pista: "foto" },
        { texto: "Perguntar de onde veio aquela fotografia", para: "c3-foto-antiga", custo:0, pista: "foto" },
        { texto: "Olhar primeiro o verso da fotografia", para: "c3-foto-antiga", custo:1, pista: "foto" }
      ]
    },
    "c3-foto-antiga": {
      cena: "cena-4",
      falas: [
        ["n", "A fotografia mostra um grupo diante do moinho, num dia de festa: mesas compridas, bandeirolas, crianças de roupa de domingo e, no centro, Helena, jovem, de vestido claro, segurando um papel enrolado como quem segura um troféu. Ao lado dela, mais jovens também, Lúcia e Rafael sorriem para a câmera."],
        ["p2", "Então eles se conheciam bem. Helena, Lúcia, Rafael, todos juntos, todos sorrindo, diante do moinho nas terras disputadas. Isso muda a história: não era uma briga entre estranhos, era uma briga dentro do mesmo círculo."],
        ["npc5", "Cresceram juntos. Helena e Lúcia eram inseparáveis, até a disputa das terras virar disputa de família, de herança e de orgulho. Rafael entrou na política prometendo mediar e acabou prefeito com o apoio dos Vasconcellos. Tirem suas conclusões."],
        ["p1", "Repara no papel enrolado na mão dela e na placa ao fundo, na cerca do moinho. Está escrito terras comunais, com a data da fundação. A foto prova que o uso comum era público, celebrado, fotografado. Não era invenção dela."]
      ],
      escolhas: [
        { texto: "Examinar cada rosto da fotografia", para: "c3-foto-detalhes", custo:0, exigePista: "foto" },
        { texto: "Perguntar quem tirou a fotografia", para: "c3-foto-detalhes", custo:1 },
        { texto: "Comparar a foto com a nota do jornal", para: "c3-foto-detalhes", custo:1 }
      ]
    },
    "c3-foto-detalhes": {
      cena: "cena-4",
      falas: [
        ["n", "Com a lupa que Tomás empresta, os detalhes aparecem: o medalhão no pescoço de Helena, a mão de Lúcia pousada no ombro dela, um homem de chapéu virado de costas no canto da imagem e, atrás das mesas, a cerca nova que os Vasconcellos mandariam erguer anos depois."],
        ["p2", "O homem de costas está em todas? Não, só nesta. Mas a postura é de quem não quer ser reconhecido, mesmo numa festa. E a mão da Lúcia no ombro dela não parece de inimiga. Parece de irmã. O que aconteceu entre as duas?"],
        ["npc5", "Dinheiro e terra fazem isso com irmãs de criação. Quando o pai de Lúcia apresentou a escritura, Helena disse em público que o documento era falso. A partir daí, cada família escolheu um lado e a cidade inteira rachou pelo meio."],
        ["p1", "E a foto ficou guardada na sua pasta que não existe, Tomás. Você preservou a prova de que Helena tinha razão sobre o uso comum das terras. Isso não é trabalho de arquivista neutro. Isso é alguém guardando munição para um dia."]
      ],
      escolhas: [
        { texto: "Virar a foto e ler o que está escrito atrás", para: "c3-verso-foto", custo:1 },
        { texto: "Perguntar por que ele guardou a foto escondida", para: "c3-verso-foto", custo:1 },
        { texto: "Guardar uma cópia mental de cada detalhe", para: "c3-verso-foto", custo:0 }
      ]
    },
    "c3-verso-foto": {
      cena: "cena-4",
      falas: [
        ["n", "No verso da fotografia, uma caligrafia caprichada registrou a data da festa e os nomes das pessoas, da esquerda para a direita. Um nome, porém, foi riscado com tanta força que a ponta da caneta quase furou o papel fotográfico."],
        ["p2", "Riscaram um nome, mas dá para ler as letras por baixo do risco, contra a luz. É o nome do homem de chapéu, o de costas. Alguém quis apagar essa pessoa da festa, mas não teve coragem de destruir a foto inteira."],
        ["npc5", "Eu recebi essa foto num envelope, sem remetente, meses depois do sepultamento. Guardei porque destruir documento é o único pecado que arquivista não comete. Nunca soube quem mandou. Ou fingi não saber, que às vezes é a mesma coisa."],
        ["p1", "Envelope sem remetente, nome riscado, foto preservada. Alguém queria que isso sobrevivesse, mas não queria ser identificado. Combina com um aviso assinado por uma morta, doze anos depois. Vamos ao livro de registros agora."]
      ],
      escolhas: [
        { texto: "Pedir o livro de registros de óbitos", para: "c3-livro-registros", custo:1 },
        { texto: "Perguntar se houve outros envelopes sem remetente", para: "c3-livro-registros", custo:1 },
        { texto: "Anotar o nome riscado no caderno", para: "c3-livro-registros", custo:1 }
      ]
    },
    "c3-livro-registros": {
      cena: "cena-4",
      falas: [
        ["n", "O livro de registros é um volume pesado, de capa de couro rachada e páginas numeradas à mão. Cada óbito ocupa algumas linhas em caligrafia de escrivão: nome, idade, causa, local, declarante. Tomás o abre com a reverência de quem manuseia um instrumento delicado."],
        ["npc5", "Este livro veio do cartório quando o prédio foi reformado. Na época, disseram que era temporário. Doze anos depois, continua aqui, e ninguém da prefeitura jamais pediu de volta. Há esquecimentos que são muito convenientes para certas pessoas."],
        ["p2", "Ou há pessoas que preferem que o livro fique longe de olhares curiosos, com um arquivista que não faz perguntas. Só que você faz perguntas, Tomás, nem que seja para si mesmo, no meio da noite, com a caixa que evita abrir."],
        ["n", "Tomás não responde. Apenas gira o livro na direção dos dois e aponta, com a unha bem aparada, o índice alfabético colado na contracapa, onde os nomes foram listados por uma mão diferente da que escreveu os registros."]
      ],
      escolhas: [
        { texto: "Procurar o nome de Helena no índice", para: "c3-indice-nomes", custo:1 },
        { texto: "Folhear os registros daquele ano em ordem", para: "c3-indice-nomes", custo:0 },
        { texto: "Observar a caligrafia das páginas ao redor", para: "c3-indice-nomes", custo:1 }
      ]
    },
    "c3-indice-nomes": {
      cena: "cena-4",
      falas: [
        ["n", "O índice traz o nome de Helena com o número da página, escrito numa tinta mais escura que a dos nomes vizinhos. {p1} e {p2} se entreolham: até a cor da tinta parece contar uma história diferente da versão oficial."],
        ["p1", "Tinta diferente no índice. Pode ser só um acréscimo tardio, alguém completando a lista depois. Mas, juntando com a nota sem assinatura e o sepultamento sem velório, cada detalhe pequeno começa a apontar na mesma direção."],
        ["npc5", "Virem a página com cuidado, por favor. O papel dessas folhas já foi molhado uma vez, numa enchente antiga, e rasga se a gente respirar forte. Eu seguro a lombada, vocês leem. E leiam tudo, não só o nome dela."],
        ["n", "A página indicada está entre dois registros comuns: um lavrador idoso e uma criança natimorta. No meio deles, o registro de Helena ocupa mais linhas que o habitual, como se quem escreveu precisasse convencer alguém de cada palavra."]
      ],
      escolhas: [
        { texto: "Ler o registro completo de Helena", para: "c3-certidao-entrada", custo:1, pista: "certidao" },
        { texto: "Ler também os registros vizinhos para comparar", para: "c3-certidao-entrada", custo:0, pista: "certidao" },
        { texto: "Pedir que Tomás leia em voz alta", para: "c3-certidao-entrada", custo:1, pista: "certidao" }
      ]
    },
    "c3-certidao-entrada": {
      cena: "cena-4",
      falas: [
        ["n", "A certidão de óbito, transcrita no livro, declara que Helena morreu por afogamento, que o corpo foi encontrado nas águas do rio e que o sepultamento ocorreu no cemitério municipal, com declaração prestada por um funcionário da prefeitura e atestado assinado pelo médico da cidade."],
        ["p2", "Afogamento, corpo encontrado, sepultamento rápido. No papel, está tudo amarrado: causa, local, declarante, médico. É o tipo de documento feito para encerrar perguntas, não para respondê-las. Cada linha parece ensaiada para soar definitiva."],
        ["p1", "Espera. Volta na parte do atestado e do número do livro de registros do cartório. Tem alguma coisa aqui que não combina com o resto da página. Lê de novo, devagar, principalmente os códigos e as datas do cabeçalho."],
        ["npc5", "Vocês perceberam rápido. Eu levei anos para admitir o que estava vendo, e olha que eu conheço cada formulário que esta cidade já usou. Leiam o cabeçalho outra vez. Comparem com o registro da página anterior."]
      ],
      escolhas: [
        { texto: "Comparar o cabeçalho com o registro anterior", para: "c3-certidao-erro", custo:1, exigePista: "certidao" },
        { texto: "Perguntar a Tomás o que ele viu de errado", para: "c3-certidao-erro", custo:1 },
        { texto: "Examinar o selo e a numeração do formulário", para: "c3-certidao-erro", custo:1 }
      ]
    },
    "c3-certidao-erro": {
      cena: "cena-4",
      falas: [
        ["n", "O erro salta aos olhos quando comparado: o código do formulário e o modelo de selo usados no registro de Helena só passaram a existir três anos depois da data declarada do óbito. Todos os outros registros da época usam o modelo antigo, sem exceção."],
        ["p1", "Então este registro não foi feito na data que declara. Foi preenchido depois, com formulário novo, e inserido no livro como se sempre tivesse estado aqui. A morte de Helena, no papel, foi fabricada retroativamente."],
        ["p2", "Isso explica a tinta diferente no índice, a nota sem assinatura, a pressa do sepultamento que ninguém viu. Não havia corpo para velar. Havia uma história para encerrar, e ela foi encerrada com papel, carimbo e silêncio comprado ou imposto."],
        ["npc5", "Eu conferi dezenas de vezes, torcendo para estar enganado. O modelo novo entrou em uso quando o cartório trocou de sistema, três anos depois. Quem forjou isto sabia escrever como escrivão, mas não sabia, ou não se importou, com o detalhe do formulário."]
      ],
      escolhas: [
        { texto: "Perguntar quem tinha acesso ao livro naquela época", para: "c3-tomas-confrontado", custo:0 },
        { texto: "Fotografar mentalmente cada detalhe do erro", para: "c3-tomas-confrontado", custo:1 },
        { texto: "Perguntar por que ele nunca denunciou isso", para: "c3-tomas-confrontado", custo:1 }
      ]
    }
,
    "c3-tomas-confrontado": {
      cena: "cena-4",
      falas: [
        ["npc5", "Por que eu não denunciei? Porque denúncia aqui se faz para a delegacia, que na época obedecia à prefeitura, que devia favores aos Vasconcellos. E porque eu tinha mãe doente, emprego público e medo. Medo também é um documento, só não fica no arquivo."],
        ["p2", "Ninguém aqui está julgando você, Tomás. Guardar a foto, preservar o livro, abrir a porta hoje à noite: isso tudo também é uma forma de resistência, mesmo que tenha levado doze anos para encontrar companhia."],
        ["n", "O arquivista tira os óculos e limpa as lentes na barra do cardigã, um gesto que repete quando precisa ganhar tempo. Lá fora, a tempestade sacode as janelas altas do salão, e uma goteira começa a pingar, ritmada, dentro de um balde no canto."],
        ["npc5", "Se vão mexer nisto, mexam direito. Há mais papel espalhado por este arquivo do que a caixa que eu evito. Periódicos, índices de imóveis, fotografias, atas da câmara. Sozinhos, vocês levam a noite inteira. Separados, talvez levem uma hora."]
      ],
      escolhas: [
        { texto: "Aceitar dividir a investigação entre os dois", para: "c3-tomas-silencio", custo:1 },
        { texto: "Perguntar o que ele recomenda olhar primeiro", para: "c3-tomas-silencio", custo:0 },
        { texto: "Prometer proteger o nome dele no que vier", para: "c3-tomas-silencio", custo:0 }
      ]
    },
    "c3-tomas-silencio": {
      cena: "cena-4",
      falas: [
        ["n", "Tomás desenha, num papel de rascunho, um mapa simples do arquivo: à esquerda, a seção de periódicos e anúncios antigos; ao fundo, os índices de imóveis e cartório; à direita, as gavetas de fotografias e negativos; e, na sala menor, as atas e correspondências da câmara."],
        ["p1", "Quatro frentes e uma noite só. A gente se separa, cada um investiga duas possibilidades combinadas, e volta para esta mesa com o que encontrar. Se algo der errado, grita. Arquivo velho ecoa que é uma beleza."],
        ["p2", "Combinado. Nada de heroísmo solitário, nada de abrir caixa com fita vermelha sem avisar. A gente volta para cá, compara as anotações e só então decide o próximo passo. E, Tomás, obrigada por confiar na gente."],
        ["npc5", "Não agradeçam ainda. Confiança, nesta cidade, é uma moeda que já faliu muita gente boa. Vão. Eu fico na mesa, de olho na porta, e se alguém bater, vocês viram pesquisadores da festa da padroeira outra vez."]
      ],
      escolhas: [
        { texto: "Decidir quem investiga cada seção do arquivo", para: "c3-separacao", custo:1 },
        { texto: "Estudar o mapa desenhado por Tomás antes de ir", para: "c3-separacao", custo:1 }
      ]
    },
    "c3-separacao": {
      cena: "cena-4",
      falas: [
        ["n", "O salão se divide em corredores de estantes que somem na penumbra, cada um com seu cheiro: tinta de jornal, couro de encadernação, poeira de fotografia antiga. {p1} e {p2} se olham uma última vez sobre a mesa de leitura, sob a luz verde das luminárias."],
        ["p1", "Eu vou por um lado, você pelo outro, e a gente se encontra aqui com o que descobrir. Se encontrar algo importante, não espera terminar tudo: volta e me chama. Papel antigo pode esperar, a gente não."],
        ["p2", "E se eu gritar, você vem correndo, mesmo que esteja no meio da descoberta do século. Combinado? Então vai. Quanto mais rápido a gente vasculhar este lugar, mais cedo a gente entende o tamanho do que fizeram com a Helena."]
      ],
      separacao: {
        custo:1,
        opcoes1: [
          { texto: "Investigar os periódicos e anúncios antigos", flag: "c3-p1-periodicos" },
          { texto: "Investigar os índices de imóveis e do cartório", flag: "c3-p1-imoveis" }
        ],
        opcoes2: [
          { texto: "Investigar as gavetas de fotografias e negativos", flag: "c3-p2-fotos" },
          { texto: "Investigar as atas e correspondências da câmara", flag: "c3-p2-atas" }
        ],
        resultados: {
          "0-0": "c3-sep-0-0",
          "0-1": "c3-sep-0-1",
          "1-0": "c3-sep-1-0",
          "1-1": "c3-sep-1-1"
        }
      }
    },
    "c3-sep-0-0": {
      cena: "cena-4",
      falas: [
        ["n", "Na seção de periódicos, {p1} encontra os anúncios oficiais da época: a convocação da audiência das terras foi publicada uma única vez, em letra miúda, na véspera de um feriado, quando metade da cidade viajava. Legal no papel, invisível na prática."],
        ["p1", "E tem mais: um anúncio de compra de terras, assinado por uma empresa de nome genérico, oferecendo dinheiro vivo pelas posses das famílias comunais, semanas antes do desaparecimento. Alguém estava preparando o terreno, no sentido literal."],
        ["n", "Nas gavetas de fotografias, {p2} encontra negativos da mesma festa do moinho. Num deles, ainda não revelado na época, Helena aparece conversando ao pé do ouvido com o homem de chapéu, longe das mesas, com expressão de quem recebe uma ameaça."],
        ["p2", "O negativo prova que ele estava lá e que a conversa não foi amigável. Junto com o anúncio escondido e a oferta de compra, a gente tem pressão por todos os lados: papel, dinheiro e medo, tudo antes de ela sumir."]
      ],
      escolhas: [
        { texto: "Voltar à mesa e comparar as descobertas", para: "c3-reencontro", custo:1 },
        { texto: "Anotar os números dos negativos e anúncios", para: "c3-reencontro", custo:1 }
      ]
    },
    "c3-sep-0-1": {
      cena: "cena-4",
      falas: [
        ["n", "Entre os periódicos, {p1} descobre que a convocação da audiência saiu em letra miúda na véspera de feriado e que, semanas antes, uma empresa de nome genérico anunciava compra de posses das famílias comunais, pagando em dinheiro vivo, sem perguntas."],
        ["p1", "Pressão econômica antes do desaparecimento. Quem não vendesse por bem, enfrentaria a audiência sem a representante. E quem representava as famílias era justamente a mulher que estava prestes a virar uma nota no pé da página."],
        ["n", "Na sala das atas, {p2} encontra a ata da sessão em que a escritura dos Vasconcellos foi reconhecida: votação rápida, sem debate registrado, e a assinatura de Rafael, então vereador, ao lado de uma observação sobre urgência que ninguém justificou."],
        ["p2", "E nas correspondências há um ofício pedindo a transferência do livro de registros para o arquivo, assinado três anos depois do óbito, bem na época do formulário novo. A papelada se moveu exatamente quando precisava ser alterada."]
      ],
      escolhas: [
        { texto: "Voltar à mesa e comparar as descobertas", para: "c3-reencontro", custo:1 },
        { texto: "Copiar os trechos principais das atas", para: "c3-reencontro", custo:0 }
      ]
    },
    "c3-sep-1-0": {
      cena: "cena-4",
      falas: [
        ["n", "Nos índices de imóveis, {p1} segue a cadeia de registros das terras comunais e encontra o salto: uma transcrição antiga, em nome das famílias, seguida de uma averbação posterior que transfere tudo aos Vasconcellos citando uma escritura que ninguém localiza."],
        ["p1", "A escritura citada não está em caixa nenhuma. O índice aponta para um documento que não existe no acervo, como se a referência bastasse. Foi assim que a terra mudou de dono: com uma citação vazia e carimbo oficial."],
        ["n", "Nas fotografias, {p2} acha negativos não revelados da festa do moinho. Num deles, Helena conversa ao pé do ouvido com o homem de chapéu, afastada das mesas, e a linguagem corporal dos dois é de confronto, não de festa."],
        ["p2", "Então temos o documento fantasma de um lado e a ameaça fotografada do outro. A terra foi tomada no papel e a resistência foi intimidada pessoalmente. Falta só ligar os nomes a cada uma dessas pontas."]
      ],
      escolhas: [
        { texto: "Voltar à mesa e comparar as descobertas", para: "c3-reencontro", custo:1 },
        { texto: "Anotar os números de matrícula dos imóveis", para: "c3-reencontro", custo:1 }
      ]
    },
    "c3-sep-1-1": {
      cena: "cena-4",
      falas: [
        ["n", "Nos índices de imóveis, {p1} descobre que a transferência das terras comunais aos Vasconcellos se apoia numa escritura citada, mas inexistente no acervo: a averbação existe, o documento que a justificaria, não. Um salto no papel, aceito por todos."],
        ["p1", "É o mesmo padrão da certidão: o registro existe, a base dele é que foi fabricada ou sumiu. Quem fez isso entendia de burocracia o bastante para saber que quase ninguém confere a origem, só o carimbo."],
        ["n", "Nas atas da câmara, {p2} encontra a sessão relâmpago que reconheceu a escritura, com assinatura de Rafael e urgência injustificada, além do ofício que transferiu o livro de registros ao arquivo três anos após o óbito declarado."],
        ["p2", "A transferência do livro coincide com a época do formulário novo da certidão. Mexeram nos papéis quando os papéis estavam em trânsito, longe do cartório, sob responsabilidade de ninguém em particular. Foi tudo planejado com calma."]
      ],
      escolhas: [
        { texto: "Voltar à mesa e comparar as descobertas", para: "c3-reencontro", custo:1 },
        { texto: "Copiar datas e assinaturas das atas", para: "c3-reencontro", custo:0 }
      ]
    },
    "c3-reencontro": {
      cena: "cena-4",
      falas: [
        ["n", "De volta à mesa de leitura, os dois espalham as anotações entre a foto antiga, o livro de registros e as xícaras de chá já frio. Tomás escuta em silêncio, com as mãos cruzadas, como quem ouve a própria vida sendo resumida por estranhos."],
        ["p1", "Separados, cada um achou uma ponta. Juntando: pressão para vender, audiência esvaziada, desaparecimento, morte no papel fabricada depois e terra transferida com documento fantasma. Não é uma sequência de acasos. É um plano executado em etapas."],
        ["p2", "E o plano funcionou por doze anos porque cada pedaço estava guardado num lugar diferente, com uma pessoa diferente tendo medo de falar. A gente só enxergou o desenho inteiro porque olhou para tudo na mesma noite."],
        ["npc5", "Vocês fizeram em uma hora o que a cidade não fez em doze anos. Agora vem a parte difícil: decidir o que esse desenho significa e quem, exatamente, segurava o lápis. Porque papel não se forja sozinho, e terra não muda de dono por vontade própria."]
      ],
      escolhas: [
        { texto: "Organizar as anotações em ordem cronológica", para: "c3-notas-comparadas", custo:0 },
        { texto: "Perguntar a Tomás quem ele acha que comandou tudo", para: "c3-notas-comparadas", custo:1 },
        { texto: "Relêr a certidão com as novas informações", para: "c3-notas-comparadas", custo:1 }
      ]
    },
    "c3-notas-comparadas": {
      cena: "cena-4",
      falas: [
        ["n", "Na folha de rascunho de Tomás, a cronologia toma forma: festa no moinho, anúncio de compra, convocação escondida, desaparecimento, nota de falecimento, audiência sem representante, escritura reconhecida e, três anos depois, o livro de registros transferido e a certidão refeita."],
        ["p2", "O detalhe dos três anos é o que me intriga. Se a morte foi inventada na época, por que refazer o registro três anos depois? Alguém precisou do papel em ordem para alguma coisa específica, naquele momento específico."],
        ["p1", "Talvez uma venda, um financiamento, uma herança. Terra tomada com documento frágil precisa de papel limpo quando vai ser negociada com gente de fora, que confere formulário, selo e código. Aí a forja antiga precisou de acabamento."],
        ["npc5", "Vocês estão perto. Mas cuidado: dedução boa é a que se apoia no documento, não a que se apaixona pela própria elegância. Olhem de novo para o erro da certidão e me digam o que ele realmente prova, sem enfeite."]
      ],
      escolhas: [
        { texto: "Voltar ao erro da certidão e pensar com calma", para: "c3-puzzle-intro", custo:1 },
        { texto: "Pedir que Tomás teste o raciocínio dos dois", para: "c3-puzzle-intro", custo:0 }
      ]
    }
,
    "c3-puzzle-intro": {
      cena: "cena-4",
      falas: [
        ["n", "Tomás coloca lado a lado o registro de Helena e o registro anterior, do lavrador idoso. Sob a luz verde, as diferenças ficam evidentes: modelo de formulário, selo, código do cartório e até o espaçamento das linhas digitadas à máquina."],
        ["npc5", "Façam de conta que eu sou a delegada, ou um juiz, ou a própria Lúcia Vasconcellos com um advogado caro do lado. Vocês têm um erro num documento antigo. O que esse erro prova, exatamente? Escolham a interpretação que se sustenta."],
        ["p1", "Certo, vamos por partes. O formulário só existiu três anos depois da data do óbito. O índice foi completado com tinta diferente. O livro foi transferido ao arquivo na mesma época. E nenhum outro registro daquele ano usa o modelo novo."],
        ["p2", "E a pergunta não é só o que aconteceu, é o que a gente pode afirmar sem dar munição para desmentirem tudo. Se a gente exagerar na conclusão, eles derrubam o exagero e enterram o resto junto. Precisão aqui é proteção."]
      ],
      escolhas: [
        { texto: "Formular a interpretação mais forte e defensável", para: "c3-puzzle-primeira", custo:1 },
        { texto: "Listar as interpretações possíveis antes de escolher", para: "c3-puzzle-primeira", custo:1 }
      ]
    },
    "c3-puzzle-primeira": {
      cena: "cena-4",
      falas: [
        ["n", "O silêncio do arquivo parece esperar a resposta. Lá fora, a chuva bate nas janelas altas; dentro, apenas o tique-taque de um relógio de parede e a respiração dos três ao redor da mesa. Tomás cruza os braços, no papel de juiz severo."],
        ["p1", "Então vamos lá. O que o erro do formulário prova, de verdade, sobre a morte de Helena e sobre quem mexeu nesses papéis?"],
        ["p2", "Pensa no que um advogado da família faria com cada versão. A gente precisa da interpretação que continua de pé mesmo depois do pior interrogatório possível, não da que soa melhor numa noite de tempestade."]
      ],
      escolhas: [
        { texto: "O registro foi refeito anos depois para dar aparência legal a uma morte que nunca foi comprovada", para: "c3-puzzle-acerto", custo:1, flag: "deducao-certa" },
        { texto: "Foi só um descuido burocrático de um escrivão distraído ao copiar registros antigos", para: "c3-puzzle-duvida", custo:1 },
        { texto: "Tomás alterou o livro recentemente para incriminar os Vasconcellos", para: "c3-puzzle-duvida2", custo:2 },
        { texto: "Helena trocou de identidade com outra pessoa no dia do desaparecimento", para: "c3-puzzle-duvida", custo:1 }
      ]
    },
    "c3-puzzle-duvida": {
      cena: "cena-4",
      falas: [
        ["npc5", "Não. Se fosse descuido, outros registros teriam o mesmo erro, e não têm. Se fosse troca de identidade, haveria um corpo, um velório, alguém chorando sobre um caixão de verdade. Vocês estão fugindo da conclusão porque ela é grande demais."],
        ["n", "A repreensão custa tempo: Tomás faz os dois conferirem, página por página, os registros vizinhos, o índice e os códigos de formulário de cada ano. A chuva avança, a noite encurta, e a goteira do balde marca os minutos perdidos."],
        ["p2", "Tá bom, ele tem razão. A gente tentou a explicação confortável e ela não se sustenta nos documentos. Vamos olhar de novo, sem medo do tamanho da conclusão, e montar a interpretação peça por peça."],
        ["p1", "Formulário posterior, tinta diferente, livro transferido, nenhum outro registro igual. Cada peça sozinha é pequena. Juntas, elas só apontam para um lugar. Respira e formula de novo, com precisão."]
      ],
      escolhas: [
        { texto: "Revisar as provas e formular de novo", para: "c3-puzzle-revisao", custo:1 },
        { texto: "Pedir a Tomás uma pista sobre o raciocínio", para: "c3-puzzle-revisao", custo:2 }
      ]
    },
    "c3-puzzle-duvida2": {
      cena: "cena-4",
      falas: [
        ["npc5", "Eu? Se eu quisesse incriminar alguém, não esperaria doze anos nem chamaria dois viajantes para testemunhar a minha própria forja. E a tinta do índice envelheceu junto com o resto da página. Quem fez isto fez há muito tempo."],
        ["n", "A desconfiança custa caro em tempo e em clima: Tomás se fecha, serve o chá em silêncio e só volta a falar depois que os dois examinam, um a um, os registros dos anos seguintes, confirmando a idade da tinta e do papel."],
        ["p1", "Desculpa, Tomás. A gente precisava testar todas as hipóteses, inclusive as injustas. O documento não foi mexido recentemente. Foi mexido na época certa para quem precisava dele limpo, e isso muda tudo."],
        ["p2", "Vamos voltar às peças sem apontar dedo para quem está do nosso lado. Formulário novo, transferência do livro, índice refeito. O que isso prova, se a gente tiver coragem de dizer em voz alta?"]
      ],
      escolhas: [
        { texto: "Revisar as provas e formular de novo", para: "c3-puzzle-revisao", custo:0 },
        { texto: "Pedir desculpas e recomeçar o raciocínio", para: "c3-puzzle-revisao", custo:2 }
      ]
    },
    "c3-puzzle-revisao": {
      cena: "cena-4",
      falas: [
        ["n", "De volta à mesa, com as páginas conferidas e o chá reheito, o desenho está mais nítido do que nunca. Tomás, já sem o papel de juiz, observa os dois com uma expectativa que ele tenta, sem sucesso, disfarçar de indiferença."],
        ["p1", "Última chance de formular direito, antes que a noite acabe e a cidade acorde. O que o erro prova, sem exagero e sem covardia?"],
        ["p2", "E lembra: a conclusão certa não precisa explicar tudo. Precisa explicar o documento. O resto, quem fez e por quê, a gente descobre depois, com outras provas e outras conversas."]
      ],
      escolhas: [
        { texto: "O registro foi refeito anos depois para dar aparência legal a uma morte nunca comprovada", para: "c3-puzzle-acerto", custo:1, flag: "deducao-certa" },
        { texto: "Ainda pode ter sido um erro honesto de arquivamento, sem intenção de enganar ninguém", para: "c3-puzzle-sem-certeza", custo:1 },
        { texto: "O erro prova sozinho quem forjou o documento e por qual motivo", para: "c3-puzzle-sem-certeza", custo:1 }
      ]
    },
    "c3-puzzle-acerto": {
      cena: "cena-4",
      falas: [
        ["npc5", "Isso. Exatamente isso. O registro foi refeito anos depois, com formulário que não existia na data declarada, para dar aparência legal a uma morte que nunca foi comprovada por corpo, velório ou testemunha independente."],
        ["p1", "O que significa que, legalmente, Helena morreu no papel muito depois de desaparecer. E que alguém, com acesso ao livro e conhecimento de burocracia, precisou que essa morte parecesse antiga, oficial e inquestionável."],
        ["p2", "E significa também que ela pode estar viva, como o aviso diz. Se houvesse um corpo, não precisariam fabricar o papel com tanto cuidado. A forja é, paradoxalmente, a melhor prova de que ela sobreviveu."],
        ["n", "Tomás solta um suspiro longo, de quem finalmente ouve outra pessoa dizer a frase que ele repetiu sozinho por doze anos. Pela primeira vez na noite, o arquivista sorri de verdade, um sorriso cansado e aliviado."]
      ],
      escolhas: [
        { texto: "Perguntar o que fazer com essa conclusão", para: "c3-deducao-consequencia", custo:1 },
        { texto: "Anotar a formulação exata no caderno", para: "c3-deducao-consequencia", custo:0 }
      ]
    },
    "c3-puzzle-sem-certeza": {
      cena: "cena-4",
      falas: [
        ["npc5", "Vocês ainda estão, ou com medo da conclusão, ou querendo que ela diga mais do que o documento permite. Nem covardia nem exagero servem. Mas a noite não espera, e o papel continua aqui, esperando quem tenha coragem e precisão."],
        ["n", "Mesmo sem fechar a interpretação, os fatos permanecem sobre a mesa: formulário posterior, índice refeito, livro transferido, morte sem corpo. A dúvida sobre como formular não apaga o que os documentos mostram, apenas adia o confronto."],
        ["p2", "A gente pode não ter a frase perfeita ainda, mas sabe o suficiente para não aceitar a versão oficial. O resto a gente constrói com o que vier. Não vamos travar aqui por perfeccionismo enquanto a cidade se move lá fora."],
        ["p1", "Concordo. Guardamos as anotações, protegemos as fontes e seguimos. Se a conclusão precisar de mais prova, a gente busca. O importante é que a certidão, sozinha, já não sustenta a história que contaram por doze anos."]
      ],
      escolhas: [
        { texto: "Seguir em frente com o que já sabem", para: "c3-deducao-consequencia", custo:1 },
        { texto: "Pedir a Tomás que guarde cópias de tudo", para: "c3-deducao-consequencia", custo:1 }
      ]
    },
    "c3-deducao-consequencia": {
      cena: "cena-4",
      falas: [
        ["n", "A conclusão muda o peso de tudo o que viram até aqui: o aviso de Helena deixa de ser lenda de pousada e vira pista de uma mulher que talvez tenha passado doze anos escondida, esperando a tempestade certa, ou as pessoas certas, para reaparecer."],
        ["p1", "Se ela está viva, alguém na mansão sabe, ou pelo menos desconfia. A escritura forjada, a certidão refeita, a terra tomada: tudo passa pela família Vasconcellos e por quem assinou em volta, na câmara, no cartório, na prefeitura."],
        ["npc5", "Cuidado com o tamanho do passo. Vocês têm papel antigo e uma dedução sólida. Eles têm dinheiro, sobrenome e doze anos de prática em fazer gente curiosa sumir da cidade antes do fim da semana, como eu avisei na porta."],
        ["p2", "Então a gente não confronta ninguém hoje à noite sem preparo. Primeiro, mais papel. Você falou de uma caixa que evita abrir há doze anos, Tomás. Talvez tenha chegado a hora de ela parar de esperar."]
      ],
      escolhas: [
        { texto: "Usar a dedução para convencer Tomás a abrir a caixa", para: "c3-caixa-lacrada", custo:1, exigeFlag: "deducao-certa" },
        { texto: "Pedir com calma para ver a caixa evitada", para: "c3-caixa-lacrada", custo:1 },
        { texto: "Perguntar o que ele teme encontrar na caixa", para: "c3-caixa-lacrada", custo:0 }
      ]
    },
    "c3-caixa-lacrada": {
      cena: "cena-4",
      falas: [
        ["n", "Tomás conduz os dois até o fundo do salão, onde uma caixa de papelão reforçado repousa sob uma lona, com a etiqueta escrita à mão: processos encerrados, não inventariar. A fita adesiva que a lacra já amarelou e se descola nas bordas."],
        ["npc5", "Esta caixa chegou com o livro de registros, na transferência de três anos depois. Veio sem lista de conteúdo, e a ordem verbal era guardar sem abrir. Eu obedeci por doze anos. Obediência também pode ser uma forma de covardia."],
        ["p1", "Você não precisa abrir se não quiser. Mas, se a gente abrir junto, a responsabilidade se divide, e o que houver aí dentro pode ser a peça que liga a certidão refeita à escritura fantasma das terras."],
        ["n", "O arquivista apoia a mão sobre a tampa, como quem cumprimenta um velho conhecido. Lá fora, um raio ilumina as janelas altas por um segundo, desenhando as estantes em silhueta, e o trovão chega logo depois, sacudindo o prédio inteiro."]
      ],
      escolhas: [
        { texto: "Abrir a caixa juntos, com cuidado", para: "c3-inventario-antigo", custo:1 },
        { texto: "Deixar Tomás decidir sem pressão", para: "c3-inventario-antigo", custo:1 },
        { texto: "Fotografar mentalmente o lacre antes de abrir", para: "c3-inventario-antigo", custo:1 }
      ]
    },
    "c3-inventario-antigo": {
      cena: "cena-4",
      falas: [
        ["n", "Dentro da caixa, em vez de processos, há um inventário antigo de bens e papéis, listas de documentos transferidos e uma relação de caixas que deveriam ter chegado ao arquivo e nunca chegaram. Entre os itens faltantes, um chama a atenção dos três ao mesmo tempo."],
        ["p2", "Olha isto: escritura original das terras comunais, com as assinaturas das famílias, consta como transferida para o arquivo, mas nunca deu entrada. Alguém desviou o documento no caminho, ou ele nunca saiu de onde estava."],
        ["npc5", "Se a escritura original existiu e foi desviada, a versão dos Vasconcellos nunca teve base. E se ela ainda existe em algum lugar, é o papel mais perigoso de Santa Bruma. Quem o tiver, tem a cidade inteira na mão."],
        ["p1", "Então a caça não é só pela verdade sobre Helena. É por um documento que pode desfazer doze anos de posse, venda e poder. Não admira que gente curiosa suma da cidade. A gente acabou de ficar muito mais curioso."]
      ],
      escolhas: [
        { texto: "Anotar cada item faltante do inventário", para: "c3-telefone-toca", custo:0 },
        { texto: "Perguntar quem assinou a transferência da caixa", para: "c3-telefone-toca", custo:1 },
        { texto: "Guardar o inventário de volta com cuidado", para: "c3-telefone-toca", custo:1 }
      ]
    }
,
    "c3-telefone-toca": {
      cena: "cena-4",
      falas: [
        ["n", "O telefone fixo do arquivo, um aparelho antigo de disco sobre a mesa de Tomás, toca de repente, alto demais para o silêncio do salão. Os três se encaram. Ninguém telefona para um arquivo municipal no meio de uma tempestade, fora do horário, por acaso."],
        ["npc5", "Ninguém sabe que vocês estão aqui. Ou, pelo menos, ninguém deveria saber. A Cida sabe que vocês perguntaram pelo arquivo, e nesta cidade notícia anda mais rápido que a água da enchente. Deixo tocar ou atendo?"],
        ["p1", "Atende, Tomás. Se for para você, a gente fica quieto. Se for para a gente, é melhor saber logo quem está acompanhando os nossos passos e com que intenção. Ignorar não vai fazer a pessoa desistir."],
        ["n", "Tomás atende com a voz formal de repartição, escuta por alguns segundos e, sem dizer palavra, estende o fone na direção dos dois, com uma expressão que mistura alívio e preocupação. Do outro lado, uma voz jovem e educada demais espera."]
      ],
      escolhas: [
        { texto: "Atender e ouvir quem está do outro lado", para: "c3-convite-mansao", custo:0 },
        { texto: "Colocar no viva-voz para todos ouvirem", para: "c3-convite-mansao", custo:1 },
        { texto: "Perguntar a Tomás quem é antes de atender", para: "c3-convite-mansao", custo:0 }
      ]
    },
    "c3-convite-mansao": {
      cena: "cena-4",
      falas: [
        ["npc7", "Boa noite. Aqui é Caio Vasconcellos. Soube que vocês estão no arquivo, pesquisando história antiga, e minha avó Lúcia achou que seria mais confortável conversar sobre o passado da cidade na mansão, com café quente e sem goteira."],
        ["p2", "Que gentileza repentina, Caio. A gente mal chegou a Santa Bruma, já fomos notados pela cidade inteira e agora recebemos convite da família mais importante daqui. A que devemos tanta hospitalidade em noite de tempestade?"],
        ["npc7", "À curiosidade, talvez. Vocês perguntaram por Helena, e esse nome ainda mexe com a minha avó. Ela prefere contar a versão dela pessoalmente, antes que boatos de arquivo virem certeza na cabeça de quem não conhece a cidade."],
        ["n", "A voz de Caio é cordial, quase calorosa, mas cada palavra parece medida. Tomás, ao lado, faz um gesto discreto de cautela, como quem avisa que convite da mansão, em Santa Bruma, raramente é só um convite."]
      ],
      escolhas: [
        { texto: "Perguntar quando e onde seria essa conversa", para: "c3-pressao-convite", custo:1 },
        { texto: "Dizer que precisam pensar antes de aceitar", para: "c3-pressao-convite", custo:1 },
        { texto: "Perguntar o que Lúcia quer contar sobre Helena", para: "c3-pressao-convite", custo:1 }
      ]
    },
    "c3-pressao-convite": {
      cena: "cena-4",
      falas: [
        ["npc7", "Hoje à noite, se possível. A estrada pode fechar amanhã, a tempestade piorar, e minha avó não gosta de deixar assuntos pendentes. Posso mandar um carro buscá-los no arquivo, ou vocês preferem ir a pé e chegar encharcados para impressionar?"],
        ["p1", "Carro esperando, prazo curto, assunto pendente. Caio, isso soa menos como convite e mais como convocação com boas maneiras. Se a sua avó quer conversar, por que a pressa de ser ainda hoje, no meio do temporal?"],
        ["npc7", "Porque amanhã a cidade inteira vai estar falando de vocês, e minha avó prefere formar a própria opinião antes da fofoca. Venham, ouçam, façam as perguntas que quiserem. Quem não deve, não teme visita, não é o que dizem?"],
        ["n", "Ele desliga com uma despedida educada, deixando no ar a sensação de que a conversa já foi decidida por outras pessoas. Tomás recoloca o fone no gancho devagar, como quem desarma alguma coisa que pode explodir."]
      ],
      escolhas: [
        { texto: "Debater entre vocês se devem ir à mansão", para: "c3-debate-casal", custo:0 },
        { texto: "Perguntar a Tomás o que ele faria no lugar de vocês", para: "c3-debate-casal", custo:1 },
        { texto: "Recusar o carro e decidir ir por conta própria", para: "c3-debate-casal", custo:1 }
      ]
    },
    "c3-debate-casal": {
      cena: "cena-4",
      falas: [
        ["p2", "Ir à mansão hoje à noite é entrar na casa de quem, provavelmente, forjou a morte de Helena e tomou as terras. Por outro lado, é a chance de olhar Lúcia nos olhos e medir o que ela sabe, o que ela teme e o que ela esconde."],
        ["p1", "E recusar também manda um recado: o de que a gente achou alguma coisa e está com medo. Prefiro que eles achem que somos só viajantes curiosos, bem tratados, ouvindo a versão oficial com café e bolo, anotando cada contradição."],
        ["npc5", "Se forem, vão juntos, avisem a Cida onde estão e não aceitem ficar para dormir. Mansão de família antiga tem muitos quartos e poucas testemunhas. E não mostrem as anotações. Papel que eles não veem é papel que não podem tomar."],
        ["n", "A decisão se impõe quase sozinha: o convite é pressão, mas também é porta. E portas, em Santa Bruma, parecem se fechar rápido para quem hesita. Resta preparar a saída do arquivo sem deixar rastro do que descobriram."]
      ],
      escolhas: [
        { texto: "Aceitar o convite e ir à mansão ainda hoje", para: "c3-ultimas-perguntas", custo:1 },
        { texto: "Aceitar, mas antes avisar a Cida na pousada", para: "c3-ultimas-perguntas", custo:1 },
        { texto: "Aceitar impondo horário e condições próprias", para: "c3-ultimas-perguntas", custo:0 }
      ]
    },
    "c3-ultimas-perguntas": {
      cena: "cena-4",
      falas: [
        ["n", "Enquanto Tomás recolhe os jornais e fecha o livro de registros, os dois fazem as últimas perguntas, aquelas que só podem ser feitas a quem guardou os papéis da cidade por uma vida inteira e decidiu, enfim, não guardar mais o silêncio."],
        ["p1", "Tomás, se Helena estiver viva, onde uma pessoa se esconde por doze anos numa cidade pequena, onde todo mundo conhece todo mundo pelo nome, pela família e pelo cachorro? Como alguém some sem sair do lugar?"],
        ["npc5", "Escondendo-se onde ninguém procura: nos lugares que a cidade decidiu não ver. O moinho, a torre, as casas vazias das famílias que venderam e foram embora. Santa Bruma tem mais esconderijos do que moradores dispostos a admitir."],
        ["p2", "E quem ajudaria uma morta oficial a sobreviver escondida? Alguém com acesso a comida, remédio, notícias. Alguém que aparece nas fotos antigas, talvez, com a mão no ombro dela, antes de tudo rachar pelo meio."]
      ],
      escolhas: [
        { texto: "Perguntar quem ele acha que ajudou Helena", para: "c3-tomas-aviso-final", custo:1 },
        { texto: "Agradecer e prometer voltar com notícias", para: "c3-tomas-aviso-final", custo:0 },
        { texto: "Pedir cópias discretas dos documentos-chave", para: "c3-tomas-aviso-final", custo:1 }
      ]
    },
    "c3-tomas-aviso-final": {
      cena: "cena-4",
      falas: [
        ["npc5", "Não vou apontar nome nenhum sem prova, que foi assim que esta cidade se envenenou. Mas observem quem, na mansão, fala de Helena no presente sem perceber. Gente que convive com uma ausência de verdade aprende a conjugar o passado."],
        ["p1", "Observar verbos, contradições e quem muda de assunto. Anotado. E, Tomás, se alguma coisa acontecer com a gente, as anotações ficam com a Cida e uma cópia vai para fora da cidade. Você não fica sozinho com esse arquivo de novo."],
        ["n", "O arquivista assente, emocionado sem querer demonstrar, e entrega a eles um guarda-chuva grande, dos antigos, com cabo de madeira. É o gesto mais prático e mais carinhoso que a noite ofereceu até agora."],
        ["npc5", "Vão com Deus e com juízo, nessa ordem ou na inversa, como preferirem. E lembrem: na mansão, até o café pode ser uma pergunta. Bebam devagar, escutem rápido e não assinem nada, nem livro de visitas."]
      ],
      escolhas: [
        { texto: "Guardar as anotações e preparar a saída", para: "c3-guardando-notas", custo:0 },
        { texto: "Abraçar Tomás e agradecer pela coragem", para: "c3-guardando-notas", custo:1 },
        { texto: "Combinar um sinal caso precisem de ajuda", para: "c3-guardando-notas", custo:1 }
      ]
    },
    "c3-guardando-notas": {
      cena: "cena-4",
      falas: [
        ["n", "As anotações são divididas entre os dois, metade em cada bolso interno, junto com a cópia mental da foto antiga e da certidão refeita. O caderno principal fica escondido entre os jornais devolvidos, onde só Tomás saberia procurar."],
        ["p2", "Se revistarem a gente na mansão, o que eu duvido, não encontram o essencial. E se a noite correr bem, a gente sai de lá com a versão de Lúcia para comparar, palavra por palavra, com o papel antigo."],
        ["p1", "Versão oficial contra documento forjado, memória contra arquivo. É um bom começo para uma investigação que, ontem, era só um aviso estranho numa cidade alagada. Vamos, antes que mandem o carro e a pressa vire ordem."],
        ["n", "Tomás apaga as luminárias verdes uma a uma, e o salão volta à penumbra de estantes e caixas. Na porta, ele destranca as três fechaduras com a mesma paciência da chegada, mas agora o gesto parece de despedida, não de defesa."]
      ],
      escolhas: [
        { texto: "Sair do arquivo e enfrentar a chuva", para: "c3-saida-arquivo", custo:1 },
        { texto: "Olhar uma última vez para o salão de leitura", para: "c3-saida-arquivo", custo:1 }
      ]
    },
    "c3-saida-arquivo": {
      cena: "cena-3",
      falas: [
        ["n", "Lá fora, a praça está deserta e brilhante de chuva, com o coreto pingando e os postes desenhando halos na névoa. A porta do arquivo se fecha atrás deles, e o som das trancas, desta vez, soa como proteção para quem ficou lá dentro."],
        ["p1", "Ele sabia que a gente estava lá dentro, Caio. Sabia a hora, sabia o lugar, sabia até que era pesquisa de história antiga. Ou a Cida contou, ou alguém vigia esta praça com mais atenção do que vigia a própria casa."],
        ["p2", "Ou os dois. Nesta cidade, informação é moeda, e a família Vasconcellos sempre teve troco para todo mundo. A gente precisa decidir o que conta na mansão e, principalmente, o que finge não saber."],
        ["n", "Um carro escuro passa devagar pela rua lateral, com os faróis baixos, e some na direção da mansão sem parar. Não é o carro prometido, ou é, e a mensagem é apenas esta: eles sabem onde vocês estão, o tempo todo."]
      ],
      escolhas: [
        { texto: "Atravessar a praça em direção à rua da mansão", para: "c3-praca-depois", custo:0 },
        { texto: "Passar antes pela pousada e avisar a Cida", para: "c3-praca-depois", custo:2 },
        { texto: "Combinar a versão que vão contar na mansão", para: "c3-praca-depois", custo:1 }
      ]
    },
    "c3-praca-depois": {
      cena: "cena-3",
      falas: [
        ["n", "No meio da praça, sob o guarda-chuva de Tomás, os dois param por um instante para respirar o ar lavado pela chuva e organizar as ideias. A torre do relógio marca uma hora que já não combina com nenhuma repartição, nenhum arquivo, nenhuma visita de cortesia."],
        ["p2", "Recapitulando para não esquecer sob pressão: Helena liderava as famílias, desapareceu, foi dada como morta sem velório, a certidão foi refeita anos depois e a escritura original das terras sumiu no caminho do arquivo."],
        ["p1", "E Lúcia, que era quase irmã dela, quer nos receber hoje à noite para contar a versão dela. Se ela mentir, a gente compara com o papel. Se ela disser a verdade, a noite vai ser ainda mais interessante."],
        ["n", "A rua que sobe para a mansão é ladeada de árvores antigas, cujos galhos pingam mesmo quando a chuva dá trégua. Ao longe, entre a névoa, as janelas acesas da casa grande parecem olhos abertos, esperando a visita anunciada."]
      ],
      escolhas: [
        { texto: "Subir a rua em direção à mansão", para: "c3-rua-mansao", custo:0 },
        { texto: "Revisar uma última vez o que não vão revelar", para: "c3-rua-mansao", custo:1 }
      ]
    },
    "c3-rua-mansao": {
      cena: "cena-1",
      falas: [
        ["n", "A subida é íngreme e escorregadia, com a água descendo em filetes pelas sarjetas e o cheiro de terra molhada misturado ao de lenha queimando nas casas fechadas. Nenhuma janela se abre para ver os dois passarem, o que, em Santa Bruma, é outra forma de olhar."],
        ["p1", "Repara que as casas vão ficando maiores conforme a gente sobe, e os muros, mais altos. A geografia desta cidade conta a mesma história dos documentos: quem ficou com a terra ficou com a vista, com o silêncio e com a última palavra."],
        ["p2", "E quem perdeu, vendeu barato, foi embora ou virou nota no pé da página do jornal. Helena tentou impedir isso com papel e discurso. Talvez ela tenha pago com doze anos de esconderijo, esperando alguém de fora fazer as perguntas certas."],
        ["n", "No alto da rua, o portão de ferro da mansão surge entre pilares de pedra cobertos de hera molhada. Atrás dele, o jardim escuro, a casa iluminada e a silhueta de alguém esperando na varanda, imóvel, como parte da arquitetura."]
      ],
      escolhas: [
        { texto: "Aproximar-se do portão da mansão", para: "c3-portao-mansao", custo:0 },
        { texto: "Observar a casa e a silhueta na varanda", para: "c3-portao-mansao", custo:1 },
        { texto: "Apertar a mão um do outro antes de entrar", para: "c3-portao-mansao", custo:1 }
      ]
    },
    "c3-portao-mansao": {
      cena: "cena-6",
      falas: [
        ["n", "O portão se abre antes que toquem a campainha, movido por um mecanismo silencioso ou por mãos invisíveis no escuro do jardim. O caminho de pedras até a varanda está ladeado de luminárias baixas, que a chuva faz tremeluzir como velas."],
        ["p2", "Portão que abre sozinho, silhueta esperando, convite que era convocação. Se isto fosse um filme, eu já saberia que a gente não devia entrar. Como é a vida real, e a estrada está fechada, a gente entra de olhos bem abertos."],
        ["p1", "Olhos abertos, anotações escondidas, versão combinada. A gente ouve Lúcia, observa Caio, repara em quem fala de Helena no presente e sai daqui com mais do que trouxe. E, se der errado, a Cida sabe onde a gente está."],
        ["n", "Na varanda, a silhueta se revela um empregado idoso, de guarda-chuva e lanterna, que os cumprimenta pelo nome, sem que ninguém os tenha apresentado. A mansão, ao que parece, já sabia exatamente quem estava chegando."]
      ],
      escolhas: [
        { texto: "Cumprimentar o empregado e seguir para a varanda", para: "c3-antes-entrar", custo:0 },
        { texto: "Perguntar como ele sabe os nomes de vocês", para: "c3-antes-entrar", custo:1 },
        { texto: "Olhar para trás, para a cidade lá embaixo", para: "c3-antes-entrar", custo:1 }
      ]
    },
    "c3-antes-entrar": {
      cena: "cena-6",
      falas: [
        ["n", "Sob a varanda coberta, o som da chuva vira um tamborilar distante no telhado, e o calor da casa escapa pela porta entreaberta, trazendo cheiro de café, madeira encerada e flores que não combinam com a estação."],
        ["p1", "Última chance de desistir e voltar para a pousada, fingindo que somos só viajantes presos pela tempestade. Depois que essa porta fechar atrás da gente, a investigação vira confronto, mesmo que servido em xícara de porcelana."],
        ["p2", "A gente não veio até aqui, não leu certidão forjada nem foto riscada, para desistir na varanda. Helena esperou doze anos escondida. O mínimo que a gente pode fazer é entrar e ouvir a versão de quem ficou com tudo."],
        ["n", "De dentro da casa, ouvem-se passos se aproximando e a voz de Caio, cordial como ao telefone, anunciando a chegada dos convidados. A porta se abre de vez, derramando luz sobre a varanda molhada e sobre os dois viajantes."]
      ],
      escolhas: [
        { texto: "Entrar na mansão de cabeça erguida", para: "c3-fim", custo:1 },
        { texto: "Entrar observando cada detalhe do hall", para: "c3-fim", custo:1 }
      ]
    },
    "c3-fim": {
      cena: "cena-6",
      falas: [
        ["n", "O hall da mansão é amplo, de pé-direito alto, com retratos de família nas paredes e um relógio de pêndulo marcando o tempo com solenidade antiga. Entre os retratos, há um espaço vazio, com a marca mais clara na parede de onde um quadro foi retirado."],
        ["npc7", "Bem-vindos à nossa casa. Minha avó Lúcia já está esperando na sala de visitas, e pediu que eu dissesse que não há pressa, que a noite é longa e que certas histórias, enfim, merecem ser contadas direito."],
        ["p1", "Obrigado pelo convite, Caio. A gente veio ouvir. E, se a sua avó quer contar a história direito, somos a plateia perfeita: não conhecemos ninguém, não devemos nada a ninguém e prestamos muita atenção em detalhes."],
        ["p2", "Principalmente em detalhes de papel antigo, datas e assinaturas. Mas isso a gente conversa com café na mão, como manda a hospitalidade. Conduza a gente até a sua avó, por favor. A noite promete ser longa mesmo."]
      ],
      escolhas: [
        { texto: "Seguir Caio até a sala de visitas", para: "c4-inicio", custo:0 },
        { texto: "Observar o espaço vazio entre os retratos", para: "c4-inicio", custo:1 }
      ]
    }
  }
};
