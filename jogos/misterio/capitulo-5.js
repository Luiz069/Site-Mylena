window.MISTERIO_CAPITULOS = window.MISTERIO_CAPITULOS || {};
window.MISTERIO_CAPITULOS[5] = {
  numero: 5,
  titulo: "Separados",
  inicio: "c5-inicio",
  nos: {
    "c5-inicio": {
      cena: "cena-2",
      falas: [
        ["n", "A chuva bate nas janelas da pousada como se alguém, do lado de fora, pedisse para entrar com os punhos fechados. No quarto, sobre a colcha, estão espalhadas as poucas certezas que vocês juntaram até aqui, e nenhuma delas combina com as outras."],
        ["p1", "Se a gente ficar esperando a tempestade passar, a meia-noite chega antes da gente. E quem está mexendo nos papéis de Santa Bruma sabe disso melhor do que nós."],
        ["p2", "Eu sei. Só estou tentando entender por onde começar sem entregar o nosso próximo passo de bandeja. Toda vez que chegamos perto de uma resposta, alguém já esteve lá antes."],
        ["p1", "Então decidimos agora, no escuro mesmo. Moinho, torre da igreja, delegacia. Três lugares, dois de nós, e nenhuma chance de estar em todos ao mesmo tempo."]
      ],
      escolhas: [
        { texto: "Estudar o que já têm sobre a mesa", para: "c5-mesa-mapa", custo:0 },
        { texto: "Olhar a rua pela janela antes de decidir", para: "c5-janela-chuva", custo:0 },
        { texto: "Descer e falar com Cida na recepção", para: "c5-cida-aviso", custo:1 }
      ]
    },
    "c5-mesa-mapa": {
      cena: "cena-2",
      falas: [
        ["n", "Vocês acendem a lanterna do celular e inclinam a luz sobre a mesa. Um mapa turístico amarelado de Santa Bruma, dobrado e redobrado, mostra a praça no centro e as ruas saindo dela como raios de uma roda antiga."],
        ["p2", "Olha as distâncias. Da pousada até o moinho, cortando pelo beco do mercado, são dez minutos em tempo bom. Com essa chuva, o dobro. E a torre fica do outro lado da praça."],
        ["p1", "A delegacia também. Se um de nós for para o moinho e o outro ficar deste lado da cidade, a gente cobre os dois pontos antes que a chuva apague qualquer rastro."],
        ["p2", "Quem circulou isso não estava planejando um passeio. Estava marcando um lugar para voltar. Ou um lugar para onde alguém seria levado quando ninguém estivesse olhando."]
      ],
      escolhas: [
        { texto: "Traçar as rotas dos dois no mapa", para: "c5-plano", custo:1, flag: "rotas-tracadas" },
        { texto: "Perguntar a Cida quem usou este mapa", para: "c5-cida-aviso", custo:0 },
        { texto: "Conferir a rua pela janela", para: "c5-janela-chuva", custo:1 }
      ]
    },
    "c5-janela-chuva": {
      cena: "cena-2",
      falas: [
        ["n", "Da janela, a rua principal de Santa Bruma virou um espelho quebrado. As poças devolvem o brilho dos postes em pedaços, e a água corre rente ao meio-fio carregando folhas, papel e um copo plástico que gira sem sair do lugar."],
        ["p1", "Não tem ninguém lá fora. Ou é exatamente isso que querem que a gente pense. Em noite assim, quem conhece as vielas atravessa a cidade sem ser visto por ninguém."],
        ["p2", "Espera. Ali, perto da esquina da farmácia. Aquela sombra se mexeu ou foi só o reflexo do letreiro piscando? Não consigo distinguir nada com essa cortina de água."],
        ["p1", "Se tem alguém vigiando a pousada, sair lado a lado pela porta da frente é o pior plano possível. A gente precisa se dividir também para despistar quem estiver esperando."]
      ],
      escolhas: [
        { texto: "Voltar à mesa e montar o plano", para: "c5-plano", custo:1 },
        { texto: "Descer e sondar Cida na recepção", para: "c5-cida-aviso", custo:1 },
        { texto: "Esperar a luz voltar antes de sair", para: "c5-luz-pisca", custo:1 }
      ]
    },
    "c5-luz-pisca": {
      cena: "cena-2",
      falas: [
        ["n", "A energia volta com um estalo, some de novo e retorna mais fraca, como se a cidade respirasse por um canudo. No corredor, uma porta se fecha com cuidado demais para ser só o vento empurrando."],
        ["p2", "Você ouviu isso? Não foi o vento. Vento não gira maçaneta devagar para não fazer barulho. Tem mais gente acordada nesta pousada do que deveria."],
        ["p1", "Ou tem gente saindo sem querer ser vista. Seja quem for, está com a mesma pressa que a gente. A diferença é que essa pessoa provavelmente sabe exatamente para onde ir."]
      ],
      escolhas: [
        { texto: "Montar o plano de separação agora", para: "c5-plano", custo:0 },
        { texto: "Descer correndo e falar com Cida", para: "c5-cida-aviso", custo:1 }
      ]
    },
    "c5-cida-aviso": {
      cena: "cena-2",
      falas: [
        ["n", "Cida está atrás do balcão com um xale sobre os ombros e uma xícara que já esfriou faz tempo. Ela olha para as capas de chuva de vocês e entende tudo antes de qualquer palavra ser dita."],
        ["npc2", "Vocês vão sair mesmo com esse tempo, não vão? Eu conheço esse olhar. É o mesmo olhar de quem já decidiu e só desceu para não sair sem se despedir de alguém."],
        ["p1", "A gente precisa verificar uns lugares antes da meia-noite, Cida. Se alguém perguntar, nós fomos dormir cedo e não descemos nem para jantar. Pode fazer isso por nós?"],
        ["npc2", "Posso. Mas escutem uma coisa: nesta cidade, quando a chuva aperta assim, o rio sobe e as pontes viram armadilha. E tem gente que aproveita noite de tempestade para resolver o que não resolve de dia."],
        ["p2", "A gente volta antes do sino da meia-noite. E se não voltar, você sabe para quem ligar. Obrigado por não tentar convencer a gente a ficar, Cida. De verdade."]
      ],
      escolhas: [
        { texto: "Pedir a chave da porta dos fundos", para: "c5-plano", custo:1, flag: "cida-avisada" },
        { texto: "Perguntar quem mais saiu da pousada", para: "c5-cida-quem-saiu", custo:1 },
        { texto: "Agradecer e subir para se preparar", para: "c5-plano", custo:0 }
      ]
    },
    "c5-cida-quem-saiu": {
      cena: "cena-2",
      falas: [
        ["npc2", "Quem saiu? Ninguém que eu tenha visto passar por aqui. Mas a porta dos fundos eu não vigio, e vocês sabem bem disso. A fechadura dela anda emperrando desde o mês passado."],
        ["p1", "Emperrando ou sendo aberta por quem não devia? Cida, se alguém entrou ou saiu por ali hoje, qualquer detalhe ajuda. Um cheiro, um barulho, uma hora aproximada."],
        ["npc2", "Perto das nove eu ouvi o trinco. Achei que fosse o vento, porque com essa chuva a casa inteira reclama. Agora, pensando bem, o vento não fecha a porta devagar depois."],
        ["npc2", "Seja lá o que vocês estejam procurando, não procurem cada um por um lado por muito tempo. Santa Bruma já separou gente demais nesta história, e nem sempre devolveu todo mundo."]
      ],
      escolhas: [
        { texto: "Guardar o aviso e montar o plano", para: "c5-plano", custo:0, flag: "cida-avisada" },
        { texto: "Conferir a porta dos fundos primeiro", para: "c5-porta-fundos", custo:1 }
      ]
    },
    "c5-porta-fundos": {
      cena: "cena-1",
      falas: [
        ["n", "A porta dos fundos dá para um quintal estreito, onde a água pinga da calha em fio contínuo. No cimento molhado, marcas recentes de sola desenham um caminho que vai da porta até o portão lateral e some na lama."],
        ["p2", "Pegadas frescas, e de bota com desenho fundo. Quem saiu por aqui não estava com medo de deixar rastro, ou estava com pressa demais para se importar com isso."],
        ["p1", "O portão está só encostado. E olha o trinco: riscado por fora, como se alguém tivesse tentado abrir com alguma ferramenta fina antes de conseguir entrar ou sair."],
        ["p2", "Então está decidido. A gente sai por aqui, se separa na esquina e cada um segue para o seu ponto. Quem terminar primeiro volta para a praça e espera perto do coreto."]
      ],
      escolhas: [
        { texto: "Subir, pegar as capas e decidir as rotas", para: "c5-plano", custo:1 },
        { texto: "Seguir as pegadas até a esquina", para: "c5-pegadas-esquina", custo:1 }
      ]
    },
    "c5-pegadas-esquina": {
      cena: "cena-1",
      falas: [
        ["n", "As pegadas atravessam o quintal, contornam uma caixa d'água e chegam à calçada, onde a enxurrada já apagou metade do desenho. O que resta aponta para a rua que desce em direção ao rio e ao moinho."],
        ["p1", "Para o lado do moinho. Claro. Todo caminho nesta cidade, mais cedo ou mais tarde, acaba descendo para aquele rio. Quem saiu daqui sabia exatamente para onde estava indo."],
        ["p2", "Ou queria que a gente pensasse isso. Pegada em lama também pode ser recado, {p1}. A gente já viu gente plantar rastro falso antes, e com menos chuva do que esta."]
      ],
      escolhas: [
        { texto: "Voltar e decidir a separação", para: "c5-plano", custo:0 },
        { texto: "Anotar o desenho da sola da bota", para: "c5-plano", custo:1, flag: "sola-anotada" }
      ]
    },
    "c5-plano": {
      cena: "cena-2",
      falas: [
        ["n", "De volta ao quarto, vocês estendem o mapa sobre a cama e marcam três pontos com o dedo molhado: o moinho à beira do rio, a torre da igreja sobre a praça e a delegacia, duas ruas acima."],
        ["p1", "O moinho é onde tudo aponta e onde ninguém quer que a gente chegue. A torre enxerga a cidade inteira, e o sino marca a hora que todo mundo está esperando. A delegacia guarda o que foi registrado, e o que foi apagado."],
        ["p2", "Juntos, a gente só cobre um lugar por vez, e quem está do outro lado ganha a noite inteira para limpar o resto. Separados, cobrimos dois. É o único jeito, e eu detesto esse jeito."],
        ["p1", "Regras, então: celular no silencioso, lanterna só quando precisar, e se der tudo errado, o ponto de encontro é o coreto da praça. Sem heroísmo. A gente volta um para o outro."]
      ],
      escolhas: [
        { texto: "Combinar os sinais de lanterna", para: "c5-sinais", custo:1, flag: "sinais-combinados" },
        { texto: "Ir direto para a despedida na esquina", para: "c5-despedida", custo:1 },
        { texto: "Repassar o plano mais uma vez", para: "c5-despedida", custo:0 }
      ]
    },
    "c5-sinais": {
      cena: "cena-2",
      falas: [
        ["p2", "Dois flashes curtos: estou bem, segue o plano. Três flashes: perigo, volta para a praça. E se a lanterna ficar acesa sem piscar, é porque eu não posso falar nem me mexer."],
        ["p1", "E se não der para ver a lanterna com essa chuva? A torre enxerga longe, mas do moinho até a praça tem o rio, as árvores e metade dos telhados da cidade no caminho."],
        ["p2", "Então vale o sino. Se o sino tocar fora de hora, alguma coisa aconteceu na torre. E se a sirene da delegacia soar, a gente se encontra no coreto sem discutir."]
      ],
      escolhas: [
        { texto: "Descer e se despedir na esquina", para: "c5-despedida", custo:1 },
        { texto: "Guardar o mapa na capa de chuva", para: "c5-despedida", custo:1 }
      ]
    },
    "c5-despedida": {
      cena: "cena-1",
      falas: [
        ["n", "Na esquina da pousada, debaixo de uma marquise que pinga sem parar, vocês param frente a frente. A rua desce para o rio de um lado e sobe para a praça do outro, e a chuva desenha uma cortina entre os dois caminhos."],
        ["p2", "Engraçado. A gente atravessou o país, entrou em arquivo trancado e ouviu mentira de gente importante, mas é aqui, numa esquina molhada, que eu fico sem saber o que dizer."],
        ["p1", "Então não diz nada. Só volta. Volta com o que encontrar, volta sem nada, volta brigando comigo por ter inventado esse plano. Mas volta, porque eu vou estar no coreto esperando."],
        ["p2", "Uma hora. Daqui a uma hora, no coreto, com ou sem resposta. E {p1}... se o sino tocar antes da meia-noite, não espera por mim. Corre para a praça e fica lá."]
      ],
      escolhas: [
        { texto: "Cada um segue para o seu destino", para: "c5-separacao", custo:1 },
        { texto: "Trocar um último olhar e partir", para: "c5-separacao", custo:0 }
      ]
    },
    "c5-separacao": {
      cena: "cena-1",
      falas: [
        ["n", "A cidade se parte em duas metades molhadas. De um lado, o caminho que desce para o rio e para o moinho, onde a água já bate nas pedras com força de sobra. Do outro, as ruas que sobem para a praça, a torre da igreja e a delegacia."],
        ["p1", "É agora. Um de nós desce para o moinho, o outro cobre o alto da cidade. O que cada um encontrar lá, o outro só vai saber quando a gente se reencontrar no coreto."],
        ["p2", "Sem mensagem, sem ligação, com o sinal do jeito que está. Só a lanterna, o sino e a promessa de voltar em uma hora. Escolhe o seu caminho, que eu escolho o meu."]
      ],
      separacao: {
        custo:0,
        opcoes1: [
          { texto: "{p1} desce para o moinho à beira do rio", pista: "mapa", flag: "p1-foi-moinho" },
          { texto: "{p1} sobe para a torre da igreja", pista: "diario", flag: "p1-foi-torre" }
        ],
        opcoes2: [
          { texto: "{p2} vai à delegacia falar com a delegada", pista: "gravacao", flag: "p2-foi-delegacia" },
          { texto: "{p2} desce para o moinho pelo outro caminho", pista: "mapa", flag: "p2-foi-moinho" }
        ],
        resultados: { "0-0": "c5-sep-moinho-delegacia", "0-1": "c5-sep-moinho-moinho", "1-0": "c5-sep-torre-delegacia", "1-1": "c5-sep-torre-moinho" }
      }
    },
    "c5-sep-moinho-delegacia": {
      cena: "cena-5",
      falas: [
        ["n", "{p1} desce para o rio por vielas que viraram córregos, enquanto {p2} sobe para a delegacia contando as esquinas. A cidade, separada assim, parece duas cidades diferentes costuradas pela mesma chuva."],
        ["p1", "O moinho está escuro, mas a porta lateral balança com o vento, aberta só um palmo. Dentro, cheiro de farinha velha e madeira molhada. E no chão, preso embaixo de uma pedra, um papel enrolado dentro de um saco plástico."],
        ["n", "É um mapa desenhado à mão, com o rio, a ponte velha e uma trilha que não aparece em nenhum mapa turístico, marcada com cruzes pequenas até um ponto atrás do moinho. Quem desenhou conhecia cada pedra do caminho."],
        ["p2", "Na delegacia, a delegada Ramos me recebeu de pé, sem oferecer cadeira. Mas quando mencionei a meia-noite, ela fechou a porta da sala e ligou o gravador da mesa. Disse que, se era para falar, que ficasse registrado."],
        ["n", "Dois lugares, duas metades de uma mesma verdade: uma trilha escondida no papel e uma conversa gravada no alto da cidade. Agora, cada um precisa voltar ao coreto sem ser visto por quem vigia as ruas."]
      ],
      escolhas: [
        { texto: "Guardar o mapa e sair do moinho", para: "c5-solo-moinho-eco", custo:1 },
        { texto: "Sair da delegacia pela rua lateral", para: "c5-solo-delegacia-corredor", custo:1 },
        { texto: "Fazer o sinal de lanterna combinado", para: "c5-sinal-lanterna", custo:1 }
      ]
    },
    "c5-sep-moinho-moinho": {
      cena: "cena-5",
      falas: [
        ["n", "Sem combinar, os dois descem para o moinho por caminhos diferentes: {p1} pelo beco do mercado, {p2} pela margem do rio. Quando uma lanterna pisca entre as árvores, o coração dos dois para ao mesmo tempo."],
        ["p1", "Dois flashes. Sou eu, sou eu. Não acredito que a gente escolheu o mesmo lugar. A torre e a delegacia vão ficar sem ninguém, e a culpa é metade sua, metade minha."],
        ["p2", "Então a gente aproveita e revira este moinho inteiro, já que estamos os dois aqui. Você pega o térreo e a roda d'água, eu subo para o depósito. E ninguém sai daqui de mãos vazias."],
        ["n", "Embaixo de uma pedra, {p1} encontra um mapa desenhado à mão, enrolado em saco plástico, com uma trilha marcada em cruzes atrás do moinho. No depósito, {p2} acha marcas recentes de caixas arrastadas e um cadeado novo, brilhando no escuro."],
        ["p1", "Alguém usa este lugar até hoje, e não é para moer grão nenhum. A gente achou a trilha, mas perdeu a torre e a delegacia. Agora é voltar para a praça e torcer para o sino continuar quieto."]
      ],
      escolhas: [
        { texto: "Examinar o cadeado novo do depósito", para: "c5-solo-moinho-eco", custo:0 },
        { texto: "Voltar para a praça pela margem do rio", para: "c5-sinal-lanterna", custo:1 },
        { texto: "Fotografar as marcas no chão", para: "c5-solo-moinho-eco", custo:1, pista: "foto" }
      ]
    },
    "c5-sep-torre-delegacia": {
      cena: "cena-7",
      falas: [
        ["n", "{p1} sobe os degraus da torre com a capa pingando em cada pedra, enquanto {p2} entra na delegacia pela porta lateral, fugindo da chuva e dos olhares da rua principal."],
        ["p1", "Aqui em cima, atrás do sino, tem uma caixa de madeira que não pertence à igreja. Dentro, um diário de capa dura, protegido por um pano encerado. As últimas páginas foram escritas com pressa, e a letra eu reconheço."],
        ["n", "O diário registra datas, nomes e um medo crescente de quem escrevia: medo de ser descoberto, de perder a casa, de não chegar a tempo de contar a verdade para alguém de fora da cidade."],
        ["p2", "Na delegacia, a delegada Ramos ouviu tudo sem interromper. No fim, ligou o gravador e repetiu, palavra por palavra, o que tinha acabado de me dizer. Como se quisesse que aquilo existisse em algum lugar além da memória dela."],
        ["n", "Um diário escondido na torre e uma gravação feita na delegacia. O moinho ficou para depois, e o rio continua subindo. É hora de descer, atravessar a praça e se reencontrar no coreto."]
      ],
      escolhas: [
        { texto: "Descer a torre com o diário protegido", para: "c5-solo-torre-sino", custo:1 },
        { texto: "Sair da delegacia sem chamar atenção", para: "c5-solo-delegacia-corredor", custo:1 },
        { texto: "Fazer o sinal de lanterna da torre", para: "c5-sinal-lanterna", custo:0 }
      ]
    },
    "c5-sep-torre-moinho": {
      cena: "cena-7",
      falas: [
        ["n", "Enquanto {p1} sobe para a torre da igreja, contando os degraus no escuro, {p2} desce para o rio e para o moinho, com a água já cobrindo as pedras do caminho mais baixo."],
        ["p1", "Atrás do sino, uma caixa de madeira escondida debaixo de cordas velhas. Dentro, um diário de capa dura enrolado em pano encerado. Quem escondeu isto aqui queria que fosse encontrado, mas não por qualquer pessoa."],
        ["p2", "No moinho, embaixo de uma pedra junto à porta lateral, um mapa desenhado à mão dentro de um saco plástico. Uma trilha marcada com cruzes, saindo dos fundos do moinho e sumindo na mata da margem."],
        ["n", "Da torre, {p1} vê a cidade inteira piscando sob a chuva e, lá embaixo, perto do rio, dois flashes curtos de lanterna: estou bem, segue o plano. O sinal combinado funciona, e o alívio dura exatamente três segundos."],
        ["p1", "Dois flashes de volta, {p2}. Agora desce daí e vem para o coreto. Eu tenho um diário para te mostrar, e pelo visto você tem um caminho inteiro desenhado na mão."]
      ],
      escolhas: [
        { texto: "Descer a torre antes que o sino toque", para: "c5-solo-torre-sino", custo:1 },
        { texto: "Sair do moinho pela trilha do mapa", para: "c5-solo-moinho-eco", custo:0 },
        { texto: "Responder ao sinal e ir ao coreto", para: "c5-sinal-lanterna", custo:1 }
      ]
    },
    "c5-solo-moinho-eco": {
      cena: "cena-5",
      falas: [
        ["n", "Dentro do moinho, cada gota que cai do telhado ecoa como um passo. A roda d'água gira devagar, empurrada pelo rio cheio, e range num ritmo que parece contar alguma coisa que ninguém quer ouvir até o fim."],
        ["p1", "Tem pegada fresca aqui dentro, e não é a nossa. Sola com desenho fundo, igual à do quintal da pousada. Quem saiu por aquela porta veio direto para cá, e saiu faz pouco tempo."],
        ["p2", "E deixou a porta lateral só encostada, como quem pretende voltar ainda esta noite. A gente não pode ficar aqui esperando essa pessoa decidir a hora de aparecer."]
      ],
      escolhas: [
        { texto: "Sair pelo caminho alto até a praça", para: "c5-sinal-lanterna", custo:0 },
        { texto: "Investigar o barulho no depósito", para: "c5-moinho-deposito", custo:2 },
        { texto: "Apagar a lanterna e escutar a chuva", para: "c5-perseguicao-inicio", custo:1 }
      ]
    },
    "c5-moinho-deposito": {
      cena: "cena-5",
      falas: [
        ["n", "O depósito cheira a poeira molhada e óleo de máquina. Sacos vazios empilhados num canto, caixas de madeira no outro, e no chão um retângulo limpo onde alguma coisa pesada ficou até bem pouco tempo atrás."],
        ["p2", "Tiraram daqui hoje, com essa chuva toda. Seja o que for que guardavam neste moinho, alguém decidiu mudar de lugar antes da meia-noite. E fez isso sem esperar a tempestade passar."],
        ["p1", "Olha a parede, atrás das caixas. Marcas de giz, contagem de dias, e no fim um círculo em volta de uma data: a de hoje. Quem contava os dias aqui dentro sabia exatamente quando tudo ia acontecer."],
        ["p2", "Não é o vento e não é a roda d'água. Tem alguém lá fora, e está vindo para cá. A gente sai pela janela dos fundos ou espera para ver quem é? Decide rápido."]
      ],
      escolhas: [
        { texto: "Sair pela janela dos fundos", para: "c5-perseguicao-inicio", custo:1 },
        { texto: "Esperar escondido atrás das caixas", para: "c5-perseguicao-esconder", custo:2 },
        { texto: "Fugir para a praça pelo caminho alto", para: "c5-sinal-lanterna", custo:1 }
      ]
    },
    "c5-solo-torre-sino": {
      cena: "cena-7",
      falas: [
        ["n", "A escada da torre desce em espiral, estreita e escorregadia, com o sino enorme pendurado acima como um coração de bronze esperando a hora de bater. A chuva entra pelas aberturas e molha cada degrau."],
        ["p1", "Daqui de cima dá para ver a cidade inteira: a praça vazia, a delegacia acesa, a mansão escura na colina e o rio brilhando lá embaixo. E também dá para ver quem se mexe nas ruas, mesmo com essa chuva."],
        ["n", "É então que {p1} percebe: uma figura de capa escura atravessa a praça sem pressa, para no coreto, olha para a torre por alguns segundos e segue em direção à rua da pousada."]
      ],
      escolhas: [
        { texto: "Descer correndo e ir para a praça", para: "c5-sinal-lanterna", custo:1 },
        { texto: "Observar a figura até ela sumir", para: "c5-figura-praca", custo:0 },
        { texto: "Fazer três flashes de perigo", para: "c5-perseguicao-inicio", custo:0, flag: "sinal-perigo" }
      ]
    },
    "c5-figura-praca": {
      cena: "cena-3",
      falas: [
        ["n", "A figura de capa escura contorna o coreto duas vezes, como quem confere se não há ninguém escondido entre os bancos. Depois para debaixo da marquise da padaria fechada e fica imóvel, olhando a rua da pousada."],
        ["p1", "Não é um morador voltando para casa. Morador com essa chuva anda curvado e depressa. Essa pessoa está de plantão, esperando alguém sair ou chegar. Esperando a gente, provavelmente."],
        ["n", "Um carro passa devagar pela rua principal, faróis varrendo a praça, e a figura recua para a sombra da marquise até o carro sumir. Quem vigia também não quer ser visto por ninguém."]
      ],
      escolhas: [
        { texto: "Fazer três flashes: perigo no coreto", para: "c5-perseguicao-inicio", custo:1, flag: "sinal-perigo" },
        { texto: "Descer por trás da igreja e contornar", para: "c5-sinal-lanterna", custo:1 }
      ]
    },
    "c5-solo-delegacia-corredor": {
      cena: "cena-1",
      falas: [
        ["n", "O corredor da delegacia cheira a café velho e papel guardado. Atrás da porta da sala da delegada, vozes abafadas discutem alguma coisa que para de repente quando os passos de {p2} rangem no assoalho."],
        ["p2", "Eu já estava de saída, delegada. Só queria deixar registrado que a gente não vai desistir de perguntar. Nem com chuva, nem com a cidade inteira fingindo que não ouve."],
        ["npc4", "Registrado está. E escute bem: se alguma coisa acontecer esta noite, eu quero saber antes de todo mundo. Não depois, não pela boca dos outros. Antes. Entendeu?"]
      ],
      escolhas: [
        { texto: "Sair pela rua lateral até a praça", para: "c5-sinal-lanterna", custo:1 },
        { texto: "Esperar na esquina e observar a delegacia", para: "c5-delegacia-esquina", custo:1 },
        { texto: "Acelerar o passo pela rua principal", para: "c5-perseguicao-inicio", custo:1 }
      ]
    },
    "c5-delegacia-esquina": {
      cena: "cena-1",
      falas: [
        ["n", "Da esquina, debaixo de uma calha que despeja água sem parar, {p2} observa a delegacia. As luzes da sala da delegada continuam acesas, e uma silhueta passa pela janela de um lado para o outro, sem parar."],
        ["p2", "Ela está andando de um lado para o outro igual a quem espera uma ligação que não quer receber. Ou igual a quem já sabe o que vai acontecer à meia-noite e não sabe de que lado ficar."],
        ["n", "Um telefone toca lá dentro, a silhueta para, atende, e a conversa dura menos de um minuto. Quando a luz da sala apaga, a rua inteira parece segurar a respiração junto com {p2}."]
      ],
      escolhas: [
        { texto: "Seguir a delegada de longe", para: "c5-perseguicao-inicio", custo:1 },
        { texto: "Correr para o coreto avisar {p1}", para: "c5-sinal-lanterna", custo:1 }
      ]
    },
    "c5-sinal-lanterna": {
      cena: "cena-3",
      falas: [
        ["n", "A praça de Santa Bruma, debaixo da tempestade, é um lago raso com um coreto no meio. As árvores balançam, os bancos brilham de água, e nenhum dos dois aparece na hora combinada, o que já é um sinal por si só."],
        ["p1", "Dois flashes, vai. Dois flashes e eu sei que você está bem. A gente combinou isso há menos de uma hora e eu já estou aqui negociando com a chuva como se ela ouvisse."],
        ["n", "Então, do outro lado da praça, entre as árvores, uma luz pisca: uma, duas vezes. Curta, contida, exatamente como combinado. O alívio chega junto com uma vontade enorme de atravessar a praça correndo."],
        ["n", "É nesse momento, com os dois a poucos metros um do outro, que passos rápidos ecoam na rua lateral e uma segunda lanterna, bem mais forte, varre a praça de ponta a ponta."]
      ],
      escolhas: [
        { texto: "Correr para trás do coreto", para: "c5-perseguicao-inicio", custo:1 },
        { texto: "Apagar as lanternas e ficar imóvel", para: "c5-perseguicao-esconder", custo:1 },
        { texto: "Atravessar a praça de uma vez", para: "c5-perseguicao-praca", custo:0 }
      ]
    },
    "c5-perseguicao-inicio": {
      cena: "cena-1",
      falas: [
        ["n", "A lanterna forte varre a praça, para no coreto e depois gira na direção de vocês. Não há grito, não há ordem para parar. Só o feixe de luz se firmando e passos começando a correr na água."],
        ["p1", "Corre! Pelo beco do mercado, que lá a luz não entra e o chão a gente conhece. Não olha para trás, não para para ver quem é. Só corre e me escuta."],
        ["p2", "Estou logo atrás de você. Se a gente se separar no beco, o ponto é a ponte velha, do lado do moinho. E seja lá quem for, está correndo como quem conhece cada pedra desta rua."],
        ["p1", "Esquerda agora, pela passagem entre a farmácia e o muro. Se a gente chegar ao rio, a margem tem mato alto para esconder dois. Se não chegar, a gente improvisa. Como sempre."]
      ],
      escolhas: [
        { texto: "Entrar no beco do mercado", para: "c5-perseguicao-beco", custo:2 },
        { texto: "Cortar pela praça alagada", para: "c5-perseguicao-praca", custo:1 },
        { texto: "Se esconder e deixar a lanterna passar", para: "c5-perseguicao-esconder", custo:1 }
      ]
    },
    "c5-perseguicao-beco": {
      cena: "cena-1",
      falas: [
        ["n", "O beco do mercado é um corredor de caixas empilhadas, lonas pingando e cheiro de fruta molhada. Vocês passam raspando pelas barracas fechadas, e cada caixa derrubada atrás de vocês conta ao perseguidor exatamente por onde foram."],
        ["p2", "Ele está ganhando terreno. Ou ela. Não consigo ver nada além daquela lanterna, e a luz na chuva vira uma parede branca que não deixa distinguir nem o tamanho de quem vem atrás."],
        ["p1", "Na próxima esquina tem a escada que desce para a margem. Se a gente descer, o barulho do rio cobre os nossos passos. Se ele descer atrás, pelo menos saímos das ruas onde todo mundo pode ver."]
      ],
      escolhas: [
        { texto: "Descer a escada para a margem do rio", para: "c5-perseguicao-rio", custo:2 },
        { texto: "Derrubar caixas para bloquear o beco", para: "c5-perseguicao-caixas", custo:0, flag: "beco-bloqueado" },
        { texto: "Virar para a rua da farmácia", para: "c5-perseguicao-praca", custo:2 }
      ]
    },
    "c5-perseguicao-praca": {
      cena: "cena-3",
      falas: [
        ["n", "Atravessar a praça alagada é correr dentro de um espelho. Cada passo levanta uma coroa de água, os postes desenham círculos de luz no chão, e não há um único metro de sombra para se esconder."],
        ["p1", "A gente é o alvo mais fácil da cidade agora. Dois vultos correndo no meio da praça, com a lanterna dele pintando as nossas costas. Preciso de uma ideia melhor do que continuar correndo em linha reta."],
        ["p2", "O coreto! A estrutura tem a parte de baixo oca, onde guardam as cadeiras das festas. Se a gente entrar por trás, a lanterna passa direto e ele perde o nosso rastro na água."]
      ],
      escolhas: [
        { texto: "Se esconder embaixo do coreto", para: "c5-perseguicao-esconder", custo:1 },
        { texto: "Continuar até a rua do rio", para: "c5-perseguicao-rio", custo:0 },
        { texto: "Gritar por ajuda na praça vazia", para: "c5-perseguicao-grito", custo:1 }
      ]
    },
    "c5-perseguicao-esconder": {
      cena: "cena-3",
      falas: [
        ["n", "Embaixo do coreto, entre cadeiras empilhadas e cheiro de madeira úmida, vocês prendem a respiração. A água escorre pelas frestas do assoalho e pinga nas capas, marcando um tempo que parece não andar."],
        ["p2", "Não fala nada. Nem sussurra. Com esse silêncio de praça vazia, qualquer som entrega a gente. Só escuta os passos e me aperta a mão quando ele estiver longe o bastante."],
        ["n", "Os passos contornam o coreto devagar, param bem acima das cabeças de vocês e ficam ali, imóveis, por um tempo impossível de medir. Uma gota cai, outra cai, e a lanterna varre a praça mais uma vez."]
      ],
      escolhas: [
        { texto: "Sair e descer para a margem do rio", para: "c5-perseguicao-rio", custo:1 },
        { texto: "Esperar mais um pouco, por segurança", para: "c5-espera-corete", custo:1 },
        { texto: "Seguir os passos de longe", para: "c5-perseguicao-sombra", custo:1 }
      ]
    },
    "c5-espera-corete": {
      cena: "cena-3",
      falas: [
        ["n", "Vocês esperam até as pernas formigarem e a chuva diminuir de tambor para sussurro. A praça continua vazia, mas a sensação de vigilância não vai embora junto com os passos do perseguidor."],
        ["p2", "A gente perdeu tempo precioso aqui embaixo, mas pelo menos continua com as pistas e sem ninguém no nosso encalço. Ou é o que eu quero acreditar para conseguir sair daqui."],
        ["p1", "O sino vai tocar daqui a pouco e a gente ainda precisa decidir o que fazer com o que encontrou. Moinho de novo, desta vez com calma, ou direto para onde a trilha aponta?"]
      ],
      escolhas: [
        { texto: "Descer para o rio e para o moinho", para: "c5-perseguicao-rio", custo:1 },
        { texto: "Examinar o guarda-chuva abandonado", para: "c5-guarda-chuva", custo:1 }
      ]
    },
    "c5-guarda-chuva": {
      cena: "cena-3",
      falas: [
        ["n", "O guarda-chuva é simples, de cabo de madeira escura, e por dentro está completamente seco. Quem o deixou no banco não o usou para se proteger da chuva. Trouxe para deixar, como quem marca um lugar."],
        ["p1", "Tem uma etiqueta costurada por dentro, daquelas de lavanderia antiga. Só iniciais, borradas pela umidade. Não dá para ler, mas dá para guardar. Alguém nesta cidade vai reconhecer isto."],
        ["p2", "Ou a gente está colecionando objetos de estranhos enquanto o relógio anda. Guarda, então, e vamos embora. A margem do rio e o moinho são o nosso próximo passo, com ou sem guarda-chuva."]
      ],
      escolhas: [
        { texto: "Descer para a margem do rio", para: "c5-perseguicao-rio", custo:1, flag: "guarda-chuva-guardado" },
        { texto: "Ir direto ao moinho pelo caminho alto", para: "c5-delegada-chega", custo:1 }
      ]
    },
    "c5-perseguicao-rio": {
      cena: "cena-1",
      falas: [
        ["n", "A margem do rio está transformada: a água sobe pelas pedras, arrasta galhos e bate nas estacas da ponte velha com um barulho que cobre qualquer passo. É o lugar perfeito para sumir, e o pior para escorregar."],
        ["p2", "Cuidado com as pedras lisas. Se um de nós cair nesse rio com essa correnteza, a investigação acaba aqui e o sino toca para ninguém. Mão na parede, pé firme, sem pressa de herói."],
        ["p1", "A lanterna dele ficou lá em cima, na rua. Ou ele desistiu, ou conhece um atalho para o moinho e está esperando a gente lá. Nesta cidade, eu já aprendi a apostar na segunda opção."],
        ["p2", "Olha ali, perto da ponte. Uma luz acesa, parada, bem onde o caminho sobe para o moinho. Não está se mexendo. Quem quer que seja, está esperando a gente chegar."]
      ],
      escolhas: [
        { texto: "Subir para o moinho mesmo assim", para: "c5-delegada-chega", custo:1 },
        { texto: "Contornar pela mata da margem", para: "c5-perseguicao-sombra", custo:1 },
        { texto: "Fazer o sinal de lanterna para a luz", para: "c5-delegada-chega", custo:1 }
      ]
    },
    "c5-perseguicao-caixas": {
      cena: "cena-1",
      falas: [
        ["n", "As caixas do beco tombam numa cascata de madeira e papelão molhado, fechando a passagem por preciosos segundos. Do outro lado, o perseguidor xinga baixinho e começa a escalar o obstáculo sem apagar a lanterna."],
        ["p1", "Funcionou, mas não por muito tempo. Corre para a escada da margem e não olha para trás. O barulho do rio vai cobrir a gente se chegarmos lá antes dele se livrar das caixas."],
        ["p2", "Você ouviu a voz? Não deu para reconhecer, mas era uma voz conhecida, eu juro. Alguém que já falou com a gente nesta cidade, fingindo ajudar ou fingindo não saber de nada."]
      ],
      escolhas: [
        { texto: "Seguir a margem até o moinho", para: "c5-perseguicao-rio", custo:2 },
        { texto: "Parar e escutar a voz de novo", para: "c5-perseguicao-sombra", custo:0, flag: "voz-reconhecida" }
      ]
    },
    "c5-perseguicao-grito": {
      cena: "cena-3",
      falas: [
        ["p1", "Socorro! Alguém chama a polícia! A gente está sendo perseguido aqui na praça!"],
        ["n", "O grito ecoa nas fachadas fechadas e morre na chuva. Uma janela se acende no segundo andar da padaria, outra na casa da esquina, e o feixe da lanterna perseguidora hesita pela primeira vez."],
        ["p2", "Funcionou melhor do que eu esperava. Ele não quer testemunha acordada. Olha, a lanterna está recuando para a rua lateral. A gente ganhou a praça, pelo menos por alguns minutos."]
      ],
      escolhas: [
        { texto: "Descer para a margem do rio", para: "c5-perseguicao-rio", custo:1, flag: "grito-na-praca" },
        { texto: "Seguir a lanterna que recua", para: "c5-perseguicao-sombra", custo:2 }
      ]
    },
    "c5-perseguicao-sombra": {
      cena: "cena-1",
      falas: [
        ["n", "Seguir quem persegue é uma arte ingrata na chuva. Vocês mantêm distância, pisando onde a água já corre para não fazer barulho, guiados pelo balanço da lanterna entre as árvores da margem."],
        ["p2", "Ele parou perto da ponte velha. Está falando no celular, cobrindo a boca com a mão. Não dá para ouvir as palavras, mas o tom é de quem presta contas para alguém, não de quem manda."],
        ["p1", "Então o nosso perseguidor tem chefe. Isso muda tudo: não é um maluco solto na tempestade, é um funcionário cumprindo tarefa. E tarefa, nesta cidade, sempre tem assinatura de gente importante."]
      ],
      escolhas: [
        { texto: "Subir para o moinho atrás dele", para: "c5-delegada-chega", custo:1 },
        { texto: "Esperar e subir pelo caminho alto", para: "c5-delegada-chega", custo:1 }
      ]
    },
    "c5-delegada-chega": {
      cena: "cena-5",
      falas: [
        ["n", "A luz parada no caminho do moinho não é do perseguidor. É a lanterna da delegada Ramos, plantada debaixo da marquise do moinho, capa pingando, olhar de quem já esperava vocês há um bom tempo."],
        ["npc4", "Então era verdade. Vocês saíram da pousada, se separaram pela cidade e ainda arrumaram uma perseguição no meio da tempestade. Querem me explicar, ou preferem que eu adivinhe a parte que me interessa?"],
        ["p1", "Delegada, a gente foi perseguido na praça por alguém com uma lanterna forte, que desistiu quando apareceram testemunhas. E esse alguém presta contas para outra pessoa pelo celular."],
        ["npc4", "E vocês vieram correndo justamente para o moinho, o lugar que eu mandei ninguém vasculhar sem ordem. Ou vocês são muito corajosos, ou alguém está empurrando vocês para cá de propósito."],
        ["n", "O rio ruge atrás dela e o sino da torre, ao longe, parece segurar o fôlego junto com a cidade. O que vocês disserem agora para a delegada vai decidir se ela vira escudo, obstáculo ou testemunha."]
      ],
      escolhas: [
        { texto: "Contar tudo, confiando na delegada", para: "c5-delegada-confiou", custo:0, exigeFlag: "confiou-delegada" },
        { texto: "Encarar a delegada sem recuar", para: "c5-delegada-desconfiou", custo:1, exigeFlag: "desconfiou-delegada" },
        { texto: "Medir as palavras com cautela", para: "c5-delegada-neutra", custo:0, semFlag: "confiou-delegada" },
        { texto: "Perguntar o que ela faz no moinho", para: "c5-delegada-pergunta", custo:1 }
      ]
    },
    "c5-delegada-confiou": {
      cena: "cena-5",
      falas: [
        ["p2", "A gente confiou na senhora antes e não se arrependeu, delegada. Então vai a verdade inteira: nos separamos para cobrir a torre, a delegacia e o moinho antes da meia-noite, e achamos coisas que alguém escondeu com muito cuidado."],
        ["npc4", "Eu sei que confiaram. Foi por isso que eu vim pessoalmente em vez de mandar uma viatura. Quem confia em mim nesta cidade merece pelo menos a chance de explicar antes de ser levado para a delegacia."],
        ["p1", "Então escuta: tem uma trilha marcada atrás deste moinho, um lugar onde guardavam caixas até hoje e uma contagem de dias riscada na parede do depósito, com a data de hoje circulada."],
        ["npc4", "Isso bate com o que eu vinha suspeitando e não conseguia provar. Vocês têm até o sino tocar para olhar o que precisam aqui dentro. Depois disso, nem eu consigo segurar o que vem."],
        ["n", "Ela desvia a lanterna para o lado, abrindo caminho para a porta do moinho. Não é um salvo-conduto, é uma trégua com hora para acabar, e vocês sabem aproveitar tréguas melhor do que ninguém."]
      ],
      escolhas: [
        { texto: "Agradecer e ir para a porta do moinho", para: "c5-delegada-acordo", custo:1, flag: "delegada-aliada" },
        { texto: "Pedir que ela vigie o caminho", para: "c5-delegada-acordo", custo:1 }
      ]
    },
    "c5-delegada-desconfiou": {
      cena: "cena-5",
      falas: [
        ["p1", "Com todo o respeito, delegada, a gente já desconfiou da senhora antes e os motivos continuam de pé. Então não espere um relatório completo debaixo de chuva, na porta do lugar que a senhora mandou isolar."],
        ["npc4", "Desconfiança registrada, como sempre. Mas repare: quem desconfia de mim continua livre para desconfiar, e quem confiava em outras pessoas nesta cidade acabou desaparecendo do mapa. Literalmente."],
        ["p2", "Isso foi uma ameaça ou um aviso? Porque, vindo da senhora, nesta noite, as duas coisas soam iguais. E a gente já tem gente demais nos perseguindo para colecionar mais uma."],
        ["npc4", "Foi um aviso, e dos bons. Vocês têm minutos, não horas, antes que eu seja obrigada a fechar este moinho com vocês dentro ou fora dele. Usem os minutos com inteligência, já que desconfiança vocês têm de sobra."],
        ["n", "Ela cruza os braços e não sai da frente da marquise, mas também não chama reforço nenhum. É um impasse molhado e tenso, em que cada lado espera o outro piscar primeiro."]
      ],
      escolhas: [
        { texto: "Aceitar os minutos e entrar no moinho", para: "c5-delegada-acordo", custo:1 },
        { texto: "Propor uma trégua até a meia-noite", para: "c5-delegada-acordo", custo:0, flag: "tregua-delegada" }
      ]
    },
    "c5-delegada-neutra": {
      cena: "cena-5",
      falas: [
        ["p2", "A gente não veio arrumar problema com a polícia, delegada. Veio porque tudo nesta cidade aponta para este moinho e para a meia-noite, e ficar na pousada esperando não era uma opção real."],
        ["npc4", "Resposta de quem mede cada palavra. Eu conheço esse tom, uso o mesmo quando não sei de que lado a pessoa está. Então vamos fazer assim: vocês me dizem o essencial, eu decido o resto."],
        ["p1", "O essencial é que fomos perseguidos na praça, que este moinho foi usado até hoje para guardar alguma coisa e que, à meia-noite, algo acontece nesta cidade que não pode ser desfeito depois."],
        ["npc4", "Isso eu já sabia. O que eu não sabia é que vocês chegariam tão longe por conta própria. Entrem, olhem o que precisam olhar e saiam antes do sino. Se eu ouvir barulho de arrombamento, a conversa muda."],
        ["n", "Ela não sorri, não ameaça, não promete. Só sai da frente da porta com a lanterna baixa, e esse gesto, vindo da delegada Ramos, vale mais do que muita declaração de apoio."]
      ],
      escolhas: [
        { texto: "Entrar no moinho sem fazer barulho", para: "c5-delegada-acordo", custo:1 },
        { texto: "Contar um detalhe a mais, em troca", para: "c5-delegada-acordo", custo:1, flag: "delegada-informada" }
      ]
    },
    "c5-delegada-pergunta": {
      cena: "cena-5",
      falas: [
        ["p1", "Antes de a gente se explicar, delegada: o que a senhora faz sozinha, debaixo de chuva, na porta de um moinho isolado, minutos antes da meia-noite? Porque isso também merece uma explicação."],
        ["npc4", "Audácia registrada. Eu estou aqui porque recebi uma ligação anônima dizendo que dois forasteiros iam invadir o moinho esta noite. E porque, nesta cidade, ligação anônima costuma ser encomenda de alguém."],
        ["p2", "Então alguém quis a senhora aqui, na nossa frente, na hora certa. Ou para nos prender, ou para nos atrasar, ou para garantir que a gente não entrasse neste moinho de jeito nenhum."],
        ["npc4", "Exatamente. E eu não gosto de ser usada como porteira de ninguém. Vocês têm até o sino tocar. Depois disso, quem quer que tenha ligado vai cobrar um resultado, e eu vou ter que apresentar algum."],
        ["n", "A revelação muda o desenho da noite: a perseguição, a ligação, a delegada esperando. Alguém está movendo peças num tabuleiro molhado, e vocês acabaram de descobrir que também são peças."]
      ],
      escolhas: [
        { texto: "Aproveitar a trégua e entrar no moinho", para: "c5-delegada-acordo", custo:1, flag: "ligacao-anonima" },
        { texto: "Perguntar pela voz da ligação", para: "c5-delegada-acordo", custo:0 }
      ]
    },
    "c5-delegada-acordo": {
      cena: "cena-5",
      falas: [
        ["n", "A delegada se afasta para a beira do caminho, lanterna apontada para a rua, de costas para o moinho. É o gesto mais generoso que a lei pode fazer sem deixar de ser lei: não ver, por alguns minutos."],
        ["npc4", "Quando o sino tocar, eu volto para esta porta e o que estiver acontecendo aqui vira ocorrência. Até lá, eu sou só uma mulher esperando a chuva passar. Não me façam arrepender disso."],
        ["p2", "A gente entendeu, delegada. E a gente agradece, mesmo que a senhora finja que não ouviu. Se a gente encontrar o que procura, a senhora vai ser a primeira a saber. Antes de todo mundo, como pediu."],
        ["p1", "Pronto, chegou a parte que faltava. Fechadura eletrônica num moinho centenário. Quem instalou isto não estava protegendo farinha. Estava protegendo o que quer que tenha ficado lá dentro."]
      ],
      escolhas: [
        { texto: "Examinar a fechadura de código", para: "c5-moinho-porta", custo:1 },
        { texto: "Contornar e procurar outra entrada", para: "c5-moinho-janela", custo:1 }
      ]
    },
    "c5-moinho-porta": {
      cena: "cena-5",
      falas: [
        ["n", "A fechadura tem um teclado de quatro dígitos, uma luzinha vermelha que pisca no ritmo da chuva e, ao lado, uma entrada de chave comum, daquelas antigas, que parece ter sido mantida de propósito por quem instalou o sistema."],
        ["p2", "Dois jeitos de abrir: o código, que a gente não tem, e a chave, que talvez a gente tenha. Se a chave que encontramos nesta investigação for desta porta, o destino finalmente resolveu colaborar."],
        ["p1", "E se não for, restam as opções ruins: adivinhar o código com o que sabemos, forçar a porta fazendo barulho com a delegada a poucos metros, ou entrar pela janela alta do depósito, molhados e sem garantia nenhuma."],
        ["n", "Na madeira ao lado do teclado, riscos de giz contam uma história pequena: quatro grupos de marcas, como quem anotava tentativas ou lembrava uma sequência. Quatro, um, nove, dois. Ou é só a contagem de sacos de farinha de outro século."],
        ["p2", "O sino vai tocar daqui a pouco, {p1}. Decide: chave, código, força ou janela. Eu seguro a lanterna e torço, que é o que me resta fazer nesta noite maluca."]
      ],
      escolhas: [
        { texto: "Usar a chave na fechadura antiga", para: "c5-fechadura-chave", custo:0, exigePista: "chave" },
        { texto: "Tentar o código dos riscos de giz", para: "c5-fechadura-codigo", custo:1 },
        { texto: "Forçar a porta com uma barra de ferro", para: "c5-fechadura-forca", custo:1 },
        { texto: "Subir pela janela alta do depósito", para: "c5-moinho-janela", custo:2 }
      ]
    },
    "c5-fechadura-chave": {
      cena: "cena-5",
      falas: [
        ["n", "A chave entra na fechadura antiga como se tivesse saído dela ontem. Um giro seco, um clique fundo, e a luzinha vermelha do teclado apaga, vencida por um mecanismo mais velho e mais simples do que ela."],
        ["p1", "Abriu. Abriu sem barulho, sem alarme, sem deixar marca. Quem manteve esta fechadura antiga ao lado do teclado sabia que um dia alguém precisaria entrar sem deixar rastro. Ou era descuido de quem se achava intocável."],
        ["p2", "Seja lá o que for, a gente entrou do jeito limpo, e isso vale ouro nesta noite. Guarda a chave de novo, que ela já provou ser a pista mais educada que a gente encontrou até agora."]
      ],
      escolhas: [
        { texto: "Entrar e fechar a porta em silêncio", para: "c5-interior-moinho", custo:0, flag: "entrou-com-chave" },
        { texto: "Trancar a porta por dentro", para: "c5-interior-moinho", custo:1 }
      ]
    },
    "c5-fechadura-codigo": {
      cena: "cena-5",
      falas: [
        ["n", "O teclado acende ao toque, quatro casas esperando quatro dígitos. A luzinha vermelha pisca mais rápido, como quem avisa que tentativas erradas também ficam registradas em algum lugar."],
        ["p2", "Os riscos de giz ao lado: quatro marcas, uma marca, nove marcas, duas marcas. Se for a sequência, o código é quatro, um, nove, dois. Se for contagem de farinha, a gente vai descobrir do pior jeito."],
        ["p1", "Também pode ser o ano de fundação da cidade, a data que todo mundo repete, ou o número da casa da mansão. Quem instala fechadura em moinho escondido usa código que não esquece, e gente assim não esquece datas de poder."],
        ["p2", "Escolhe com calma, mas escolhe agora. Cada tentativa errada pode travar esse teclado por minutos, e minutos são exatamente o que a gente não tem sobrando nesta noite."]
      ],
      escolhas: [
        { texto: "Digitar 4-1-9-2, dos riscos de giz", para: "c5-fechadura-abre-codigo", custo:1 },
        { texto: "Digitar o ano de fundação da cidade", para: "c5-codigo-errado", custo:1 },
        { texto: "Digitar a data da meia-noite de hoje", para: "c5-codigo-errado", custo:1 },
        { texto: "Desistir do código e buscar a janela", para: "c5-moinho-janela", custo:1 }
      ]
    },
    "c5-codigo-errado": {
      cena: "cena-5",
      falas: [
        ["n", "O teclado responde com um apito curto e a luzinha vermelha pisca três vezes, ofendida. A porta continua fechada, e em algum lugar, talvez, um registro de tentativa errada acabou de nascer com hora e data."],
        ["p1", "Errado. E agora esse teclado sabe que a gente está aqui, mesmo que a delegada finja que não sabe. Mais uma tentativa errada e ele pode travar de vez até depois do sino."],
        ["p2", "Então pensa comigo: os riscos de giz são quatro, um, nove, dois. Quem anotaria isso do lado da fechadura, senão quem tinha medo de esquecer o próprio código no escuro e na chuva?"],
        ["p1", "É a nossa melhor aposta, e talvez a única que o tempo permite. Se travar, restam a força e a janela, e as duas cobram caro. Respira e digita comigo, número por número."]
      ],
      escolhas: [
        { texto: "Digitar 4-1-9-2 com calma", para: "c5-fechadura-abre-codigo", custo:0 },
        { texto: "Forçar a porta antes que trave", para: "c5-fechadura-forca", custo:1 },
        { texto: "Ir para a janela alta do depósito", para: "c5-moinho-janela", custo:2 }
      ]
    },
    "c5-fechadura-abre-codigo": {
      cena: "cena-5",
      falas: [
        ["n", "Quatro, um, nove, dois. O teclado pensa por um segundo inteiro e então acende verde, com um clique macio que parece alto demais no silêncio molhado do caminho do moinho."],
        ["p2", "Abriu! Os riscos de giz eram o código, deixado do lado da fechadura por alguém que confiava mais na memória da madeira do que na própria. A gente entrou, {p1}, a gente entrou."],
        ["p1", "Entrou, mas com registro: esse teclado guardou a hora em que foi aberto, e amanhã alguém vai saber que a porta foi mexida esta noite. Então o que a gente fizer lá dentro precisa valer esse rastro."]
      ],
      escolhas: [
        { texto: "Entrar e fechar a porta", para: "c5-interior-moinho", custo:1, flag: "entrou-com-codigo" },
        { texto: "Apagar os riscos de giz da madeira", para: "c5-interior-moinho", custo:1 }
      ]
    },
    "c5-fechadura-forca": {
      cena: "cena-5",
      falas: [
        ["n", "A barra de ferro entra entre a porta e o batente com um rangido que a chuva tenta, sem sucesso, disfarçar. A madeira antiga reclama, a fechadura nova resiste, e o barulho atravessa o caminho do moinho."],
        ["p1", "Mais um empurrão, só mais um. Se a delegada vier ver o que é, a nossa trégua acaba aqui e a gente vira ocorrência antes do sino. Empurra comigo, agora, com tudo."],
        ["n", "A porta cede de uma vez, lascando o batente, e vocês caem para dentro do depósito junto com a chuva que o vento empurra. Lá fora, a lanterna da delegada gira na direção do moinho por um segundo eterno."]
      ],
      escolhas: [
        { texto: "Entrar e encostar a porta lascada", para: "c5-interior-moinho", custo:1, flag: "porta-forcada" },
        { texto: "Vigiar a delegada pela fresta", para: "c5-interior-moinho", custo:1 }
      ]
    },
    "c5-moinho-janela": {
      cena: "cena-5",
      falas: [
        ["n", "A janela alta do depósito fica a dois metros e meio do chão, com um caixilho podre e vidro fosco de poeira. Para chegar lá, é preciso escalar a pilha de toras encostada na parede, escorregadia como tudo nesta noite."],
        ["p2", "Eu subo primeiro e abro por dentro, você me segura aqui embaixo. Se eu cair, pelo menos caio em cima de você e a gente divide o prejuízo, como divide todo o resto nesta investigação."],
        ["n", "A escalada é lenta, molhada e cheia de farpas. O caixilho cede com um estalo, o vidro trinca num canto, e {p2} some para dentro do depósito, deixando só o barulho da chuva e a espera do lado de fora."]
      ],
      escolhas: [
        { texto: "Entrar pela porta aberta por dentro", para: "c5-interior-moinho", custo:1, flag: "entrou-pela-janela" },
        { texto: "Fechar a janela e apagar os rastros", para: "c5-interior-moinho", custo:0 }
      ]
    },
    "c5-interior-moinho": {
      cena: "cena-5",
      falas: [
        ["n", "Dentro do moinho, o barulho da chuva vira um teto de som sobre as cabeças de vocês. A roda d'água gira lá fora, as engrenagens enormes dormem no escuro e o depósito guarda o retângulo limpo onde as caixas ficaram até hoje."],
        ["p1", "A gente entrou. Agora, método: você olha o depósito e as marcas no chão, eu olho as engrenagens e a parte de baixo da estrutura. Quem esconde alguma coisa num moinho esconde onde a máquina faz barulho."],
        ["p2", "E rápido, porque o sino não vai esperar a gente terminar a vistoria. Se o que procuramos saiu daqui nas caixas, pelo menos as marcas contam para onde foram e quem carregou."]
      ],
      escolhas: [
        { texto: "Examinar as engrenagens da roda", para: "c5-moinho-engrenagens", custo:1 },
        { texto: "Examinar o retângulo limpo no depósito", para: "c5-moinho-deposito-marcas", custo:0 },
        { texto: "Seguir o som de água pingando", para: "c5-moinho-voz", custo:1 }
      ]
    },
    "c5-moinho-engrenagens": {
      cena: "cena-5",
      falas: [
        ["n", "As engrenagens de madeira são maiores que uma pessoa, com dentes gastos por um século de rio. Entre duas rodas paradas, um compartimento estreito guarda um pano encerado dobrado com cuidado de quem esconde papel importante."],
        ["p1", "Aqui. Pano encerado igual ao que protegia o diário na torre. Quem escondeu isto usava o mesmo método em todos os lugares: papel seco, lugar improvável e fé de que a pessoa certa encontraria."],
        ["n", "Dentro do pano, uma carta sem envelope, dobrada em quatro, com a letra apressada que vocês já viram em outros papéis desta investigação. As primeiras linhas fazem as mãos de {p1} tremerem sob a lanterna."]
      ],
      escolhas: [
        { texto: "Ler a carta inteira sob a lanterna", para: "c5-carta-lida", custo:1, pista: "carta" },
        { texto: "Guardar a carta e seguir a vistoria", para: "c5-moinho-deposito-marcas", custo:0, pista: "carta" }
      ]
    },
    "c5-carta-lida": {
      cena: "cena-5",
      falas: [
        ["n", "A carta fala de medo e de paciência: de papéis trocados, de uma assinatura que não devia valer, de gente poderosa contando com o silêncio de uma cidade inteira e de uma meia-noite marcada como prazo final."],
        ["p2", "Ela sabia de tudo e não podia aparecer. Então espalhou as provas pela cidade: um pedaço na torre, um pedaço no moinho, um pedaço onde só quem procurasse de verdade fosse olhar."],
        ["p1", "E deixou recado para quem encontrasse: não confiar em documento sozinho, juntar as peças e mostrar tudo ao mesmo tempo, na frente de testemunhas. Porque prova isolada, nesta cidade, some."],
        ["n", "No fim da carta, uma frase sublinhada duas vezes pede que a trilha atrás do moinho seja seguida apenas quando os dois pedaços do caminho estiverem juntos: o desenho e a palavra escrita."],
        ["p2", "O desenho e a palavra. O mapa e o diário. A gente precisa juntar o que cada um achou hoje antes de seguir qualquer trilha. E precisa fazer isso antes que o sino toque."]
      ],
      escolhas: [
        { texto: "Guardar a carta e examinar o depósito", para: "c5-moinho-deposito-marcas", custo:1 },
        { texto: "Procurar quem mais está no moinho", para: "c5-moinho-voz", custo:1 }
      ]
    },
    "c5-moinho-deposito-marcas": {
      cena: "cena-5",
      falas: [
        ["n", "O retângulo limpo no chão do depósito mede o tamanho de duas caixas grandes. Ao redor, pegadas de bota com desenho fundo se cruzam em todas as direções, frescas o bastante para a lama ainda brilhar sob a lanterna."],
        ["p2", "Carregaram as caixas hoje, com pressa, e pelo caminho dos fundos, em direção à trilha. Quem fez isso sabia que a gente estava chegando perto e resolveu mudar o esconderijo antes da meia-noite."],
        ["p1", "Ou resolveu esvaziar o moinho para a gente encontrar exatamente isto: um espaço vazio que prova que alguma coisa existiu aqui. Nesta cidade, até a ausência é plantada com intenção."]
      ],
      escolhas: [
        { texto: "Escutar o moinho inteiro em silêncio", para: "c5-moinho-voz", custo:1 },
        { texto: "Examinar as engrenagens da roda", para: "c5-moinho-engrenagens", custo:1 },
        { texto: "Sair e seguir a trilha dos fundos", para: "c5-reuniao-troca", custo:1 }
      ]
    },
    "c5-moinho-voz": {
      cena: "cena-5",
      falas: [
        ["n", "No silêncio entre um trovão e outro, um som diferente atravessa o moinho: não é água, não é madeira, é uma respiração contida vindo do compartimento sob a escada do depósito."],
        ["p1", "Quem está aí? A gente não veio prender ninguém e não está armado. Só queremos conversar antes que o sino toque e esta noite saia do controle de todo mundo."],
        ["n", "A porta baixa do compartimento se abre devagar e Tomás sai de lá curvado, encharcado, com as mãos levantadas e uma expressão que mistura vergonha, alívio e um medo antigo."],
        ["npc5", "Eu não estava fugindo de vocês. Estava fugindo de quem me mandou esvaziar este moinho hoje. Quando ouvi a porta, achei que tinham voltado para conferir se eu tinha obedecido direito."],
        ["p2", "Então fala, Tomás. Fala tudo, agora, porque a delegada está lá fora contando os minutos até o sino e a gente é a única chance de a sua versão existir antes da meia-noite."]
      ],
      escolhas: [
        { texto: "Ouvir o que Tomás tem a dizer", para: "c5-tomas-revela", custo:1 },
        { texto: "Perguntar quem mandou esvaziar o moinho", para: "c5-tomas-quem-mandou", custo:1 }
      ]
    },
    "c5-tomas-quem-mandou": {
      cena: "cena-5",
      falas: [
        ["npc5", "Quem mandou não assina ordem, não aparece em foto, não pisa na lama. Manda recado por gente como eu e paga em dinheiro vivo, sem recibo. Se eu falar um nome, amanhã eu não tenho mais onde morar."],
        ["p1", "E se você não falar, Tomás, amanhã a cidade inteira acorda com uma verdade vendida à meia-noite e ninguém para desmentir. O seu silêncio também tem preço, e quem paga é todo mundo."],
        ["npc5", "Vocês acham que eu não sei? Eu carreguei as caixas, eu vi o que tinha dentro de uma delas quando a tampa abriu. Papéis, {p1}. Papéis antigos, com selo e assinatura, que valem mais que este moinho inteiro."]
      ],
      escolhas: [
        { texto: "Pedir a direção e a hora exatas", para: "c5-tomas-revela", custo:0 },
        { texto: "Proteger Tomás e tirá-lo do moinho", para: "c5-reuniao-troca", custo:0, flag: "tomas-protegido" }
      ]
    },
    "c5-tomas-revela": {
      cena: "cena-5",
      falas: [
        ["npc5", "As caixas foram pela trilha dos fundos, em direção à mata da margem, antes de a chuva apertar. Quem carregou comigo não voltou pelo mesmo caminho. Tem um lugar lá para dentro onde a água não chega e ninguém procura."],
        ["p2", "Um esconderijo na mata, perto do rio, que não aparece em mapa nenhum. E a pessoa que guarda os papéis está lá, esperando a meia-noite passar ou esperando alguém chegar com a verdade inteira."],
        ["npc5", "Eu só sei que me mandaram não olhar para trás e não voltar aqui esta noite. Voltei porque esqueci a luva, vejam só. A luva que vocês acharam no depósito é minha, e ela pode me condenar."],
        ["p1", "Então a gente guarda a luva e você some daqui antes do sino, Tomás. Mas antes, uma última coisa: a trilha do mapa e as palavras do diário, juntas, levam até esse lugar?"],
        ["npc5", "Levam. Separadas, cada uma engana um pouco. Juntas, elas apontam direto. Foi assim que ela planejou, para ninguém chegar lá por conta própria nem pela metade do caminho."]
      ],
      escolhas: [
        { texto: "Deixar Tomás sair pela janela", para: "c5-reuniao-troca", custo:1, flag: "tomas-liberado" },
        { texto: "Pedir que ele desenhe a direção", para: "c5-reuniao-troca", custo:1, pista: "mapa" }
      ]
    },
    "c5-reuniao-troca": {
      cena: "cena-5",
      falas: [
        ["n", "Com Tomás sumindo na chuva e a delegada ainda de costas para o moinho, vocês finalmente param um de frente para o outro, capas pingando no chão do depósito, e fazem o que a separação adiou a noite inteira."],
        ["p1", "Conta tudo. O que você viu, o que ouviu, o que achou. Eu conto o meu lado depois, sem interromper. A gente passou a noite em duas metades da cidade e agora precisa virar uma história só."],
        ["p2", "Então escuta: cada lugar guardava um pedaço, e cada pedaço só faz sentido com o outro. Sozinho, eu tinha uma pista. Com você, a gente tem um caminho. É por isso que ela planejou tudo para dois."],
        ["n", "As peças se encaixam sobre uma caixa virada que vira mesa improvisada: o desenho da trilha, as palavras escritas às pressas, a gravação, a carta. A cidade inteira, resumida em papel molhado e luz de lanterna."],
        ["p1", "A gente se separou para cobrir a cidade e voltou com a cidade inteira nas mãos. Agora falta a parte mais difícil: juntar tudo isso e decidir onde a meia-noite vai nos encontrar."]
      ],
      escolhas: [
        { texto: "Juntar o mapa com o restante das pistas", para: "c5-leitura-mapa", custo:1, exigePista: "mapa" },
        { texto: "Reler as páginas do diário em voz alta", para: "c5-leitura-diario", custo:0, exigePista: "diario" },
        { texto: "Montar o quebra-cabeça com o que têm", para: "c5-quebra-cabeca", custo:1 }
      ]
    },
    "c5-leitura-mapa": {
      cena: "cena-5",
      falas: [
        ["n", "O mapa desenhado à mão se abre sobre a caixa virada: o rio, a ponte velha, o moinho e a trilha marcada com cruzes que entra na mata da margem e para num ponto sem nome, longe de qualquer rua."],
        ["p2", "As cruzes não são o caminho inteiro, são os pontos onde a trilha muda de direção. Quem desenhou sabia que, com chuva, só quem prestasse atenção em cada curva chegaria ao fim sem se perder."],
        ["p1", "E o ponto final fica depois da curva do rio, onde a margem sobe e a água não alcança. Um lugar seco na mata, invisível da cidade e da estrada. Perfeito para guardar papéis, e para esconder uma pessoa."]
      ],
      escolhas: [
        { texto: "Decorar as curvas e sair do moinho", para: "c5-saida-moinho", custo:1, flag: "rota-decorada" },
        { texto: "Conferir o diário antes de partir", para: "c5-leitura-diario", custo:1, exigePista: "diario" },
        { texto: "Montar o restante do quebra-cabeça", para: "c5-quebra-cabeca", custo:0 }
      ]
    },
    "c5-leitura-diario": {
      cena: "cena-5",
      falas: [
        ["n", "As últimas páginas do diário, lidas em voz baixa sob a lanterna, contam os dias de espera de quem se escondeu da própria cidade: o medo de ser encontrado, a esperança de ser procurado pelas pessoas certas."],
        ["p1", "Ela escreveu o caminho em palavras, não em desenho: depois da pedra que parece uma mesa, onde o rio faz barulho de sino, contar cem passos contra a correnteza. É um mapa para quem lê, não para quem olha."],
        ["p2", "E escreveu também que só confiaria em quem chegasse com as duas metades: o desenho e a palavra. Como se soubesse que a cidade tentaria separar todo mundo que tentasse ajudar."],
        ["n", "A última página termina no meio de uma frase, interrompida por alguma coisa que fez a mão parar de escrever. Depois dela, só páginas em branco, esperando um fim que ainda não aconteceu."],
        ["p1", "A gente vai terminar essa frase, {p2}. Não no papel, na vida real, chegando lá antes da meia-noite com tudo o que juntamos hoje. Prepara a lanterna, que a trilha não espera."]
      ],
      escolhas: [
        { texto: "Guardar o diário e sair do moinho", para: "c5-saida-moinho", custo:1, flag: "diario-lido" },
        { texto: "Conferir o mapa antes de partir", para: "c5-leitura-mapa", custo:1, exigePista: "mapa" },
        { texto: "Montar o restante do quebra-cabeça", para: "c5-quebra-cabeca", custo:1 }
      ]
    },
    "c5-quebra-cabeca": {
      cena: "cena-5",
      falas: [
        ["n", "Sobre a caixa virada, as peças da noite se alinham: o que cada um encontrou em separado, a carta escondida nas engrenagens e as palavras de Tomás ainda ecoando no depósito molhado."],
        ["p2", "Juntando tudo, o desenho fica claro: alguém escondeu as provas em pedaços pela cidade, alguém poderoso marcou a meia-noite como prazo e alguém, no meio do caminho, decidiu que a gente precisava chegar junto."],
        ["p1", "E a trilha atrás do moinho é o fio que costura tudo. Seguindo ela com as peças certas, a gente chega ao esconderijo. Sem elas, a mata e o rio cuidam de devolver a gente para a cidade."],
        ["p2", "Então decide comigo, {p1}: a gente sai agora pela trilha, passa antes pela praça para despistar quem vigia, ou sobe até a mansão para olhar o portão antes do sino?"]
      ],
      escolhas: [
        { texto: "Sair do moinho e seguir a trilha", para: "c5-saida-moinho", custo:0 },
        { texto: "Passar pela praça e falar com Lúcia", para: "c5-lucia-praca", custo:0 },
        { texto: "Subir até o portão da mansão", para: "c5-rafael-mansao", custo:2 }
      ]
    },
    "c5-saida-moinho": {
      cena: "cena-5",
      falas: [
        ["n", "Vocês saem do moinho pela porta dos fundos, fechando-a com o cuidado de quem devolve um segredo ao lugar. A delegada, no caminho, não se vira. A trégua dela termina quando o sino tocar, e o sino está perto."],
        ["p1", "A trilha começa atrás das toras empilhadas, onde a lama guarda pegadas frescas de bota com desenho fundo. As mesmas da pousada, do depósito, da praça. Um único rastro costurando a noite inteira."],
        ["p2", "Segue as pegadas, mas não pisa nelas. Se alguém voltar por este caminho, eu quero que ache a trilha do jeito que deixou, sem saber que a gente já passou por aqui."]
      ],
      escolhas: [
        { texto: "Seguir as pegadas na lama da trilha", para: "c5-pegadas-lama", custo:1 },
        { texto: "Passar pela praça antes da mata", para: "c5-lucia-praca", custo:0 },
        { texto: "Olhar a mansão da curva do rio", para: "c5-rafael-mansao", custo:2 }
      ]
    },
    "c5-pegadas-lama": {
      cena: "cena-1",
      falas: [
        ["n", "As pegadas na lama contam uma história de idas e voltas: botas pesadas carregando peso num sentido, voltando leves no outro, sempre pelo mesmo lado da trilha, sempre evitando a parte onde a água empoça."],
        ["p2", "Quem carregou as caixas conhecia cada palmo disto aqui. Não é trilha de visitante, é caminho de trabalho, usado muitas vezes, sempre de noite ou sempre escondido."],
        ["p1", "E olha ali, onde a trilha bifurca: um ramo desce para o rio e o outro sobe para a parte seca da mata. As pegadas pesadas sobem. O esconderijo fica onde a água não chega, como o Tomás disse."],
        ["p2", "Antes de entrar de vez na mata, a gente decide: segue direto, volta para avisar a delegada, ou passa pela praça para garantir que ninguém está no nosso encalço?"]
      ],
      escolhas: [
        { texto: "Subir para a parte seca da mata", para: "c5-preparo-final", custo:1 },
        { texto: "Conferir a praça e falar com Lúcia", para: "c5-lucia-praca", custo:1 },
        { texto: "Olhar o portão da mansão ao longe", para: "c5-rafael-mansao", custo:1 }
      ]
    },
    "c5-lucia-praca": {
      cena: "cena-3",
      falas: [
        ["n", "Na praça, debaixo da marquise da padaria, Lúcia espera com um guarda-chuva fechado e a expressão de quem já decidiu não fingir mais que não sabe de nada nesta cidade."],
        ["npc6", "Eu vi vocês se separarem na esquina da pousada e vi a perseguição na praça. Santa Bruma inteira viu, só não admite. Se vão seguir a trilha do moinho, vão agora, antes do sino."],
        ["p1", "Lúcia, se você sabe da trilha, sabe de mais coisas. Fala o que sabe, porque depois da meia-noite pode ser tarde para todo mundo, inclusive para quem ficou calado até aqui."],
        ["npc6", "Eu sei que ela confiava que alguém de fora juntaria os pedaços. E sei que quem está do outro lado da trilha não espera visita de gente poderosa. Espera visita de quem chega junto, com a verdade inteira."],
        ["n", "Ela entrega um lenço seco para cada um, gesto pequeno e enorme numa noite destas, e volta para a sombra da marquise antes que qualquer janela se acenda para registrar a conversa."]
      ],
      escolhas: [
        { texto: "Agradecer e voltar para a trilha", para: "c5-preparo-final", custo:1, flag: "lucia-avisou" },
        { texto: "Perguntar quem vigiava a praça", para: "c5-preparo-final", custo:0 },
        { texto: "Subir até a mansão antes do sino", para: "c5-rafael-mansao", custo:1 }
      ]
    },
    "c5-rafael-mansao": {
      cena: "cena-6",
      falas: [
        ["n", "O portão da mansão, no alto da colina, brilha de chuva sob um único poste aceso. Do outro lado das grades, Rafael aparece com uma lanterna e o sorriso treinado de quem recebe visitas em qualquer horário."],
        ["npc3", "Passeando na tempestade, a esta hora? Santa Bruma recebe mal quem anda por aí fazendo perguntas, mas eu, pessoalmente, admiro a persistência. Querem entrar e esperar a chuva passar?"],
        ["p2", "A gente não entra em casa de ninguém à meia-noite, Rafael. Principalmente de quem sorri assim quando dois forasteiros aparecem molhados no portão, depois de uma perseguição na praça."],
        ["npc3", "Perseguição? Que exagero. A cidade está nervosa com a tempestade, só isso. Amanhã tudo volta ao normal, os papéis se ajeitam e vocês vão rir desta noite na estrada de volta."],
        ["n", "Ele diz amanhã como quem já assinou o amanhã em algum cartório. Vocês trocam um olhar e entendem, sem palavras, que a trilha da mata é o único caminho que ainda não foi comprado."]
      ],
      escolhas: [
        { texto: "Recusar o convite e descer para a trilha", para: "c5-preparo-final", custo:1, flag: "recusou-rafael" },
        { texto: "Perguntar pelos papéis de amanhã", para: "c5-mansao-portao", custo:1 }
      ]
    },
    "c5-mansao-portao": {
      cena: "cena-6",
      falas: [
        ["p1", "Que papéis se ajeitam amanhã, Rafael? Porque, do nosso lado da grade, o que a gente viu foi gente escondendo prova em torre e moinho, e uma cidade inteira com medo da meia-noite."],
        ["npc3", "Vocês viram o que quiseram ver. Documento antigo é assunto de família e de cartório, não de forasteiro com lanterna. Depois da meia-noite, o que tiver que ser, será, com ou sem plateia."],
        ["n", "A lanterna dele varre as capas molhadas de vocês e para um segundo a mais nas mãos vazias, como quem confere se carregam alguma coisa. O alívio dele, ao não ver nada, é quase audível."]
      ],
      escolhas: [
        { texto: "Descer direto para a trilha da mata", para: "c5-preparo-final", custo:1 },
        { texto: "Passar pela torre e ouvir o sino", para: "c5-torre-sino-final", custo:0 }
      ]
    },
    "c5-torre-sino-final": {
      cena: "cena-7",
      falas: [
        ["n", "Da praça, a torre da igreja recorta o céu de tempestade, e o sino, lá em cima, balança de leve com o vento, ensaiando a badalada que vai dividir esta noite em antes e depois."],
        ["p1", "Faltam minutos. Quando esse sino tocar, a venda se fecha, a trégua da delegada acaba e quem escondeu as provas perde o prazo que tinha para ser encontrado a tempo."],
        ["p2", "Então a gente não espera o sino. A gente entra na trilha agora, com o mapa na cabeça, as palavras decoradas e a certeza de que, em lados opostos, a gente juntou tudo, e lado a lado a gente termina."],
        ["p1", "Você viu aquilo? Na mata, depois da curva do rio. Uma luz, uma vez só. Não é sinal nosso, não é lanterna de perseguidor. É alguém esperando, do outro lado da trilha."]
      ],
      escolhas: [
        { texto: "Correr para a trilha antes do sino", para: "c5-preparo-final", custo:1, flag: "luz-na-mata" },
        { texto: "Responder com dois flashes de lanterna", para: "c5-preparo-final", custo:1 }
      ]
    },
    "c5-preparo-final": {
      cena: "cena-1",
      falas: [
        ["n", "Na entrada da trilha, com a mata respirando chuva ao redor, vocês fazem a última conferência da noite: lanternas, capas, as pistas protegidas do molhado e a rota decorada curva por curva."],
        ["p2", "A gente começou esta noite em lados opostos, cada um numa metade da cidade, e volta a ficar lado a lado bem na porta do lugar que todo mundo tentou esconder. Se isso não é o plano dela funcionando, eu não sei o que é."],
        ["p1", "Regras novas, então: ninguém solta a mão de ninguém, ninguém volta sozinho para a cidade e, aconteça o que acontecer lá dentro, a gente sai junto para contar. Combinado?"],
        ["n", "O sino da torre, ao longe, range uma última vez antes da hora. A chuva diminui para um véu fino, como se a tempestade também quisesse escutar o que vai acontecer depois da curva do rio."],
        ["p2", "Combinado. Agora entra comigo nesta mata, {p1}. O esconderijo está logo ali, e quem espera lá dentro esperou tempo demais por alguém que chegasse junto."]
      ],
      escolhas: [
        { texto: "Entrar na trilha de mãos dadas", para: "c5-gancho-esconderijo", custo:1 },
        { texto: "Fazer o sinal de lanterna e entrar", para: "c5-gancho-esconderijo", custo:0 },
        { texto: "Respirar fundo e seguir as pegadas", para: "c5-gancho-esconderijo", custo:1 }
      ]
    },
    "c5-gancho-esconderijo": {
      cena: "cena-1",
      falas: [
        ["n", "A trilha sobe para a parte seca da mata, curva depois de curva, exatamente como o desenho e as palavras prometeram. O barulho do rio fica para trás, e um silêncio novo, de lugar habitado, toma conta das árvores."],
        ["p1", "Ali. Entre as pedras grandes, onde a margem sobe. Tem uma porta baixa, coberta de hera, e uma fresta de luz quente escapando por baixo dela. Alguém está acordado lá dentro, esperando."],
        ["p2", "Meu coração está mais alto que o trovão. A gente se separou, foi perseguido, enfrentou a delegada, abriu fechadura e juntou cada pedaço desta história. E agora é só uma porta."],
        ["n", "Antes que qualquer um dos dois bata, o sino da torre começa a tocar a meia-noite sobre Santa Bruma, badalada após badalada, e a fresta de luz sob a porta se apaga de uma vez."],
        ["p1", "Não. Não agora. Bate na porta, {p2}, bate e diz quem a gente é. Diz que chegamos lado a lado, com tudo. Diz antes que a última badalada acabe."]
      ],
      escolhas: [
        { texto: "Bater na porta e dizer quem são", para: "c6-inicio", custo:1 },
        { texto: "Chamar pelo nome de quem se esconde", para: "c6-inicio", custo:0 },
        { texto: "Empurrar a porta coberta de hera", para: "c6-inicio", custo:1 }
      ]
    }
  }
};
