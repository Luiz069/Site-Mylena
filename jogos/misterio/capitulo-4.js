window.MISTERIO_CAPITULOS = window.MISTERIO_CAPITULOS || {};
window.MISTERIO_CAPITULOS[4] = {
  numero: 4,
  titulo: "A casa grande",
  inicio: "c4-inicio",
  nos: {
    "c4-inicio": {
      cena: "cena-6",
      falas: [
        ["n", "A casa grande surge no alto da ladeira como um navio encalhado na tempestade, com todas as janelas acesas e nenhuma cortina aberta para a rua."],
        ["n", "A chuva bate nas telhas, escorre pelas calhas entupidas e transforma o caminho de pedra numa sequência de espelhos escuros onde os relâmpagos se quebram."],
        ["p1", "Se a família Vasconcellos queria impressionar, conseguiu. Se queria intimidar, também. A questão é descobrir qual das duas coisas Lúcia preparou para esta noite."],
        ["p2", "Então entramos de olhos abertos, {p1}. Jantar, conversa educada e nenhuma pergunta feita sem observar primeiro quem fica desconfortável ao ouvi-la."],
        ["n", "Vocês sobem a ladeira devagar, com a chuva nas costas e a sensação incômoda de que a casa já sabe mais sobre a visita do que qualquer convidado deveria saber."]
      ],
      escolhas: [
        { texto: "Subir direto até o portão da mansão", para: "c4-chegada-portao", custo:0 },
        { texto: "Observar a casa antes de anunciar a chegada", para: "c4-observar-casa", custo:0 }
      ]
    },
    "c4-observar-casa": {
      cena: "cena-6",
      falas: [
        ["n", "Da sombra de uma figueira, vocês contam as janelas: salão iluminado no térreo, dois quartos acesos no andar superior e uma luz fraca, quase escondida, no fundo da ala oeste."],
        ["n", "Uma silhueta passa atrás de uma cortina, para, e volta pelo mesmo caminho, como alguém que espera notícias e já não suporta ficar sentado."],
        ["p2", "Alguém está acordado além de quem vai nos receber. E alguém teve o cuidado de apagar a luz da varanda quando o nosso carro parou lá embaixo."],
        ["p1", "Anotado. Nesta casa, até a iluminação parece ensaiada. Vamos ver se o jantar também segue um roteiro ou se conseguimos fazê-los improvisar."]
      ],
      escolhas: [
        { texto: "Ir ao portão e tocar a campainha", para: "c4-chegada-portao", custo:1 },
        { texto: "Contornar o muro pelo lado do jardim", para: "c4-contornar-muro", custo:1 }
      ]
    },
    "c4-contornar-muro": {
      cena: "cena-6",
      falas: [
        ["n", "O muro lateral está coberto de hera molhada. Atrás dele, o jardim cheira a terra revolvida, folhas podres e ao perfume doce das flores que a chuva derrubou."],
        ["n", "Perto de uma porta de serviço, pegadas recentes cruzam a lama em direção à casa, mas nenhuma volta pelo mesmo caminho, pelo menos não onde a água ainda não apagou."],
        ["p1", "Alguém entrou há pouco e não quis ser visto da rua. Pode ser um empregado atrasado, pode ser uma visita que não consta da lista do jantar."],
        ["p2", "Ou pode ser exatamente o tipo de detalhe que esta família espera que a gente ignore. Guardamos a informação e entramos pela frente, como convidados."]
      ],
      escolhas: [
        { texto: "Voltar à entrada principal", para: "c4-chegada-portao", custo:1 },
        { texto: "Examinar o jardim por mais alguns instantes", para: "c4-jardim", custo:1 }
      ]
    },
    "c4-jardim": {
      cena: "cena-6",
      falas: [
        ["n", "Entre canteiros bem cuidados, uma estátua sem rosto vigia uma fonte desligada. Na borda da fonte, um copo esquecido recolhe água da chuva, gota a gota."],
        ["n", "Não há sinal de luta, nem de pressa desordenada: apenas o cuidado excessivo de uma casa onde cada objeto parece colocado para sustentar uma versão dos fatos."],
        ["p2", "É bonito e é triste ao mesmo tempo. Como se o jardim inteiro estivesse de luto há anos, mas ninguém tivesse coragem de dizer por quem."],
        ["p1", "Talvez digam esta noite, se fizermos as perguntas certas. Ou talvez tentem nos convencer de que não há pergunta nenhuma a fazer."]
      ],
      escolhas: [
        { texto: "Seguir para o portão principal", para: "c4-chegada-portao", custo:1 },
        { texto: "Olhar uma última vez para as janelas acesas", para: "c4-observar-casa", custo:1 }
      ]
    },
    "c4-chegada-portao": {
      cena: "cena-6",
      falas: [
        ["n", "O portão de ferro range antes mesmo de ser tocado, aberto por um mecanismo antigo que alguém acionou de dentro da casa. Ninguém aparece para receber vocês."],
        ["n", "No caminho de pedra, luminárias baixas marcam a subida até a varanda, onde a porta principal já está entreaberta e deixa escapar cheiro de madeira encerada e comida."],
        ["p1", "Porta aberta, casa acesa, anfitriões invisíveis. Ou é confiança demais, ou é uma maneira elegante de dizer que já sabiam exatamente quando chegaríamos."],
        ["p2", "Em Santa Bruma, todo mundo sabe de tudo antes de acontecer. O mistério é descobrir quem contou primeiro, e o que essa pessoa ganhou com isso."]
      ],
      escolhas: [
        { texto: "Entrar e anunciar a chegada no saguão", para: "c4-sala-entrada", custo:0 },
        { texto: "Esperar na varanda até alguém aparecer", para: "c4-campainha-espera", custo:1 }
      ]
    },
    "c4-campainha-espera": {
      cena: "cena-6",
      falas: [
        ["n", "Vocês esperam sob a varanda enquanto a chuva forma uma cortina prateada atrás de vocês. Lá dentro, passos atravessam um corredor e param antes de chegar à porta."],
        ["n", "Uma voz baixa diz alguma coisa que não se entende. Outra responde, mais áspera. Depois, o silêncio se recompõe como uma mesa posta às pressas."],
        ["p2", "Estão discutindo a nossa chegada a poucos metros da porta. Isso significa que o convite não foi unanimidade, por mais educado que o jantar pareça."],
        ["p1", "Ótimo. Divergência é sempre um bom começo. Quem discorda em família costuma deixar escapar aquilo que o acordo oficial tentava esconder."]
      ],
      escolhas: [
        { texto: "Bater à porta e entrar", para: "c4-sala-entrada", custo:1 },
        { texto: "Chamar pelos anfitriões da varanda", para: "c4-sala-entrada", custo:1 }
      ]
    },
    "c4-sala-entrada": {
      cena: "cena-6",
      falas: [
        ["n", "O saguão é amplo, frio e impecável: escadaria de madeira escura, relógio de parede marcando minutos que parecem mais longos e retratos de família em molduras douradas."],
        ["n", "Sobre uma mesa estreita, flores frescas dividem espaço com um livro de visitas fechado, como se a casa quisesse registrar quem entra sem revelar quem já esteve ali."],
        ["p1", "Repara no cheiro: cera, flores e um fundo de mofo que nenhum perfume consegue apagar. Esta casa foi arrumada para nós, mas não foi arejada para ninguém."],
        ["p2", "E repara nos retratos. Gerações inteiras olhando para a porta. Falta alguém nessa parede, ou sobra alguém que preferiram não mostrar."]
      ],
      escolhas: [
        { texto: "Aguardar Lúcia no centro do saguão", para: "c4-lucia-recepcao", custo:0 },
        { texto: "Examinar os retratos da família", para: "c4-examinar-retratos", custo:0 }
      ]
    },
    "c4-examinar-retratos": {
      cena: "cena-6",
      falas: [
        ["n", "Os retratos mostram fundadores, casamentos, batizados e aniversários. Num deles, uma jovem de vestido claro sorri ao lado de Lúcia, ainda sem os cabelos brancos de hoje."],
        ["n", "A moldura ao lado está vazia, mas o papel de parede guarda a marca retangular de um quadro retirado há pouco tempo, talvez naquela mesma tarde."],
        ["p2", "Retiraram um retrato antes do jantar. Ou para não nos dar uma pista, ou porque olhar para ele durante a conversa seria insuportável para alguém."],
        ["p1", "Nos dois casos, o vazio diz tanto quanto a imagem diria. Vamos lembrar disso quando Lúcia fingir que Helena é apenas um nome do passado."]
      ],
      escolhas: [
        { texto: "Voltar ao centro do saguão", para: "c4-lucia-recepcao", custo:1 },
        { texto: "Observar a marca do quadro retirado", para: "c4-lucia-recepcao", custo:1 }
      ]
    },
    "c4-lucia-recepcao": {
      cena: "cena-6",
      falas: [
        ["n", "Lúcia desce a escadaria devagar, uma mão no corrimão e a outra segurando a barra do vestido, com a postura de quem já decidiu como a noite deve terminar."],
        ["npc6", "Que bom que vieram, apesar da tempestade. Santa Bruma adora transformar qualquer visita numa prova de coragem, mas a nossa mesa está posta e a casa, aquecida."],
        ["p1", "Agradecemos o convite, dona Lúcia. Depois de tudo o que ouvimos na vila, pareceu importante ouvir também a família, sem intermediários e sem boatos."],
        ["npc6", "Boatos são a moeda dos lugares pequenos. Aqui, espero que encontrem boas maneiras, boa comida e, quem sabe, um pouco de bom senso para encerrar esse assunto."]
      ],
      escolhas: [
        { texto: "Cumprimentar Caio, que surge atrás dela", para: "c4-caio-recepcao", custo:1 },
        { texto: "Seguir Lúcia direto para a sala de jantar", para: "c4-jantar-inicio", custo:0 }
      ]
    },
    "c4-caio-recepcao": {
      cena: "cena-6",
      falas: [
        ["n", "Caio aparece na porta do salão com um copo na mão e um sorriso treinado, jovem demais para a gravidade da casa e velho demais para fingir que não entende o jogo."],
        ["npc7", "Então são vocês que andam revirando Santa Bruma. Minha avó acha que um jantar resolve; eu acho que vocês vieram com perguntas demais para uma sobremesa só."],
        ["p2", "Perguntas a gente traz, Caio. As respostas é que costumam faltar. Se a sua família tiver algumas guardadas, esta noite pode ser mais curta do que parece."],
        ["npc7", "Cuidado: nesta casa, resposta guardada costuma virar herança. E herança, como todo mundo sabe, é o assunto que mais separa quem diz se amar."]
      ],
      escolhas: [
        { texto: "Acompanhar os dois até a mesa", para: "c4-jantar-inicio", custo:1 },
        { texto: "Perguntar a Caio por que ele se opôs ao convite", para: "c4-pergunta-caio-chegada", custo:1 }
      ]
    },
    "c4-pergunta-caio-chegada": {
      cena: "cena-6",
      falas: [
        ["p1", "Ouvimos vozes antes de entrar, Caio. Se você não queria este jantar, prefiro saber agora: o que teme que a gente descubra sentando à mesa?"],
        ["npc7", "Não temo descoberta nenhuma. Temo espetáculo. Minha família já virou conversa de praça uma vez; não precisa virar atração para visitantes curiosos."],
        ["n", "Lúcia observa o neto sem interromper, e esse silêncio revela mais do que uma repreensão: ela quer ver até onde Caio vai quando se sente encurralado."],
        ["p2", "Curiosidade não nos trouxe até aqui, e você sabe disso. Mas obrigado pela franqueza. É a primeira coisa nesta casa que não parece ensaiada."]
      ],
      escolhas: [
        { texto: "Entrar na sala de jantar", para: "c4-jantar-inicio", custo:1 },
        { texto: "Deixar Caio passar primeiro, observando-o", para: "c4-jantar-inicio", custo:0 }
      ]
    },
    "c4-jantar-inicio": {
      cena: "cena-6",
      falas: [
        ["n", "A sala de jantar tem pé-direito alto, candelabros acesos e uma mesa comprida demais para quatro pessoas, como se os lugares vazios também tivessem sido convidados."],
        ["n", "Lúcia senta-se à cabeceira. Caio escolhe o lugar em frente a vocês, perto o bastante para provocar e longe o bastante para se levantar se a conversa apertar."],
        ["npc6", "Sirvam-se, por favor. Nesta casa, ninguém discute de estômago vazio; é uma regra antiga, e regras antigas são quase tudo o que nos restou."],
        ["p1", "Então respeitamos a regra, dona Lúcia. Mas, entre um prato e outro, vamos precisar falar de Helena, da escritura e do que aconteceu naquela época."],
        ["n", "O candelabro projeta sombras longas sobre a toalha branca, e cada talher parece colocado para uma cerimônia em que ninguém quer ser o primeiro a errar o gesto."]
      ],
      escolhas: [
        { texto: "Começar pela sopa e por conversa leve", para: "c4-jantar-sopa", custo:1 },
        { texto: "Perguntar logo por Helena", para: "c4-jantar-pergunta-helena", custo:2 },
        { texto: "Esperar em silêncio que eles comecem", para: "c4-jantar-silencio", custo:0 }
      ]
    }
    ,
    "c4-jantar-sopa": {
      cena: "cena-6",
      falas: [
        ["n", "A sopa chega fumegante, servida em pratos de porcelana fina que tilintam a cada movimento. Do lado de fora, um trovão faz as janelas vibrarem nas molduras."],
        ["npc6", "A receita era da minha mãe. Em noites de tempestade, ela dizia que uma casa precisa de cheiro de comida para não parecer abandonada pelos vivos."],
        ["p2", "É uma casa grande para pouca gente, dona Lúcia. Quem mais mora aqui, além da senhora e de Caio? Quem mais tem chave destas portas?"],
        ["npc7", "Aí está. Nem a sopa esfriou e já começou o interrogatório disfarçado de conversa. Vocês treinam isso ou é talento natural dos dois?"]
      ],
      escolhas: [
        { texto: "Perguntar por Helena, com calma", para: "c4-jantar-pergunta-helena", custo:0 },
        { texto: "Perguntar pela escritura das terras comunais", para: "c4-jantar-pergunta-escritura", custo:2 },
        { texto: "Falar da tempestade e da vila isolada", para: "c4-jantar-pergunta-tempestade", custo:1 }
      ]
    },
    "c4-jantar-pergunta-helena": {
      cena: "cena-6",
      falas: [
        ["p1", "Vamos ao ponto que nos trouxe aqui: Helena. Na vila, falam dela como de uma morta sem túmulo certo e de uma história que ninguém conta inteira."],
        ["n", "A colher de Lúcia para no ar por um segundo. Caio, ao contrário, continua comendo, mas mastiga devagar demais para quem quer parecer indiferente."],
        ["npc6", "Helena foi uma dor que esta família aprendeu a carregar em silêncio. Transformar dor em investigação não a traz de volta, nem consola quem ficou."],
        ["p2", "Silêncio também não consola, dona Lúcia. E, pelo que vimos, o silêncio de vocês protegeu muita coisa além da dor: protegeu terras, nomes e decisões."]
      ],
      escolhas: [
        { texto: "Deixar Caio reagir à acusação", para: "c4-caio-provoca", custo:0 },
        { texto: "Observar Lúcia retomar o controle da mesa", para: "c4-lucia-controla", custo:1 }
      ]
    },
    "c4-jantar-pergunta-escritura": {
      cena: "cena-6",
      falas: [
        ["p2", "A escritura das terras comunais mudou de mãos numa época em que muita gente da vila não sabia ler o que assinava. A família guarda a sua versão desse papel?"],
        ["npc7", "Todo papel antigo vira suspeita quando alguém quer reescrever a história. Meu bisavô comprou, registrou e pagou impostos. O resto é ressentimento com carimbo."],
        ["n", "Lúcia toca o guardanapo nos lábios, um gesto pequeno e preciso, e Caio entende o recado: falou mais alto do que a avó considerava elegante."],
        ["npc6", "Documentos se discutem em cartório, não à mesa. Mas entendo a curiosidade. Terras despertam paixões que nem o sangue consegue acalmar."]
      ],
      escolhas: [
        { texto: "Insistir, olhando para Lúcia", para: "c4-lucia-controla", custo:2 },
        { texto: "Responder a Caio sobre ressentimento", para: "c4-caio-provoca", custo:1 }
      ]
    },
    "c4-jantar-pergunta-tempestade": {
      cena: "cena-6",
      falas: [
        ["p1", "Com a estrada cortada e o rio subindo, Santa Bruma fica entregue a si mesma. É nessas noites que os segredos antigos costumam procurar uma porta."],
        ["npc6", "Tempestades sempre assustaram esta vila. Quando eu era menina, fechávamos as janelas e rezávamos para o telhado aguentar. Hoje, rezamos para outras coisas."],
        ["n", "Um relâmpago ilumina o jardim e, por um instante, a fonte sem água parece cheia de figuras. Quando a luz volta, Caio está olhando para a janela, não para a mesa."],
        ["p2", "Você espera alguém, Caio? Ou teme que alguém chegue aproveitando a chuva, quando ninguém na rua pode testemunhar uma visita?"]
      ],
      escolhas: [
        { texto: "Sustentar o silêncio depois da pergunta", para: "c4-jantar-silencio", custo:0 },
        { texto: "Deixar Lúcia mudar de assunto", para: "c4-lucia-controla", custo:1 }
      ]
    },
    "c4-jantar-silencio": {
      cena: "cena-6",
      falas: [
        ["n", "O silêncio se instala entre os pratos, quebrado apenas pela chuva e pelo relógio do saguão, que parece contar os segundos para todos os presentes."],
        ["n", "Lúcia come pouco. Caio bebe água em goles curtos. Vocês percebem que nenhum dos dois pergunta o que já descobriram, como se temessem ouvir a resposta em voz alta."],
        ["p2", "Engraçado: convidaram a gente para jantar, mas ninguém pergunta o que viemos fazer em Santa Bruma. Ou já sabem, ou preferem não saber oficialmente."],
        ["npc7", "Oficialmente, vocês são visitas. Extraoficialmente, são o assunto de cada cozinha da vila desde que chegaram. Satisfeitos com a fama?"]
      ],
      escolhas: [
        { texto: "Provocar Caio a dizer o que realmente pensa", para: "c4-caio-provoca", custo:0 },
        { texto: "Aceitar a sobremesa e baixar a tensão", para: "c4-sobremesa", custo:1 }
      ]
    },
    "c4-caio-provoca": {
      cena: "cena-6",
      falas: [
        ["npc7", "Querem a verdade? A verdade é que Helena fez escolhas, a família fez escolhas, e a vila inteira fez escolhas. Agora vocês chegam e querem um culpado só."],
        ["p1", "Não procuramos um culpado de encomenda, Caio. Procuramos o que foi escondido. Se a família não escondeu nada, este jantar deveria ser bem mais simples."],
        ["n", "Caio empurra o prato alguns centímetros, como quem afasta uma acusação. Os olhos dele vão até a porta do corredor, depois voltam, rápidos demais."],
        ["npc7", "Simples é palavra de quem não herdou nada além de perguntas. Vocês vão embora quando a estrada abrir. Nós ficamos com o que sobrar da conversa."]
      ],
      escolhas: [
        { texto: "Responder sem elevar a voz", para: "c4-responder-caio", custo:0 },
        { texto: "Deixar Lúcia intervir", para: "c4-lucia-controla", custo:1 }
      ]
    },
    "c4-responder-caio": {
      cena: "cena-6",
      falas: [
        ["p2", "Quem fica também merece saber a verdade, Caio. Inclusive você. Ou prefere herdar uma casa cheia de portas que ninguém da família pode abrir?"],
        ["n", "A frase acerta algum lugar. Caio baixa os olhos para as próprias mãos e, por um instante, parece mais novo, quase o menino dos retratos do saguão."],
        ["npc7", "Há portas que eu nunca abri nesta casa. Cresci achando que era respeito. Ultimamente, começo a achar que era medo disfarçado de tradição."],
        ["n", "Lúcia endireita a postura na cadeira. A confissão do neto não estava no roteiro, e todos à mesa percebem que o jantar mudou de rumo."]
      ],
      escolhas: [
        { texto: "Ouvir o que Lúcia dirá em seguida", para: "c4-lucia-controla", custo:1 },
        { texto: "Dar espaço a Caio com a sobremesa", para: "c4-sobremesa", custo:1 }
      ]
    },
    "c4-lucia-controla": {
      cena: "cena-6",
      falas: [
        ["npc6", "Basta. À mesa, falamos como família e como anfitriões, não como adversários. Se há perguntas sérias, elas merecem um lugar mais adequado do que entre pratos."],
        ["p1", "Concordo, dona Lúcia. Depois do jantar, então. A senhora escolhe a sala; nós levamos as perguntas. E Caio pode ficar, se quiser ouvir tudo."],
        ["n", "Lúcia sustenta o olhar por um tempo longo, calculando custos que não aparecem em nenhum papel. Depois, assente uma única vez, quase imperceptível."],
        ["npc6", "Depois do jantar. Mas antes, comam. Uma conversa difícil não precisa começar com a barriga vazia nem terminar com a casa em guerra."]
      ],
      escolhas: [
        { texto: "Aceitar e passar à sobremesa", para: "c4-sobremesa", custo:1 },
        { texto: "Pedir licença para respirar no corredor", para: "c4-pedir-licenca", custo:0 }
      ]
    },
    "c4-sobremesa": {
      cena: "cena-6",
      falas: [
        ["n", "A sobremesa é doce de frutas com queijo, servido sem cerimônia. O gesto simples quebra parte da tensão e, por alguns minutos, a casa parece apenas uma casa."],
        ["npc6", "Com a estrada fechada, não faz sentido voltarem à pousada no escuro. Há quartos prontos no andar de cima, se quiserem passar a noite aqui."],
        ["n", "O convite paira sobre a mesa com peso duplo: hospitalidade e vigilância. Dormir sob o teto dos Vasconcellos significa estar perto das respostas e das armadilhas."],
        ["p2", "É generoso da sua parte, dona Lúcia. E também muito conveniente para quem quer saber onde estaremos durante a noite. Vamos pensar com carinho."]
      ],
      escolhas: [
        { texto: "Aceitar ficar e conhecer os quartos depois", para: "c4-convite-pernoite", custo:1 },
        { texto: "Pedir licença para circular um pouco", para: "c4-pedir-licenca", custo:1 }
      ]
    },
    "c4-pedir-licenca": {
      cena: "cena-6",
      falas: [
        ["p1", "Com licença. A chuva, o vinho e a conversa pedem um pouco de ar. Prometemos não nos perder nos corredores da casa grande."],
        ["npc7", "Perder-se aqui é fácil. Encontrar o caminho de volta é que costuma dar trabalho. Se ouvirem uma porta bater, provavelmente foi o vento. Provavelmente."],
        ["n", "Lúcia não protesta, mas registra a saída com os olhos. Nesta casa, cada movimento é notado, mesmo quando fingem que ninguém está prestando atenção."],
        ["p2", "Então vamos devagar, {p1}. Corredor, salão, e cada porta que estiver aberta por descuido ou por convite silencioso de alguém."]
      ],
      escolhas: [
        { texto: "Explorar o corredor principal", para: "c4-hub-corredor", custo:1 },
        { texto: "Voltar ao salão para conversar a sós", para: "c4-salao-interrogatorios", custo:1 }
      ]
    },
    "c4-convite-pernoite": {
      cena: "cena-6",
      falas: [
        ["npc6", "Então está decidido: ficam. Mandarei preparar toalhas e deixar uma garrafa de água em cada quarto. A casa é antiga, mas sabe receber quem não a desafia."],
        ["p2", "Receber e observar, pelo visto. Agradecemos, dona Lúcia. Dormir aqui nos poupa da estrada e talvez nos aproxime do que a vila não conta."],
        ["n", "Caio recolhe os copos com um cuidado exagerado, como se cada objeto quebrado pudesse virar prova contra alguém. O trovão seguinte apaga o som dos passos dele."],
        ["p1", "Antes de dormir, ainda temos a conversa prometida. E, se a casa permitir, um passeio pelos corredores para entender onde estamos pisando."]
      ],
      escolhas: [
        { texto: "Ir ao corredor e mapear a casa", para: "c4-hub-corredor", custo:0 },
        { texto: "Ir ao salão para as conversas a sós", para: "c4-salao-interrogatorios", custo:0 }
      ]
    },
    "c4-salao-interrogatorios": {
      cena: "cena-6",
      falas: [
        ["n", "O salão tem poltronas gastas, uma lareira apagada e cheiro de livros que ninguém abre há anos. É o lugar onde a família recebe visitas e administra silêncios."],
        ["n", "Lúcia e Caio aguardam em pontos opostos da sala, como peças de um tabuleiro. Conversar com um de cada vez pode revelar o que juntos eles conseguem esconder."],
        ["p1", "Podemos falar com calma, um de cada vez, sem plateia. Quem tiver algo a dizer sem o outro por perto, esta é a hora de dizer."],
        ["p2", "E quando a conversa oficial terminar, ainda teremos os corredores. Nesta casa, as paredes parecem guardar mais memória do que as pessoas."]
      ],
      escolhas: [
        { texto: "Conversar a sós com Lúcia", para: "c4-interroga-lucia", custo:1, flag:"visitou-interroga-lucia", semFlag:"visitou-interroga-lucia" },
        { texto: "Conversar a sós com Caio", para: "c4-interroga-caio", custo:1, flag:"visitou-interroga-caio", semFlag:"visitou-interroga-caio" },
        { texto: "Explorar os corredores da mansão", para: "c4-hub-corredor", custo:0 },
        { texto: "Ouvir a proposta que Lúcia quer fazer", para: "c4-proposta-inicio", custo:1, flag: "ouviu-proposta", semFlag: "ouviu-proposta" }
      ]
    }
    ,
    "c4-interroga-lucia": {
      cena: "cena-6",
      falas: [
        ["n", "Lúcia senta-se junto à janela, onde a chuva desenha rios no vidro. De perto, as mãos dela tremem levemente, embora a voz permaneça firme e bem colocada."],
        ["p1", "Dona Lúcia, sem a mesa entre nós: o que a senhora sabe sobre o destino de Helena que a vila inteira parece saber apenas pela metade?"],
        ["npc6", "Sei que uma família pode amar alguém e, ainda assim, falhar com essa pessoa. Sei que arrependimento não corrige papel assinado nem devolve anos perdidos."],
        ["p2", "Isso é confissão ou filosofia? Porque filosofia a gente encontra em qualquer livro da biblioteca. Confissão, só a senhora pode fazer por esta família."]
      ],
      escolhas: [
        { texto: "Mostrar a foto antiga e pedir explicação", para: "c4-interroga-lucia-foto", custo:2, exigePista: "foto" },
        { texto: "Perguntar pelas decisões da família", para: "c4-interroga-lucia-familia", custo:1 },
        { texto: "Encerrar e voltar ao salão", para: "c4-salao-interrogatorios", custo:0 }
      ]
    },
    "c4-interroga-lucia-foto": {
      cena: "cena-6",
      falas: [
        ["n", "Ao ver a foto, Lúcia leva a mão ao peito num gesto que não consegue disfarçar. Os olhos dela percorrem os rostos como quem procura um erro de impressão."],
        ["npc6", "Onde conseguiram isso? Esta foto deveria estar guardada. Há coisas que uma família recolhe não por vergonha, mas para sobreviver ao próprio passado."],
        ["p1", "Guardada de quem, dona Lúcia? Da vila, da justiça ou de Caio? Porque ele parece ter crescido sem saber metade do que esta imagem mostra."],
        ["npc6", "Caio cresceu protegido. Se isso foi um erro, foi um erro de amor, e amor, nesta casa, sempre cobrou um preço alto demais de todos nós."]
      ],
      escolhas: [
        { texto: "Pressionar sobre o que a foto prova", para: "c4-interroga-lucia-familia", custo:2 },
        { texto: "Voltar ao salão com a reação dela guardada", para: "c4-salao-interrogatorios", custo:1 }
      ]
    },
    "c4-interroga-lucia-familia": {
      cena: "cena-6",
      falas: [
        ["p2", "Quem decidiu o que seria contado sobre Helena? A senhora, o seu marido, ou a família inteira reunida em volta de uma mesa como a de hoje?"],
        ["npc6", "Decisões de família raramente têm um autor só. Têm medo, têm pressa, têm gente boa fazendo a coisa errada e chamando isso de proteção."],
        ["n", "Ela olha para a porta fechada, como se Caio pudesse ouvir do outro lado. Talvez possa. Nesta casa, as portas parecem feitas para escutar."],
        ["npc6", "Se querem ajudar Santa Bruma, pensem no que acontece depois da verdade. Verdade sem cuidado também destrói, e destrói justamente quem menos tem culpa."]
      ],
      escolhas: [
        { texto: "Voltar ao salão", para: "c4-salao-interrogatorios", custo:0 },
        { texto: "Sair para explorar os corredores", para: "c4-hub-corredor", custo:0 }
      ]
    },
    "c4-interroga-caio": {
      cena: "cena-6",
      falas: [
        ["n", "Caio espera junto à lareira apagada, girando um copo vazio entre os dedos. Sem a avó por perto, a provocação dele perde força e vira cansaço."],
        ["p2", "Agora sem plateia, Caio: o que você sabe de verdade, e o que apenas repetiu a vida inteira porque foi isso que te ensinaram a dizer?"],
        ["npc7", "Sei que Helena é um nome que muda o clima de qualquer cômodo. Sei que minha avó chora em datas que ninguém comemora. O resto são pedaços."],
        ["p1", "Pedaços também montam um desenho, se a gente tiver paciência. Conta os seus, mesmo os que parecem pequenos ou vergonhosos para a família."]
      ],
      escolhas: [
        { texto: "Mostrar o medalhão e observar a reação", para: "c4-interroga-caio-medalhao", custo:2, exigePista: "medalhao" },
        { texto: "Perguntar pela noite em que tudo mudou", para: "c4-interroga-caio-noite", custo:1 },
        { texto: "Encerrar e voltar ao salão", para: "c4-salao-interrogatorios", custo:0 }
      ]
    },
    "c4-interroga-caio-medalhao": {
      cena: "cena-6",
      falas: [
        ["n", "Caio pega o medalhão com a ponta dos dedos, como se o metal pudesse queimar. Ele reconhece a peça antes de admitir, e o rosto dele entrega o reconhecimento."],
        ["npc7", "Isso era dela. Minha avó guardava um igual numa gaveta que eu não podia abrir. Um dia, o dela sumiu, e ninguém explicou para onde tinha ido."],
        ["p2", "Então há mais de um medalhão, ou o mesmo objeto viajou por mãos que a família preferiu não registrar. Nos dois casos, a história oficial tem um buraco."],
        ["npc7", "Vocês não entendem: se isso apareceu agora, alguém quis que aparecesse. Nesta vila, até uma pista pode ser uma armadilha bem colocada."]
      ],
      escolhas: [
        { texto: "Perguntar quem poderia plantar uma pista", para: "c4-interroga-caio-noite", custo:2 },
        { texto: "Voltar ao salão", para: "c4-salao-interrogatorios", custo:1 }
      ]
    },
    "c4-interroga-caio-noite": {
      cena: "cena-6",
      falas: [
        ["p1", "O que te contaram sobre a noite em que Helena desapareceu da vida da vila? Conta com as palavras que ouviu, não com as que decorou."],
        ["npc7", "Que houve uma briga, que ela foi embora por vontade própria e que a família sofreu em silêncio. Sempre as mesmas três frases, na mesma ordem."],
        ["n", "Ele ri sem humor e olha para o teto, onde um lustre balança quase nada com o vento que entra por alguma fresta antiga da casa."],
        ["npc7", "Frase repetida demais vira oração, e oração a gente não questiona. Talvez seja por isso que vocês me irritam: vocês questionam tudo."]
      ],
      escolhas: [
        { texto: "Voltar ao salão", para: "c4-salao-interrogatorios", custo:0 },
        { texto: "Explorar os corredores antes que a noite avance", para: "c4-hub-corredor", custo:1 }
      ]
    },
    "c4-hub-corredor": {
      cena: "cena-6",
      falas: [
        ["n", "O corredor principal divide a casa em duas alas e guarda o cheiro de cera, chuva e madeira velha. Luminárias fracas marcam portas que parecem iguais, mas não são."],
        ["n", "De um lado, a ala leste concentra biblioteca, escritório e sala de música. Do outro, a ala oeste leva a quartos, cozinha e à varanda sobre o jardim."],
        ["p2", "Temos tempo, mas não infinito. Cada cômodo visitado é uma chance de entender a casa; cada porta errada é uma chance de sermos notados."],
        ["p1", "Então escolhemos com calma e voltamos sempre a este ponto. Se alguém perguntar, estamos apenas procurando o banheiro com muita dedicação."],
        ["n", "Um relógio distante marca a hora, e o som atravessa as portas fechadas como um aviso de que a noite, mesmo longa, não será infinita para ninguém."]
      ],
      escolhas: [
        { texto: "Seguir para a ala leste", para: "c4-hub-leste", custo:1, flag:"visitou-ala-leste", semFlag:"visitou-ala-leste" },
        { texto: "Seguir para a ala oeste", para: "c4-hub-oeste", custo:1, flag:"visitou-ala-oeste", semFlag:"visitou-ala-oeste" },
        { texto: "Voltar ao salão de conversas", para: "c4-salao-interrogatorios", custo:0 },
        { texto: "Reagir ao barulho que vem do fundo da casa", para: "c4-apagao", custo:1, exigeFlag: "ouviu-proposta" }
      ]
    },
    "c4-hub-leste": {
      cena: "cena-6",
      falas: [
        ["n", "A ala leste é mais silenciosa e mais fria. O tapete abafa os passos, e as portas têm maçanetas de latão polidas pelo uso de gerações inteiras."],
        ["n", "Atrás de uma porta, livros. Atrás de outra, um piano. A terceira, a do escritório, está fechada com um cuidado que as outras não receberam."],
        ["p1", "Biblioteca para entender a família, música para entender o que ela sentia, escritório para entender o que ela escondia. A ordem pode importar."],
        ["p2", "E o risco também. Começamos pelo que está aberto e deixamos o que está trancado para quando soubermos exatamente o que procurar."]
      ],
      escolhas: [
        { texto: "Entrar na biblioteca", para: "c4-biblioteca", custo:1, flag: "visitou-biblioteca", semFlag: "visitou-biblioteca" },
        { texto: "Aproximar-se da porta do escritório", para: "c4-escritorio-porta", custo:1, semFlag: "visitou-escritorio" },
        { texto: "Entrar na sala de música", para: "c4-sala-musica", custo:1, flag: "visitou-musica", semFlag: "visitou-musica" },
        { texto: "Voltar ao corredor principal", para: "c4-hub-corredor", custo:1 }
      ]
    },
    "c4-biblioteca": {
      cena: "cena-6",
      falas: [
        ["n", "A biblioteca cheira a papel, couro e poeira antiga. Estantes até o teto guardam romances, livros de direito, álbuns de família e volumes que ninguém folheia há décadas."],
        ["n", "Numa prateleira baixa, os livros estão alinhados com perfeição, exceto um, empurrado para dentro como se tivesse sido recolocado às pressas por mãos nervosas."],
        ["p2", "Aqui a família guarda a versão encadernada de si mesma. Mas livro fora do lugar, em casa tão arrumada, costuma ser um recado involuntário."],
        ["p1", "Vamos olhar sem desarrumar demais. Se Lúcia entrar, somos apenas visitas cultas admirando lombadas e fugindo da chuva."]
      ],
      escolhas: [
        { texto: "Puxar o livro fora do lugar", para: "c4-biblioteca-livro", custo:1 },
        { texto: "Voltar à ala leste", para: "c4-hub-leste", custo:1 }
      ]
    },
    "c4-biblioteca-livro": {
      cena: "cena-6",
      falas: [
        ["n", "O livro é um tratado de terras e heranças, pesado e cheio de anotações a lápis nas margens. Alguém estudou aquelas páginas com urgência e com raiva."],
        ["n", "Entre as folhas, marcas de dedos empoeirados e um fio de cabelo claro contam uma visita recente, feita por quem conhecia exatamente a prateleira certa."],
        ["p1", "Alguém da casa andou pesquisando direitos sobre terras comunais. Ou para se defender, ou para descobrir quanto tempo uma mentira antiga ainda se sustenta."],
        ["p2", "Não levamos o livro, mas levamos a certeza: a família não está tão segura da própria versão quanto finge à mesa do jantar."]
      ],
      escolhas: [
        { texto: "Recolocar o livro e voltar à ala leste", para: "c4-hub-leste", custo:0 },
        { texto: "Voltar ao corredor principal", para: "c4-hub-corredor", custo:1 }
      ]
    },
    "c4-sala-musica": {
      cena: "cena-6",
      falas: [
        ["n", "A sala de música guarda um piano de cauda coberto por um pano bordado, partituras amareladas e cadeiras alinhadas para um público que não vem há muito tempo."],
        ["n", "Na tampa do piano, marcas circulares de copos antigos desenham constelações de festas passadas, quando a casa ainda sabia celebrar sem medo."],
        ["p2", "Alguém tocava aqui para a família inteira. Dá para imaginar Helena nesta sala, antes de virar nome proibido em conversa de jantar."],
        ["p1", "E dá para imaginar o silêncio depois. Casas não param de fazer música por acaso; param quando a música começa a lembrar demais."]
      ],
      escolhas: [
        { texto: "Levantar o pano e olhar as teclas", para: "c4-sala-musica-piano", custo:1 },
        { texto: "Voltar à ala leste", para: "c4-hub-leste", custo:0 }
      ]
    },
    "c4-sala-musica-piano": {
      cena: "cena-6",
      falas: [
        ["n", "As teclas estão limpas, afinadas pelo cuidado de quem ainda manda regular o instrumento mesmo sem tocar. Uma nota grave soa quando a tampa se fecha, sozinha."],
        ["n", "Sobre a estante de partituras, uma canção de ninho antiga traz uma dedicatória apagada a borracha, mas ainda legível contra a luz da luminária."],
        ["p1", "Apagaram o nome, mas não a música. É o resumo desta família: tentam riscar a pessoa e acabam preservando justamente o que ela deixou."],
        ["p2", "Guardamos isso também. Cada cômodo desta casa parece dizer a mesma frase com palavras diferentes: alguém foi apagado daqui."]
      ],
      escolhas: [
        { texto: "Voltar à ala leste", para: "c4-hub-leste", custo:0 },
        { texto: "Voltar ao corredor principal", para: "c4-hub-corredor", custo:1 }
      ]
    }
    ,
    "c4-escritorio-porta": {
      cena: "cena-6",
      falas: [
        ["n", "A porta do escritório é mais pesada que as outras e tem uma fechadura nova numa madeira antiga, sinal de que a preocupação com este cômodo é recente."],
        ["n", "Por baixo da porta, uma faixa de luz escapa e morre no tapete. Alguém deixou uma luminária acesa lá dentro, ou saiu há tão pouco que a luz ficou."],
        ["p2", "Entrar aqui já não é passeio de visita, {p1}. É invasão, com todas as consequências que Lúcia puder inventar se nos pegar lá dentro."],
        ["p1", "Eu sei. Mas é também onde uma família como esta guarda o que não mostra no salão. Decidimos juntos: risco calculado ou prudência completa."]
      ],
      escolhas: [
        { texto: "Entrar no escritório com todo o cuidado", para: "c4-escritorio-dentro", custo:2, flag: "visitou-escritorio" },
        { texto: "Recuar e voltar à ala leste", para: "c4-hub-leste", custo:1 }
      ]
    },
    "c4-escritorio-dentro": {
      cena: "cena-6",
      falas: [
        ["n", "O escritório cheira a charuto antigo, tinta e papel guardado. Uma mesa enorme domina o centro, cercada por arquivos de metal e retratos virados para a parede."],
        ["n", "A luminária acesa ilumina apenas metade da mesa, deixando o resto em sombra. É luz suficiente para trabalhar e pouca demais para quem entra sem convite."],
        ["p1", "Rápido e sem barulho. Gavetas primeiro, mesa depois, e nada fora do lugar quando sairmos. Se houver um cofre, ele decide o resto da noite."],
        ["p2", "E se ouvirem a gente, a desculpa do banheiro morre aqui. Então, por favor, nada de tropeçar em tapete de família centenária."]
      ],
      escolhas: [
        { texto: "Examinar as gavetas da mesa", para: "c4-escritorio-gaveta", custo:1 },
        { texto: "Examinar os papéis sobre a mesa", para: "c4-escritorio-mesa", custo:1 },
        { texto: "Sair antes de serem notados", para: "c4-hub-leste", custo:1 }
      ]
    },
    "c4-escritorio-gaveta": {
      cena: "cena-6",
      falas: [
        ["n", "A primeira gaveta guarda contas, selos e cartas comerciais sem importância. A segunda está trancada, mas a madeira cede um milímetro quando a chuva faz a casa estalar."],
        ["n", "Na terceira, sob um maço de envelopes amarrados com barbante, uma chave pequena e pesada repousa sobre um lenço dobrado, como um objeto de cerimônia."],
        ["p2", "Chave guardada com esse cuidado não abre porta de despensa. Abre cofre, arquivo ou alguma caixa que a família não quer ver aberta por engano."],
        ["p1", "Se pegarmos, ganhamos uma possibilidade e um problema: quando derem falta, saberão que alguém esteve aqui. Se deixarmos, talvez nunca saibamos."]
      ],
      escolhas: [
        { texto: "Pegar a chave pequena e pesada", para: "c4-escritorio-chave", custo:1, pista: "chave" },
        { texto: "Deixar a chave e olhar a mesa", para: "c4-escritorio-mesa", custo:1 }
      ]
    },
    "c4-escritorio-chave": {
      cena: "cena-6",
      falas: [
        ["n", "A chave pesa na palma da mão, fria e precisa. Na cabeça dela, um desenho gravado combina com o brasão discreto dos móveis mais antigos da casa."],
        ["n", "Atrás de um quadro de paisagem, a parede tem uma sombra retangular diferente, e o quadro está torto por um dedo, como se tivesse sido movido recentemente."],
        ["p1", "Ali. Cofre embutido, provavelmente. Se a chave for dele, o que estiver dentro foi guardado para não ser encontrado por gente como nós."],
        ["p2", "Ou foi guardado para ser encontrado exatamente por gente como nós, no momento errado. Ainda assim, {p1}, acho que precisamos abrir."]
      ],
      escolhas: [
        { texto: "Abrir o cofre atrás do quadro", para: "c4-escritorio-cofre", custo:1, exigePista: "chave" },
        { texto: "Guardar a chave e sair do escritório", para: "c4-escritorio-quase-pego", custo:2 },
        { texto: "Voltar à ala leste com a chave no bolso", para: "c4-hub-leste", custo:2 }
      ]
    },
    "c4-escritorio-mesa": {
      cena: "cena-6",
      falas: [
        ["n", "Sobre a mesa, correspondências recentes dividem espaço com uma lista de nomes da vila, alguns riscados, outros circulados com caneta vermelha e letra apressada."],
        ["n", "Ao lado, um bloco de anotações traz valores, datas e uma frase sublinhada duas vezes, escrita com a firmeza de quem ensaia uma decisão difícil."],
        ["p2", "Estão calculando quanto custa calar cada pessoa, ou quanto custa convencer cada pessoa. Nesta família, as duas contas parecem andar juntas."],
        ["p1", "Não tocamos em nada, mas memorizamos os nomes circulados. Amanhã, essas pessoas podem ser testemunhas, aliadas ou vítimas do próximo acordo."]
      ],
      escolhas: [
        { texto: "Voltar às gavetas da mesa", para: "c4-escritorio-gaveta", custo:1 },
        { texto: "Sair depressa, antes que alguém venha", para: "c4-escritorio-quase-pego", custo:2 }
      ]
    },
    "c4-escritorio-cofre": {
      cena: "cena-6",
      falas: [
        ["n", "A chave gira com um clique macio, quase decepcionante para tanto segredo. Dentro do cofre, não há joias nem dinheiro: apenas envelopes, um caderno fino e uma carta."],
        ["n", "A carta está dobrada com cuidado e traz, na frente, um nome escrito à mão com tinta já desbotada. O papel treme levemente com o vento da janela mal fechada."],
        ["p1", "Não é uma carta qualquer. É daquelas que se guarda em cofre porque destruí-la seria um crime contra a própria memória, e mostrá-la, um risco."],
        ["p2", "Ler aqui dentro é perigoso, levar é mais perigoso ainda, e deixar é impensável depois de chegarmos até este ponto da noite."]
      ],
      escolhas: [
        { texto: "Pegar a carta guardada no cofre", para: "c4-escritorio-carta", custo:1, pista: "carta" },
        { texto: "Fechar o cofre sem levar nada", para: "c4-escritorio-quase-pego", custo:2 }
      ]
    },
    "c4-escritorio-carta": {
      cena: "cena-6",
      falas: [
        ["n", "Vocês leem apenas o começo, o suficiente para o coração acelerar: palavras de despedida, de medo e de uma verdade que não cabia mais dentro daquela casa."],
        ["n", "Não há tempo para o resto. No corredor, passos se aproximam e param diante da porta, e a maçaneta gira um milímetro antes de voltar ao lugar."],
        ["p2", "Agora, {p1}. Carta guardada, cofre fechado, quadro no lugar. Se nos pegarem aqui, que seja sem prova nas mãos e sem pânico no rosto."],
        ["p1", "O que li já muda tudo, mesmo sem o final. Quem escreveu isto sabia que a versão oficial era uma mentira e quis deixar um rastro."],
        ["n", "Vocês fecham o cofre com as mãos ainda trêmulas, conscientes de que certas verdades, depois de tocadas, não voltam a caber no silêncio de onde saíram."]
      ],
      escolhas: [
        { texto: "Esconder-se até os passos se afastarem", para: "c4-escritorio-quase-pego", custo:1 },
        { texto: "Sair de mansinho para a ala leste", para: "c4-hub-leste", custo:2 }
      ]
    },
    "c4-escritorio-quase-pego": {
      cena: "cena-6",
      falas: [
        ["n", "A porta do corredor range. Uma sombra passa pela fresta de luz, hesita, e uma voz murmura algo sobre a chuva ter entrado por alguma janela aberta."],
        ["n", "Vocês prendem a respiração entre a estante e a cortina pesada, enquanto o relógio do saguão marca segundos que parecem marteladas na madeira."],
        ["p1", "Se a porta abrir, falamos a verdade pela metade: procurávamos um lugar silencioso para conversar. Mentira inteira, nesta casa, cheira de longe."],
        ["p2", "E se for Caio, talvez ele prefira fingir que não viu. Se for Lúcia, prepare-se para a conversa mais educada e mais perigosa da noite."]
      ],
      escolhas: [
        { texto: "Esperar escondidos até o corredor esvaziar", para: "c4-escritorio-esconder", custo:1 },
        { texto: "Sair de uma vez e enfrentar quem estiver lá", para: "c4-escritorio-fuga", custo:2 }
      ]
    },
    "c4-escritorio-esconder": {
      cena: "cena-6",
      falas: [
        ["n", "Os passos se afastam em direção à cozinha, e a casa volta ao seu ruído de chuva e madeira. Vocês saem do esconderijo com as pernas dormentes e a cabeça cheia."],
        ["n", "Antes de deixar o escritório, conferem gavetas, quadro e luminária. Tudo no lugar, exceto o que agora carregam na memória e, talvez, no bolso."],
        ["p2", "Nunca mais reclamo de jantar chato. Este aqui rendeu mais do que muita investigação feita com mandado, viatura e café ruim."],
        ["p1", "Rendeu e custou. A partir de agora, cada sorriso de Lúcia vai parecer uma pergunta: quanto ela sabe sobre o que acabamos de fazer?"]
      ],
      escolhas: [
        { texto: "Voltar à ala leste", para: "c4-hub-leste", custo:1 },
        { texto: "Voltar ao corredor principal", para: "c4-hub-corredor", custo:0 }
      ]
    },
    "c4-escritorio-fuga": {
      cena: "cena-6",
      falas: [
        ["n", "Vocês saem do escritório com a naturalidade ensaiada de quem apenas errou uma porta. No corredor, ninguém: apenas o eco dos próprios passos e a chuva lá fora."],
        ["n", "Atrás de vocês, a porta se fecha com um clique que parece alto demais. Se alguém ouviu, preferiu não aparecer, o que também é uma forma de aviso."],
        ["p1", "Fomos vistos ou fomos poupados. Nas duas hipóteses, a noite ficou mais curta: a família vai querer resolver a nossa presença depressa."],
        ["p2", "Então andamos depressa também. Salão, proposta, decisão. E nada de parecer culpados quando Lúcia olhar para a gente de novo."]
      ],
      escolhas: [
        { texto: "Voltar ao corredor principal", para: "c4-hub-corredor", custo:0 },
        { texto: "Ir direto ao salão de conversas", para: "c4-salao-interrogatorios", custo:1 }
      ]
    },
    "c4-hub-oeste": {
      cena: "cena-6",
      falas: [
        ["n", "A ala oeste tem cheiro de roupa guardada, tempero e chuva entrando por frestas. É a parte viva da casa, onde o passado dorme em quartos fechados."],
        ["n", "Uma porta leva ao quarto que foi de Helena, outra à cozinha ainda morna, e o fundo do corredor termina numa varanda voltada para o jardim escuro."],
        ["p2", "Aqui a casa respira diferente. Menos retrato, menos brasão, mais vida real: panela, cama, janela e tudo o que a família não mostra em jantar."],
        ["p1", "É onde os segredos descansam quando cansam de ser documentos. Vamos com respeito, mas sem fechar os olhos para nada."]
      ],
      escolhas: [
        { texto: "Entrar no quarto que foi de Helena", para: "c4-quarto-helena", custo:1, flag: "visitou-quarto", semFlag: "visitou-quarto" },
        { texto: "Passar pela cozinha da casa", para: "c4-cozinha", custo:1, flag: "visitou-cozinha", semFlag: "visitou-cozinha" },
        { texto: "Ir até a varanda sobre o jardim", para: "c4-varanda", custo:1, flag: "visitou-varanda", semFlag: "visitou-varanda" },
        { texto: "Voltar ao corredor principal", para: "c4-hub-corredor", custo:1 }
      ]
    }
    ,
    "c4-quarto-helena": {
      cena: "cena-6",
      falas: [
        ["n", "O quarto está arrumado como um museu particular: cama feita, livros alinhados, uma escova sobre a cômoda e cortinas fechadas contra a tempestade e contra o tempo."],
        ["n", "Nada aqui parece abandonado às pressas. Parece, isto sim, preservado por alguém que não conseguiu decidir se aquilo era luto, culpa ou esperança."],
        ["p2", "Não mexeram em quase nada. Quem preserva um quarto assim não acredita inteiramente na própria história de que a pessoa simplesmente foi embora."],
        ["p1", "Ou acredita e se pune todos os dias por isso. Vamos olhar o armário, com cuidado, e sair antes que a emoção vire descuido."],
        ["n", "Na parede, uma fotografia virada para baixo sobre a cômoda espera há anos por uma mão corajosa, mas esta noite já tem coragem suficiente para vocês."]
      ],
      escolhas: [
        { texto: "Abrir o armário com cuidado", para: "c4-quarto-helena-armario", custo:1 },
        { texto: "Voltar à ala oeste", para: "c4-hub-oeste", custo:1 }
      ]
    },
    "c4-quarto-helena-armario": {
      cena: "cena-6",
      falas: [
        ["n", "No armário, vestidos protegidos por capas dividem espaço com caixas etiquetadas à mão. Numa delas, fitas, cartas de aniversário e um par de luvas ainda dobrado."],
        ["n", "Falta justamente o que uma pessoa levaria numa fuga planejada: documentos, dinheiro, objetos de valor sentimental fácil de carregar numa bolsa."],
        ["p1", "Quem sai por vontade própria leva o essencial. Quem some de repente deixa o essencial para trás e vira um quarto preservado pela culpa alheia."],
        ["p2", "Isso não prova tudo, mas desmonta a frase repetida de Caio. Helena não fez as malas com calma, digam o que disserem à mesa."]
      ],
      escolhas: [
        { texto: "Fechar o armário e voltar à ala oeste", para: "c4-hub-oeste", custo:1 },
        { texto: "Voltar ao corredor principal", para: "c4-hub-corredor", custo:1 }
      ]
    },
    "c4-cozinha": {
      cena: "cena-6",
      falas: [
        ["n", "A cozinha ainda guarda o calor do fogão e o cheiro do jantar. Panelas lavadas, panos estendidos e uma chaleira sobre a boca apagada contam uma rotina antiga."],
        ["n", "Num quadro de recados, listas de compras e horários se misturam a um bilhete sem assinatura, escrito com letra firme e nenhuma pressa aparente."],
        ["p2", "Cozinha é o arquivo informal de qualquer casa grande. Quem trabalha aqui ouve tudo, vê tudo e aprende a esquecer em voz alta."],
        ["p1", "E quem manda na cozinha manda nos horários, nas visitas e nas desculpas. Vamos ver a despensa antes que alguém venha buscar água."]
      ],
      escolhas: [
        { texto: "Olhar a despensa ao fundo", para: "c4-cozinha-despensa", custo:0 },
        { texto: "Voltar à ala oeste", para: "c4-hub-oeste", custo:1 }
      ]
    },
    "c4-cozinha-despensa": {
      cena: "cena-6",
      falas: [
        ["n", "A despensa tem prateleiras cheias e um estoque maior do que a casa consome, como se a família se preparasse para um cerco, uma festa ou uma longa espera."],
        ["n", "Num canto, caixas de velas, lanternas e pilhas foram separadas recentemente. Alguém nesta casa espera falta de luz e sabe exatamente o que fazer."],
        ["p1", "Preparação demais para uma tempestade comum. Ou Lúcia conhece bem Santa Bruma, ou sabe que esta noite ainda vai piorar antes de amanhecer."],
        ["p2", "Anotado: velas, lanternas e comida para dias. Se a luz cair, a casa grande não fica no escuro por acidente; fica no escuro por escolha."]
      ],
      escolhas: [
        { texto: "Voltar à ala oeste", para: "c4-hub-oeste", custo:0 },
        { texto: "Voltar ao corredor principal", para: "c4-hub-corredor", custo:1 }
      ]
    },
    "c4-varanda": {
      cena: "cena-6",
      falas: [
        ["n", "A varanda se abre para o jardim encharcado e para a vila lá embaixo, onde poucas luzes resistem à chuva como vaga-lumes cansados de nadar."],
        ["n", "O parapeito está molhado, mas um trecho seco, protegido pelo telhado, guarda a marca de alguém que ficou ali por muito tempo olhando a estrada."],
        ["p2", "Daqui se vê quem chega e quem parte. É o lugar perfeito para esperar uma visita proibida ou para vigiar uma fuga que nunca deveria acontecer."],
        ["p1", "E é o lugar onde uma conversa pode ser ouvida pela casa inteira se o vento ajudar. Fala baixo, {p2}, e olha para o jardim comigo."]
      ],
      escolhas: [
        { texto: "Observar a tempestade sobre Santa Bruma", para: "c4-varanda-tempestade", custo:1 },
        { texto: "Voltar à ala oeste", para: "c4-hub-oeste", custo:0 }
      ]
    },
    "c4-varanda-tempestade": {
      cena: "cena-6",
      falas: [
        ["n", "Um relâmpago risca o céu e revela, por um segundo, a torre distante, o rio crescido e as casas da vila apertadas umas contra as outras."],
        ["n", "No jardim abaixo, algo se move entre os canteiros, rápido e baixo, e desaparece antes que vocês possam decidir se era pessoa, animal ou sombra."],
        ["p1", "Viste aquilo? Perto da fonte, no caminho das pegadas que encontramos mais cedo. A casa grande tem mais movimento do que o jantar mostra."],
        ["p2", "Vi o suficiente para não chamar de imaginação. Guardamos o susto e voltamos para dentro, antes que a varanda vire armadilha."]
      ],
      escolhas: [
        { texto: "Voltar à ala oeste, depressa", para: "c4-hub-oeste", custo:1 },
        { texto: "Voltar ao corredor principal", para: "c4-hub-corredor", custo:1 }
      ]
    },
    "c4-proposta-inicio": {
      cena: "cena-6",
      falas: [
        ["n", "Lúcia fecha a porta do salão com um cuidado que transforma a conversa em audiência. Caio fica de pé, atrás da poltrona da avó, como guarda e como refém."],
        ["npc6", "Chega de rodeios. Vocês vieram a Santa Bruma por uma história que a vila conta mal e que a minha família contou pior ainda, por medo."],
        ["p1", "Então conte melhor agora, dona Lúcia. Sem jantar, sem retrato retirado da parede, sem frase decorada. O que a senhora quer de nós?"],
        ["npc6", "Quero propor um acordo. Um acordo justo, generoso e definitivo, para que esta noite termine sem destruir o que resta de todos nós."]
      ],
      escolhas: [
        { texto: "Ouvir os termos do acordo", para: "c4-proposta-termos", custo:1 },
        { texto: "Perguntar primeiro o que ela teme", para: "c4-proposta-pergunta", custo:1 }
      ]
    },
    "c4-proposta-termos": {
      cena: "cena-6",
      falas: [
        ["npc6", "A família reconhece, em documento reservado, parte das reivindicações sobre as terras. Haverá compensação para as famílias antigas e um fundo para a vila."],
        ["npc7", "Em troca, vocês encerram a investigação, entregam o que recolheram e deixam Santa Bruma quando a estrada abrir, sem entrevistas e sem escândalo."],
        ["n", "A proposta é dita com a calma de quem já fez as contas. Dinheiro, terras e silêncio, amarrados num pacote elegante demais para ser inocente."],
        ["p2", "Compensação sem verdade é compra de silêncio com outro nome. E Helena, dona Lúcia? O acordo de vocês inclui dizer o que aconteceu com ela?"]
      ],
      escolhas: [
        { texto: "Levar a proposta à decisão", para: "c4-proposta-decisao", custo:1 },
        { texto: "Sentir a pressão por trás da oferta", para: "c4-proposta-pressao", custo:2 }
      ]
    },
    "c4-proposta-pergunta": {
      cena: "cena-6",
      falas: [
        ["p2", "Antes dos termos, uma pergunta simples: do que a senhora tem medo, dona Lúcia? Da verdade, da justiça ou de Caio descobrir tudo por nós?"],
        ["n", "Caio olha para a avó, surpreso por ser incluído no medo dela. Lúcia, pela primeira vez na noite, demora a encontrar a frase seguinte."],
        ["npc6", "Tenho medo de ver a minha família destruída por erros que não foram só meus. E tenho medo de que, no fim, ninguém saia melhor disso."],
        ["p1", "Medo compreensível não torna acordo justo. Mas ajuda a entender por que a senhora prefere pagar a contar. Vamos ouvir os termos."]
      ],
      escolhas: [
        { texto: "Ouvir os termos do acordo", para: "c4-proposta-termos", custo:0 },
        { texto: "Pressionar sobre o medo dela", para: "c4-proposta-pressao", custo:1 }
      ]
    },
    "c4-proposta-pressao": {
      cena: "cena-6",
      falas: [
        ["npc7", "Vocês falam de verdade como se ela pagasse telhado e remédio. A vila precisa de dinheiro, de estrada, de futuro. Não de um escândalo antigo."],
        ["p1", "A vila precisa das duas coisas, Caio, e uma não deveria custar a outra. Quem oferece futuro em troca de silêncio está vendendo o passado de novo."],
        ["n", "Lúcia levanta a mão e o neto se cala. O gesto é pequeno, mas revela quem ainda manda na casa e quem apenas herdará as consequências."],
        ["npc6", "Pensem bem. A tempestade fecha a estrada hoje; amanhã, outras portas podem se fechar. Nem toda oportunidade de paz volta a bater."]
      ],
      escolhas: [
        { texto: "Ir à decisão sobre o acordo", para: "c4-proposta-decisao", custo:1 },
        { texto: "Recusar a pressão na hora", para: "c4-recusa-acordo", custo:1 }
      ]
    },
    "c4-proposta-decisao": {
      cena: "cena-6",
      falas: [
        ["n", "O salão fica em silêncio, e até a chuva parece diminuir para ouvir a resposta. Sobre a mesa, um envelope fechado aguarda mãos que o aceitem ou o recusem."],
        ["npc6", "Não peço que gostem de mim. Peço que escolham o fim menos doloroso para Santa Bruma. Assinem, partam ao amanhecer e deixem os mortos descansar."],
        ["p2", "Os mortos, dona Lúcia? Ou os vivos que a senhora ainda não teve coragem de nomear nesta conversa inteira?"],
        ["p1", "A decisão é nossa, e é definitiva no que importa. Aceitar encerra a investigação. Recusar abre a noite para o que vier depois."],
        ["n", "Do lado de fora, a chuva bate nas janelas com dedos impacientes, enquanto o envelope sobre a mesa parece pesar mais do que qualquer objeto daquela sala."]
      ],
      escolhas: [
        { texto: "Aceitar o acordo, partir ao amanhecer e encerrar a investigação", para: "c4-final-partida", custo:3 },
        { texto: "Recusar o acordo e continuar investigando", para: "c4-recusa-acordo", custo:1 },
        { texto: "Adiar a decisão e ganhar tempo na casa", para: "c4-adiar-decisao", custo:2 }
      ]
    },
    "c4-final-partida": {
      cena: "cena-8",
      final: true,
      falas: [
        ["n", "Ao amanhecer, a chuva finalmente cansa. Santa Bruma acorda com o rio alto, as ruas lavadas e uma luz pálida sobre os telhados da vila."],
        ["n", "Vocês descem a ladeira da casa grande com o envelope guardado e as perguntas dobradas junto dele, como quem carrega uma mala que não é sua."],
        ["p1", "Fizemos a escolha menos dolorosa, talvez. Mas, a cada curva da estrada, a casa grande continua olhando para nós pelas janelas fechadas."],
        ["p2", "A vila receberá compensação, as terras terão um novo papel e Helena continuará sendo um nome dito baixo. Partimos, mas a história fica."],
        ["n", "Na praça, ninguém acena. Santa Bruma aprendeu a desconfiar de despedidas elegantes, e o silêncio comprado começa, desde já, a cobrar os seus juros."]
      ]
    },
    "c4-recusa-acordo": {
      cena: "cena-6",
      falas: [
        ["p1", "Não assinamos silêncio, dona Lúcia. Se a família quer reparar as terras, repare. Se quer contar a verdade, conte. Uma coisa não compra a outra."],
        ["n", "Caio solta o ar como quem esperava a recusa e, ao mesmo tempo, temia ouvi-la. Lúcia recolhe o envelope com uma dignidade que beira a ameaça."],
        ["npc6", "Então que a noite decida o que a conversa não decidiu. Nesta casa, quando um acordo é recusado, as paredes costumam falar mais alto."],
        ["p2", "Que falem, então. Viemos a Santa Bruma para ouvir paredes, pessoas e tudo o que foi empurrado para debaixo dos tapetes caros."]
      ],
      escolhas: [
        { texto: "Enfrentar o que acontecer na casa", para: "c4-apagao", custo:0 },
        { texto: "Voltar ao corredor para se preparar", para: "c4-hub-corredor", custo:1 }
      ]
    },
    "c4-adiar-decisao": {
      cena: "cena-6",
      falas: [
        ["p2", "Precisamos de tempo, dona Lúcia. Acordo assinado sob tempestade e pressão nasce torto, e a senhora sabe disso melhor do que nós."],
        ["npc6", "Tempo é o que esta casa menos tem, mas concedo algumas horas. Pensem, circulem, durmam se conseguirem. Ao amanhecer, quero uma resposta."],
        ["n", "Caio observa vocês com uma mistura de alívio e desconfiança. Ganhar tempo, nesta casa, também significa dar tempo ao outro lado."],
        ["p1", "Então usamos bem as horas. Corredores, salão e cada porta que ainda não abrimos podem decidir a resposta melhor do que o medo."]
      ],
      escolhas: [
        { texto: "Explorar os corredores com o tempo ganho", para: "c4-hub-corredor", custo:1 },
        { texto: "Voltar ao salão de conversas", para: "c4-salao-interrogatorios", custo:1 },
        { texto: "Seguir o barulho que vem do fundo da casa", para: "c4-apagao", custo:1 }
      ]
    }
    ,
    "c4-apagao": {
      cena: "cena-6",
      falas: [
        ["n", "A luz morre de uma vez, sem piscar. A casa grande mergulha num escuro espesso, e a tempestade, de repente, parece ter entrado por todas as frestas."],
        ["n", "No fundo do corredor, uma porta bate. Depois outra. Passos rápidos cruzam a madeira, param, e uma respiração contida denuncia alguém perto demais."],
        ["p1", "Não é só a tempestade. Alguém aproveitou o apagão, ou alguém provocou o apagão para aproveitar a confusão. Fica perto de mim, {p2}."],
        ["p2", "Perto e de olhos abertos, mesmo no escuro. Se a casa quer falar mais alto, como disse Lúcia, vamos ouvir de onde vem a voz."]
      ],
      escolhas: [
        { texto: "Correr pelo corredor atrás dos passos", para: "c4-corre-corredor", custo:2 },
        { texto: "Ficar no salão e proteger quem está ali", para: "c4-ficar-salao", custo:1 }
      ]
    },
    "c4-ficar-salao": {
      cena: "cena-6",
      falas: [
        ["n", "No salão, uma vela acende com mãos trêmulas. Lúcia está de pé junto à janela e Caio, pela primeira vez, parece genuinamente assustado com a própria casa."],
        ["npc7", "Não fui eu. Juro que não fui eu. Há alguém nesta casa que não deveria estar aqui, e minha avó sabe disso há mais tempo do que admite."],
        ["npc6", "Caio, cale-se. O medo faz você dizer o que a prudência mandaria guardar até sabermos quem está ouvindo do outro lado da porta."],
        ["p2", "Então há mesmo alguém ouvindo. Obrigado pela confirmação, dona Lúcia. Agora vamos descobrir quem é, antes que a pessoa suma no escuro."]
      ],
      escolhas: [
        { texto: "Sair atrás dos passos no corredor", para: "c4-corre-corredor", custo:2 },
        { texto: "Ir direto à porta de serviço", para: "c4-porta-servico", custo:0 }
      ]
    },
    "c4-corre-corredor": {
      cena: "cena-6",
      falas: [
        ["n", "Vocês correm pelo corredor guiados por relâmpagos que entram pelas janelas e transformam quadros e móveis em vultos que parecem se mover."],
        ["n", "À frente, uma figura atravessa a luz de uma porta entreaberta e desaparece na ala oeste, deixando para trás um cheiro de chuva e tecido molhado."],
        ["p1", "Ali! Não é imaginação, não é sombra de cortina. Alguém conhece esta casa no escuro melhor do que os próprios donos dela."],
        ["p2", "E conhece a saída de serviço. Se perdermos a figura agora, amanhã Lúcia dirá que foi o vento, a chuva e a nossa imaginação cansada."]
      ],
      escolhas: [
        { texto: "Seguir as marcas molhadas no chão", para: "c4-pegadas", custo:2 },
        { texto: "Cortar caminho até a porta de serviço", para: "c4-porta-servico", custo:2 }
      ]
    },
    "c4-pegadas": {
      cena: "cena-6",
      falas: [
        ["n", "As pegadas molhadas cruzam o tapete, contornam uma mesa e param diante de uma parede sem porta aparente, onde a madeira soa oca ao toque dos dedos."],
        ["n", "Depois, as marcas reaparecem alguns metros adiante, como se a figura tivesse atravessado a parede ou conhecido uma passagem que a planta da casa não mostra."],
        ["p2", "Passagem escondida, {p1}. A casa grande guarda caminhos além dos corredores, e alguém os usa há tempo suficiente para não errar no escuro."],
        ["p1", "Isso explica visitas sem registro, luzes que somem e uma família que teme as próprias paredes. Vamos seguir antes que as pegadas sequem."]
      ],
      escolhas: [
        { texto: "Seguir as pegadas até a porta de serviço", para: "c4-porta-servico", custo:1 },
        { texto: "Seguir as pegadas para o jardim", para: "c4-seguir-pegadas-jardim", custo:2 }
      ]
    },
    "c4-seguir-pegadas-jardim": {
      cena: "cena-6",
      falas: [
        ["n", "No jardim, a chuva apaga metade do rastro, mas a lama guarda o resto: pegadas fundas, apressadas, em direção ao muro e à ladeira que desce para a vila."],
        ["n", "Perto da fonte, um objeto pequeno brilha num relâmpago e some na água escura antes que vocês consigam alcançá-lo com as mãos."],
        ["p1", "A figura não fugiu para longe. Conhece a vila, conhece a casa e sabe que a tempestade apaga provas melhor do que qualquer acordo."],
        ["p2", "Então a resposta não está só na mansão. Está em quem entra e sai dela sem ser visto, e em quem, lá dentro, finge não saber."]
      ],
      escolhas: [
        { texto: "Voltar à porta de serviço da casa", para: "c4-porta-servico", custo:1 },
        { texto: "Seguir o rastro ladeira abaixo", para: "c4-gancho-final", custo:1 }
      ]
    },
    "c4-porta-servico": {
      cena: "cena-6",
      falas: [
        ["n", "A porta de serviço está entreaberta, balançando com o vento. Na maçaneta, um fio de tecido claro ficou preso, molhado e recente, como uma assinatura involuntária."],
        ["n", "Do lado de dentro, a casa continua escura e silenciosa demais. Do lado de fora, a chuva desenha um caminho de lama até o muro e além dele."],
        ["p2", "Quem saiu por aqui não foi um ladrão comum. Não levou prata, não quebrou nada, não fez barulho além do necessário para ser percebido."],
        ["p1", "Talvez quisesse ser percebido. Talvez a visita desta noite fosse um recado para Lúcia, para Caio ou para nós, que recusamos o silêncio."]
      ],
      escolhas: [
        { texto: "Examinar o jardim antes que o rastro suma", para: "c4-jardim-final", custo:1 },
        { texto: "Seguir o rastro para fora da mansão", para: "c4-gancho-final", custo:2 }
      ]
    },
    "c4-jardim-final": {
      cena: "cena-6",
      falas: [
        ["n", "O jardim, sob a chuva, parece outro lugar: a fonte transborda, os canteiros viram lama e a estátua sem rosto vigia uma casa que perdeu o controle da noite."],
        ["n", "Entre as pegadas, uma marca menor se repete, como se a figura tivesse parado para olhar para trás, para a janela acesa por vela no salão."],
        ["p1", "Parou para olhar a casa. Quem foge por medo não para; quem se despede, para. E quem se despede assim conhece cada pedra deste jardim."],
        ["p2", "Então não estamos atrás de um invasor, {p1}. Estamos atrás de alguém que pertence a este lugar e foi expulso da própria história."]
      ],
      escolhas: [
        { texto: "Seguir o rastro ladeira abaixo", para: "c4-gancho-final", custo:2 },
        { texto: "Voltar à porta de serviço e chamar Caio", para: "c4-gancho-final", custo:1 }
      ]
    },
    "c4-gancho-final": {
      cena: "cena-1",
      falas: [
        ["n", "A ladeira desce para Santa Bruma entre muros molhados e luminárias apagadas. Ao longe, um sino toca uma única vez, fora de hora, e a vila inteira parece prender a respiração."],
        ["n", "No fim da rua, onde a luz de um relâmpago alcança a esquina, uma figura para, vira o rosto na direção de vocês e espera, sem fugir, como quem finalmente decidiu ser vista."],
        ["p2", "{p1}, aquilo não é uma fuga. É um convite. E, depois desta noite na casa grande, recusar convite em Santa Bruma pode ser o erro mais caro."],
        ["p1", "Então vamos. Com a chuva, com o medo e com tudo o que a família tentou comprar em silêncio. A próxima resposta está ali, esperando na esquina."],
        ["n", "Atrás de vocês, a casa grande apaga uma janela de cada vez, como quem fecha os olhos para não ver o que a própria noite acabou de revelar."]
      ],
      escolhas: [
        { texto: "Seguir a figura pela rua inundada", para: "c5-inicio", custo:2 },
        { texto: "Avisar a delegada e seguir a figura", para: "c5-inicio", custo:1 }
      ]
    }
  }
};
