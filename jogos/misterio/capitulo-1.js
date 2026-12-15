window.MISTERIO_CAPITULOS = window.MISTERIO_CAPITULOS || {};
window.MISTERIO_CAPITULOS[1] = { numero:1, titulo:"A chegada", inicio:"c1-inicio", nos:{

"c1-inicio":{ cena:"cena-1", falas:[
["n","A chuva não caía: era empurrada. Vinha de lado, em rajadas que sacudiam o carro e transformavam o para-brisa num vidro fosco, onde os limpadores só abriam duas janelas estreitas, por um segundo, antes de tudo embaçar outra vez."],
["p2","A gente devia ter parado naquela cidadezinha, uma hora atrás. Tinha um posto, tinha gente."],
["p1","Tinha uma placa de hotel com a metade das letras apagadas. E o mapa dizia que Santa Bruma ficava a vinte minutos."],
["p2","O mapa também dizia que essa estrada era asfaltada."],
["p1","Ali. Tem luz. Tem cidade."],
["p2","Ou tem uma casa sozinha no meio do nada, que é bem o começo de um filme que eu não quero assistir de dentro."]
], escolhas:[
{texto:"Seguir devagar, guiando-se pela luz amarela",para:"c1-placa",custo:0},
{texto:"Parar um instante e tentar sinal no celular",para:"c1-placa",custo:1,flag:"tentou-sinal"},
{texto:"Buzinar duas vezes, para anunciar a chegada",para:"c1-placa",custo:1,flag:"buzinou-chegada"}
] },

"c1-placa":{ cena:"cena-1", falas:[
["n","A placa surgiu de repente, inclinada sobre um poste de madeira: SANTA BRUMA, em letras brancas já descascadas. Embaixo, alguém tinha pintado à mão, com tinta vermelha, uma frase menor que a chuva quase apagara."],
["p2","Lê pra mim. Daqui eu só vejo borrão."],
["p1","'Quem chega, fica para a festa.' Acho que é isso. Ou 'quem chega, fica'. O resto a água levou."],
["p2","Cidade pequena em noite de tempestade fica assim mesmo. Todo mundo em casa, jantando."],
["n","A luz amarela vinha de uma casa de esquina, maior que as outras, com um letreiro de ferro balançando no vento. Cada rajada fazia o letreiro ranger num ritmo quase regular, como um relógio que range em vez de bater."]
], escolhas:[
{texto:"Descer a rua principal em direção à luz",para:"c1-rua-principal",custo:1},
{texto:"Passar devagar, observando as casas fechadas",para:"c1-rua-principal",custo:2,flag:"observou-casas"}
] },

"c1-rua-principal":{ cena:"cena-1", falas:[
["n","O carro avançou em primeira marcha, com a água batendo nas caixas de roda. As calçadas estavam vazias, mas não limpas: havia guarda-chuvas esquecidos encostados nas paredes, uma bicicleta caída, copos de plástico rolando na enxurrada. Sinais de gente que tinha saído às pressas — ou de gente que tinha sido mandada para dentro."],
["p2","Olha a praça. Tem bandeirinhas."],
["p1","Festa junina fora de época? Ou festa da padroeira?"],
["p2","Seja o que for, foi interrompida. As cadeiras do coreto estão todas viradas, como se alguém tivesse passado recolhendo tudo correndo."],
["p1","Estaciona aqui mesmo, na frente. Se a chuva der uma trégua, a gente decide. Se não der, a gente dorme."],
["p2","Dormir eu topo. Mas vou deixar a mala no carro. Só a mochila desce comigo."]
], escolhas:[
{texto:"Estacionar diante da pousada e descer correndo",para:"c1-pousada-porta",custo:1},
{texto:"Dar a volta na praça antes de estacionar",para:"c1-pousada-porta",custo:1,flag:"viu-praca-chegada"}
] },

"c1-pousada-porta":{ cena:"cena-2", falas:[
["n","A varanda da pousada cheirava a madeira molhada e café passado há horas. Havia vasos de samambaia alinhados, uma rede enrolada num canto e, sobre a mesinha ao lado da porta, um sino de latão daqueles de recepção de hotel antigo."],
["npc2","Vocês se perderam ou vieram de propósito? Porque ninguém vem a Santa Bruma de propósito numa noite dessas."],
["p1","A gente está de passagem. A estrada alagou mais atrás e o próximo posto fica longe. Tem quarto para esta noite?"],
["npc2","Quarto tem. O que não tem é estrada para sair amanhã cedo, se o rio continuar subindo. Entrem, entrem, antes que a chuva entre junto."],
["npc2","Eu sou a Cida. Dona, cozinheira, camareira e, em noite de tempestade, vigia da rua."]
], escolhas:[
{texto:"Entrar e agradecer o abrigo",para:"c1-pousada-hall",custo:1},
{texto:"Perguntar pelo rio e pela estrada de saída",para:"c1-pousada-hall",custo:1,flag:"perguntou-rio"}
] },

"c1-pousada-hall":{ cena:"cena-2", falas:[
["n","O hall era uma sala comprida, de pé-direito alto, com retratos emoldurados cobrindo uma das paredes: casamentos antigos, times de futebol de várzea, uma banda de coreto com instrumentos de sopro. No fundo, um balcão de madeira escura sustentava um livro de registro grosso, de capa de couro gasto."],
["npc2","Assinem o livro, por favor. Nome, cidade de onde vêm e placa do carro. É costume da casa."],
["p2","Costume ou exigência?"],
["npc2","Em Santa Bruma, meu bem, as duas coisas costumam ser a mesma. A delegada gosta de saber quem dorme na cidade. E eu gosto de saber quem eu ponho dentro da minha casa."],
["p1","Justo. A gente assina."],
["p2","Semana passada a casa esteve cheia, pelo visto."],
["npc2","Semana passada foi a festa da padroeira. Veio gente de fora. Gente que já foi embora, graças a Deus."]
], escolhas:[
{texto:"Assinar e perguntar da festa interrompida",para:"c1-pousada-registro",custo:1},
{texto:"Assinar em silêncio, observando os retratos da parede",para:"c1-pousada-registro",custo:2,flag:"viu-retratos"}
] },

"c1-pousada-registro":{ cena:"cena-2", falas:[
["npc2","A festa não foi interrompida, não. Ela acabou mais cedo porque o padre achou melhor. Chuva, rio subindo, essas coisas. O povo obedece ao padre aqui. E quando não obedece ao padre, obedece à dona Lúcia, que dá no mesmo."],
["p1","Dona Lúcia?"],
["npc2","Lúcia Vasconcellos. A família dela é dona de metade do que os olhos alcançam daqui da varanda. A outra metade, eles ainda estão negociando."],
["p2","A senhora tranca o livro de hóspedes?"],
["npc2","Quarto três, no fim do corredor. É o que tem vista para a praça. Se a luz cair de vez, tem vela na mesinha. E se ouvirem barulho no telhado, é só a chuva. Nesta casa, barulho sempre é só a chuva."]
], escolhas:[
{texto:"Subir para o quarto com as mochilas",para:"c1-pousada-quarto",custo:0},
{texto:"Perguntar quem mais está hospedado na pousada",para:"c1-pousada-quarto",custo:1,flag:"perguntou-hospedes"}
] },

"c1-pousada-quarto":{ cena:"cena-2", falas:[
["n","O quarto três cheirava a lençol limpo e a madeira encerada. Tinha uma cama de casal com colcha de crochê, uma mesinha com jarra e copo, e uma janela alta que dava para a praça e para a torre do relógio, agora marcando 19h29."],
["p2","Tem alguém na igreja."],
["p1","Ou deixaram uma vela acesa para a santa. Cidade pequena faz isso."],
["p2","Vela que anda de um lado para o outro da janela? Olha de novo."],
["p2","Combinado. Mas eu desço de tênis, não de chinelo. Se for para correr, eu corro direito."],
["n","Foi nesse momento, com a mão já na maçaneta, que alguém bateu na porta do quarto. Três batidas. Nem fortes, nem fracas. Batidas de quem sabe exatamente em qual porta bater."]
], escolhas:[
{texto:"Perguntar quem é, sem abrir a porta",para:"c1-batida",custo:1},
{texto:"Abrir a porta de uma vez",para:"c1-batida",custo:1,flag:"abriu-porta-direto"}
] },

"c1-batida":{ cena:"cena-2", falas:[
["n","Ninguém respondeu do outro lado. Houve só o som da chuva e, bem baixinho, o rangido de uma tábua do corredor cedendo sob um peso que tentava não fazer barulho."],
["p2","Cida? É a senhora?"],
["p1","Não tem ninguém. Mas alguém esteve aqui agora mesmo. Olha o chão."],
["p2","Quem bateu estava encharcado. E desceu a escada sem fazer barulho nenhum. Eu teria ouvido."],
["n","Lá embaixo, a porta da rua bateu com o vento — ou com uma mão. Os dois se olharam. A decisão de descer não precisou ser dita em voz alta: {p1} pegou a chave do quarto, {p2} pegou o celular com a lanterna acesa, e a escada rangeu sob os dois, degrau por degrau, como se a casa inteira estivesse contando a descida para alguém."]
], escolhas:[
{texto:"Descer depressa, seguindo as pegadas molhadas",para:"c1-aviso",custo:0},
{texto:"Descer devagar, chamando por Cida",para:"c1-aviso",custo:2}
] },

"c1-aviso":{ cena:"cena-1", falas:[
["n","O hall estava vazio e a porta da rua, entreaberta, balançava no vento. Cida não estava atrás do balcão. As três velas continuavam enfileiradas, apagadas, e o livro de registro tinha sumido de cima da madeira."],
["p2","Ei! Você bateu na nossa porta?"],
["npc1","Saiam da cidade antes da meia-noite."],
["p1","Como assim? Quem é você? Aconteceu alguma coisa?"],
["npc1","Vocês assinaram o livro. Agora eles sabem o nome de vocês. Saiam antes que o relógio bata doze, e não contem a ninguém que me viram. A ninguém."],
["p2","Espera. A gente nem sabe quem são 'eles'. Entra aqui, sai da chuva, explica direito."],
["n","A mulher deu um passo para trás, para a sombra entre dois postes apagados. Por um instante, o rosto dela ficou meio na luz da varanda, meio no escuro — e {p1} teve a sensação incômoda de já ter visto aquele rosto em algum lugar, muito tempo atrás, numa fotografia que não era sua."]
], escolhas:[
{texto:"Descer os degraus e ir ao encontro dela",para:"c1-desaparecimento",custo:1},
{texto:"Ficar na varanda e insistir nas perguntas",para:"c1-desaparecimento",custo:0,flag:"ficou-varanda"}
] },

"c1-desaparecimento":{ cena:"cena-1", falas:[
["n","Um relâmpago rasgou o céu sobre a torre. No clarão, a rua inteira apareceu branca e vazia: a enxurrada, as bandeirinhas da praça, o carro estacionado com os vidros embaçados. A mulher não estava mais lá."],
["p2","Ela sumiu. Ela estava ali, bem ali, e sumiu."],
["p1","Não sumiu. Correu. Ninguém some, as pessoas correm. Para onde? Para o beco da igreja, para trás do coreto..."],
["p2","Você ouviu o que ela disse? 'Vocês assinaram o livro.' Como é que ela sabia? A gente assinou faz vinte minutos."],
["p1","Ou ela estava dentro da pousada ouvindo, ou alguém contou para ela. E a Cida sumiu do balcão bem na hora."],
["npc2","Vocês vão pegar uma pneumonia aí fora. O que foi? Viram algum fantasma?"],
["n","Ela riu ao dizer isso. Mas riu um segundo tarde demais, e os olhos dela foram, rápidos, para o beco ao lado da igreja, antes de voltarem para os hóspedes."]
], escolhas:[
{texto:"Contar a Cida o que aconteceu, sem esconder nada",para:"c1-decisao-investigar",custo:1,flag:"contou-cida"},
{texto:"Dizer que foi só o vento e guardar a história",para:"c1-decisao-investigar",custo:1,flag:"escondeu-cida"}
] },

"c1-decisao-investigar":{ cena:"cena-2", falas:[
["n","De volta ao hall, com toalhas nos ombros e duas canecas de chá que ninguém tinha pedido, os dois tentaram montar a noite em ordem: a estrada alagada, a cidade sem luzes, o livro trancado na gaveta, a batida na porta, a mulher na chuva."],
["npc2","Vou dizer uma coisa para vocês, e vou dizer uma vez só. Santa Bruma tem um jeito de assustar quem chega. É o rio, é a serra, é o sino que bate errado. Amanhã de manhã, com sol, vocês vão achar graça. Agora subam, descansem, e não fiquem andando pela rua de noite. A rua de noite não é lugar para visita."],
["p1","E se a gente quiser ir embora agora, antes da meia-noite?"],
["npc2","Aí vocês vão descobrir sozinhos o que a água faz com a ponte. Eu não recomendo. Ninguém recomenda."],
["n","O relógio da praça bateu uma vez, fora de hora: eram 19h41 e o sino deu uma badalada só, grave, que atravessou a chuva e fez as janelas vibrarem. Nenhum dos dois comentou. Não precisava."]
], escolhas:[
{texto:"Sair agora, enquanto as pegadas ainda existem",para:"c1-separacao-busca",custo:1,flag:"decidiu-investigar"},
{texto:"Subir, esperar a casa dormir e sair em seguida",para:"c1-separacao-busca",custo:2,flag:"esperou-casa"}
] },

"c1-separacao-busca":{ cena:"cena-1", falas:[
["n","A rua estava mais escura do que antes. A luz da varanda, agora apagada, tinha deixado a praça entregue aos relâmpagos: a cada clarão, a cidade aparecia congelada, como uma fotografia; entre um clarão e outro, era só água e barulho."],
["p1","As pegadas vão para o beco, mas também tem marca aqui, perto do carro. Ela pode ter dado a volta."],
["n","{p2} assentiu e já estava com a lanterna do celular acesa, o feixe tremendo na chuva. Ao longe, o rio fazia um ruído contínuo, mais alto do que uma hora atrás, como uma multidão murmurando do outro lado das casas."]
], separacao:{ custo:2,
opcoes1:[
{texto:"{p1} segue as pegadas pelo beco da igreja",flag:"p1-seguiu-beco"},
{texto:"{p1} examina a rua e a frente da pousada",flag:"p1-ficou-rua"}
],
opcoes2:[
{texto:"{p2} vasculha a praça e o coreto",flag:"p2-vasculhou-praca"},
{texto:"{p2} observa as janelas das casas da rua",flag:"p2-observou-janelas"}
],
resultados:{"0-0":"c1-sep-resultado-00","0-1":"c1-sep-resultado-01","1-0":"c1-sep-resultado-10","1-1":"c1-sep-resultado-11"}
} },

"c1-sep-resultado-00":{ cena:"cena-3", falas:[
["n","O beco entre a igreja e o arquivo era estreito a ponto de os ombros quase tocarem as paredes. As pegadas seguiam pela lama até uma porta lateral de madeira, fechada com um cadeado novo, brilhante, que não combinava com a ferrugem do resto. {p1} encostou o ouvido na madeira: do outro lado, silêncio. Depois, bem longe, um arrastar de cadeira."],
["p2","Achei uma coisa. Não é a mulher, mas é um nome que aparece em tudo."],
["p1","Eu também. Um cadeado novo numa porta velha. Alguém trancou alguma coisa hoje."]
], escolhas:[
{texto:"Juntar o que cada um viu e decidir o próximo passo",para:"c1-hub-investigacao",custo:0},
{texto:"Voltar juntos ao beco e olhar o cadeado de perto",para:"c1-hub-investigacao",custo:2,flag:"viu-cadeado"}
] },

"c1-sep-resultado-01":{ cena:"cena-3", falas:[
["n","No beco, as pegadas de {p1} se misturavam às da mulher até uma parede de pedra onde a lama acabava e começava um calçamento antigo, lavado pela chuva. Ali, a trilha simplesmente terminava, como se ela tivesse aprendido a andar sobre a água. Restava um fio de lã escura preso numa farpa do portão do arquivo, ainda balançando."],
["p2","Tem alguém acordado na casa grande. E não quer ser visto."],
["p1","E tem um fio de roupa no portão do arquivo. Ela passou por aqui. Ou quis que a gente pensasse que passou."]
], escolhas:[
{texto:"Juntar o que cada um viu e decidir o próximo passo",para:"c1-hub-investigacao",custo:0},
{texto:"Guardar o fio de lã no bolso, como prova",para:"c1-hub-investigacao",custo:0,flag:"guardou-fio"}
] },

"c1-sep-resultado-10":{ cena:"cena-1", falas:[
["n","Diante da pousada, {p1} encontrou o que a chuva ainda não tinha apagado: duas marcas profundas na lama da calçada, como as de alguém que ficou parado muito tempo, esperando. Ao lado, uma bituca de cigarro ainda morna, protegida da água pela marquise. Alguém tinha vigiado a porta da pousada naquela noite — e não era a mulher da chuva, que tinha os pés descalços e as mãos vazias."],
["p2","Meia-noite menos quinze. Alguém marcou um encontro para hoje, quase na hora que ela falou."],
["p1","E alguém ficou fumando aqui, olhando a pousada. A gente chegou e já tinha plateia."]
], escolhas:[
{texto:"Juntar o que cada um viu e decidir o próximo passo",para:"c1-hub-investigacao",custo:1},
{texto:"Olhar a rua de baixo antes de decidir",para:"c1-hub-investigacao",custo:2,flag:"olhou-rua-baixo"}
] },

"c1-sep-resultado-11":{ cena:"cena-1", falas:[
["n","{p1} refez o caminho da mulher pela rua e percebeu o desenho: as pegadas não fugiam em linha reta. Elas desenhavam um arco largo, passando diante de cada casa da rua principal, como quem faz uma ronda — ou como quem quer ser visto por quem estiver atrás das cortinas."],
["p2","A cidade inteira está acordada. Só não quer que a gente saiba."],
["p1","Então a mulher não estava fugindo de ninguém. Ela estava desfilando. Ela queria que vissem ela falando com a gente."]
], escolhas:[
{texto:"Juntar o que cada um viu e decidir o próximo passo",para:"c1-hub-investigacao",custo:1},
{texto:"Acenar para uma das cortinas, para testar",para:"c1-hub-investigacao",custo:0,flag:"acenou-cortina"}
] },

"c1-hub-investigacao":{ cena:"cena-3", falas:[
["n","Eles se encontraram na esquina da praça, sob a marquise da farmácia fechada, onde a chuva caía em cortina dos dois lados e criava uma salinha de água e barulho. O relógio da torre marcava 19h52. Faltavam quatro horas e oito minutos para a meia-noite, e nenhum dos dois sabia se aquilo era muito tempo ou pouquíssimo."],
["p1","A gente tem três caminhos, e a chuva está apagando todos: as pegadas, a pousada e o carro com a praça. A ordem é nossa."],
["p2","E depois a gente junta tudo e decide se obedece à mulher ou se fica para entender o porquê do aviso."]
], escolhas:[
{texto:"Seguir as pegadas antes que a chuva as apague",para:"c1-pegadas-inicio",custo:2,flag:"visitou-pegadas",semFlag:"visitou-pegadas"},
{texto:"Voltar à pousada e apertar a conversa com Cida",para:"c1-investiga-pousada",custo:2,flag:"visitou-pousada",semFlag:"visitou-pousada"},
{texto:"Examinar o carro e a praça com calma",para:"c1-praca-inicio",custo:0,flag:"visitou-praca",semFlag:"visitou-praca"},
{texto:"Reunir o que sabem e examinar a foto encontrada",para:"c1-reuniao-foto",custo:1,exigePista:"foto"}
] },

"c1-pegadas-inicio":{ cena:"cena-1", falas:[
["n","As pegadas, uma hora depois, já eram só depressões na lama, enchendo de água. Mas o desenho ainda se lia para quem andasse devagar, com a lanterna baixa, quase rente ao chão: marcas ovais, espaçadas, sem o arrastar de quem está com pressa ou com medo."],
["p2","Ela não estava correndo. Olha o espaçamento. Isso é passo de quem caminha e pensa."],
["p1","Ou de quem conhece cada pedra da rua e não precisa olhar para o chão."],
["p2","Se a ponte estiver do jeito que a Cida falou, a gente não sai daqui nem querendo."],
["n","Adiante, a ruela se bifurcava: à esquerda, um beco de muros altos que voltava para a praça por trás da igreja; à direita, uma trilha de barro que descia para a margem, na direção de uma construção escura com uma roda enorme, parada, que a chuva fazia ranger de vez em quando — o moinho velho."]
], escolhas:[
{texto:"Seguir pelo beco de muros, de volta à praça",para:"c1-pegadas-beco",custo:1},
{texto:"Descer a trilha da margem, rumo ao moinho",para:"c1-pegadas-margem",custo:2}
] },

"c1-pegadas-beco":{ cena:"cena-3", falas:[
["n","O beco cheirava a cal molhada e a lenha guardada. As pegadas seguiam rente ao muro da igreja, e em dois pontos havia marcas de mão na parede, na altura do ombro: dedos espalhados, impressos na poeira úmida, como se ela tivesse se apoiado para escutar alguma coisa do outro lado da pedra."],
["p1","Ela parou aqui. Encostou na parede e escutou."],
["p2","Escutou o quê? A missa acabou faz horas."],
["p2","Tem gente reunida na igreja, a essa hora, falando baixinho."],
["n","Um portão de ferro, no fim do beco, separava o terreno da igreja da rua lateral. Estava só encostado, e a corrente que devia prendê-lo pendia aberta, com o cadeado balançando — o mesmo tipo de cadeado novo que brilhava na porta do arquivo."]
], escolhas:[
{texto:"Empurrar o portão e espiar o pátio da igreja",para:"c1-pegadas-portao",custo:2},
{texto:"Não arriscar: anotar o que ouviram e recuar",para:"c1-pegadas-fim",custo:0,flag:"ouviu-sacristia"}
] },

"c1-pegadas-margem":{ cena:"cena-5", falas:[
["n","A trilha da margem era um fio de barro entre o rio e um barranco de samambaias. As pegadas desciam por ela sem hesitar, e num trecho de areia mais firme {p1} viu o que a lama escondia: ao lado das marcas dos pés, uma segunda fileira, fina e contínua, como a de uma bengala ou de um cabo arrastado."],
["p1","Ela carregava alguma coisa comprida. Um guarda-chuva fechado? Um cajado?"],
["p2","Na rua, ela estava de mãos vazias. Eu reparei."],
["p2","Ali em cima. Apagou agora."],
["p1","Pode ser reflexo do relâmpago."],
["n","A porta do moinho, de tábuas grossas, estava fechada por dentro ou trancada por fora — não dava para saber sem chegar perto, e chegar perto significava atravessar um trecho aberto, sem cobertura, sob os olhos de quem estivesse na janela."]
], escolhas:[
{texto:"Chegar perto da porta do moinho e testar a maçaneta",para:"c1-pegadas-muro",custo:2,flag:"testou-moinho"},
{texto:"Ficar nas árvores, observando a janela escura",para:"c1-pegadas-fim",custo:1,flag:"observou-moinho"}
] },

"c1-pegadas-portao":{ cena:"cena-3", falas:[
["n","O portão cedeu com um rangido que pareceu altíssimo, embora a chuva cobrisse quase tudo. O pátio da igreja era um retângulo de grama encharcada, com um cruzeiro de pedra no centro e um caminho de lajes até a porta da sacristia. Havia luz na janela da sacristia, uma luz quente, de lâmpada, e sombras se movendo atrás da cortina."],
["p2","A gente está espiando reunião alheia no pátio da igreja. Se alguém abrir aquela porta, o que a gente diz?"],
["p1","Que se perdeu na chuva. É verdade, de um jeito."],
["p2","Chega de pátio. A gente já sabe que a cidade está reunida e escondida. Isso já é muita coisa."]
], escolhas:[
{texto:"Recuar pelo beco, fechando o portão como estava",para:"c1-pegadas-fim",custo:1},
{texto:"Esperar mais um minuto, para ouvir a porta abrir",para:"c1-pegadas-fim",custo:2,flag:"esperou-sacristia"}
] },

"c1-pegadas-muro":{ cena:"cena-5", falas:[
["n","A maçaneta do moinho era um anel de ferro frio. {p1} girou devagar, e a porta não cedeu: estava trancada, ou barrada por dentro com alguma coisa pesada. Na madeira, na altura dos olhos, havia riscos recentes, claros, de chave errando a fechadura no escuro."],
["p2","Alguém entrou aqui hoje, com pressa e sem luz."],
["n","Um estalo veio de dentro do moinho: madeira trabalhando com a umidade, ou um passo dado com cuidado no andar de cima. Os dois recuaram para as árvores sem combinar, com a mesma urgência silenciosa, e a janela continuou escura, olhando para eles como um olho fechado que talvez estivesse só fingindo dormir."]
], escolhas:[
{texto:"Voltar pela trilha antes que a margem alague",para:"c1-pegadas-fim",custo:1},
{texto:"Marcar a árvore da esquina com um risco, para voltar",para:"c1-pegadas-fim",custo:2,flag:"marcou-moinho"}
] },

"c1-pegadas-fim":{ cena:"cena-1", falas:[
["n","O caminho de volta pareceu mais curto, como sempre parece quando já se conhece o desenho das esquinas. A chuva tinha diminuído um pouco, o suficiente para se ouvirem os próprios passos e, ao longe, o sino da torre dando uma badalada atrasada, que não correspondia a hora nenhuma."],
["p2","Resumo do passeio: a mulher conhece a cidade como a palma da mão, anda descalça ou quase, parou para escutar a sacristia e passou pelo moinho com alguém de sapato caro."],
["p1","E a cidade, enquanto isso, está reunida de luz apagada, fingindo dormir."],
["p2","Você percebe que a gente chegou faz duas horas e já está falando 'a cidade' como se fosse uma pessoa só?"],
["p2","Depois a gente olha o carro. Uma coisa de cada vez, senão a gente enlouquece em ordem alfabética."]
], escolhas:[
{texto:"Voltar à esquina da praça e reavaliar os caminhos",para:"c1-hub-investigacao",custo:1},
{texto:"Passar antes pela frente da pousada, em silêncio",para:"c1-hub-investigacao",custo:2,flag:"passou-pousada"}
] },

"c1-investiga-pousada":{ cena:"cena-2", falas:[
["n","A pousada, vista da rua, parecia dormir: varanda escura, cortinas corridas, só uma fresta de luz sob a porta da cozinha. {p1} bateu de leve, com os nós dos dedos, e a fresta de luz se mexeu antes que a porta abrisse — Cida estava acordada, e provavelmente estava acordada o tempo todo."],
["npc2","Vocês de novo. A rua não ensinou nada para vocês, pelo visto."],
["p2","Ensinou que a cidade inteira está acordada fingindo dormir. Inclusive a senhora."],
["n","A cozinha era o coração quente da casa: fogão de lenha aceso, panelas penduradas, um calendário de folhinha com os dias riscados um a um, sem falhar. O dia de hoje estava circulado duas vezes, com caneta vermelha. Cida percebeu o olhar e virou a folhinha para a parede, sem pressa, sem disfarce."]
], escolhas:[
{texto:"Sentar à mesa e começar pelas perguntas diretas",para:"c1-cida-conversa",custo:0},
{texto:"Ajudar com o café e ganhar tempo para observar",para:"c1-cida-conversa",custo:1,flag:"ajudou-cafe"}
] },

"c1-cida-conversa":{ cena:"cena-2", falas:[
["n","O café veio forte, em canecas de ágata, com um prato de broa de milho que ninguém tinha pedido e que os dois comeram sem perceber. Cida sentou-se do outro lado da mesa, com as mãos em volta da própria caneca, e esperou. Era a postura de quem já foi interrogada antes e conhece o ritual."],
["npc2","Então. Perguntem."],
["npc2","Quem chega a Santa Bruma faz sempre as mesmas três. Quem é a mulher, quem são os Vasconcellos, e por que a cidade tem medo. Escolham a ordem, que eu não tenho a noite inteira. Na verdade, tenho. É vocês que talvez não tenham."]
], escolhas:[
{texto:"Perguntar quem é a mulher da chuva",para:"c1-cida-mulher",custo:2,flag:"perguntou-mulher",semFlag:"perguntou-mulher"},
{texto:"Perguntar sobre a família Vasconcellos",para:"c1-cida-familia",custo:1,flag:"perguntou-familia",semFlag:"perguntou-familia"},
{texto:"Perguntar do que a cidade tem medo",para:"c1-cida-cidade",custo:2,flag:"perguntou-medo",semFlag:"perguntou-medo"},
{texto:"Encerrar a conversa e sair para a praça",para:"c1-cida-fim",custo:1}
] },

"c1-cida-mulher":{ cena:"cena-2", falas:[
["n","Cida demorou a responder. Mexeu o café sem açúcar, olhou para a janela embaçada, e quando falou, foi para a caneca, não para os visitantes."],
["npc2","Vocês viram uma mulher na chuva. Santa Bruma tem muitas mulheres, e chuva tem mais ainda."],
["p1","Ela sabia que a gente assinou o livro. Ela disse para a gente sair antes da meia-noite. E ela tem uma cicatriz na sobrancelha."],
["npc2","Cicatriz na sobrancelha... Vocês repararam bem. Repararam bem demais para quem viu uma pessoa por dez segundos, de noite, na chuva."],
["p2","Quem é ela, Cida?"],
["p1","Enterrou como? Morreu?"],
["npc2","Morreu no papel, que é o jeito de morrer que importa para cartório, para banco e para herança. Se morreu de verdade... isso é outra conversa, e não sou eu que vou ter essa conversa com vocês hoje."]
], escolhas:[
{texto:"Insistir: perguntar o nome dela",para:"c1-cida-conversa",custo:0,flag:"insistiu-nome"},
{texto:"Deixar o assunto respirar e mudar de pergunta",para:"c1-cida-conversa",custo:1}
] },

"c1-cida-familia":{ cena:"cena-2", falas:[
["npc2","Os Vasconcellos chegaram aqui quando Santa Bruma era só uma capela e um punhado de casas em volta do moinho. Compraram terra, emprestaram dinheiro, casaram com as filhas de quem tinha terra e emprestaram mais dinheiro. Em três gerações, viraram donos da serra, do rio e da paciência de todo mundo."],
["p2","E a dona Lúcia?"],
["p1","E o prefeito? O Rafael? A gente viu o nome dele no programa da festa."],
["n","Cida serviu mais café sem perguntar. Lá fora, um trovão mais distante rolou sobre a serra, e a luz da cozinha piscou e se firmou."],
["npc2","O que eu posso dizer para vocês é isto: amanhã tem uma assinatura importante na cidade. Coisa de terra, de papel, de gente de fora vindo com pasta e caneta. E tem gente que não quer que essa assinatura aconteça. E tem gente que quer muito. Vocês chegaram bem no meio, coitados."]
], escolhas:[
{texto:"Perguntar que assinatura é essa, exatamente",para:"c1-cida-conversa",custo:1,flag:"perguntou-assinatura"},
{texto:"Guardar a informação e seguir para outra pergunta",para:"c1-cida-conversa",custo:0}
] },

"c1-cida-cidade":{ cena:"cena-2", falas:[
["npc2","Medo? A cidade não tem medo, meu bem. A cidade tem memória. É diferente. Medo passa. Memória fica e espera."],
["p2","Memória de quê?"],
["p1","E declararam a morte dela."],
["npc2","Declararam. Com o tempo que a lei pede e a pressa que a família queria. A mãe dela morreu de desgosto dois anos depois, coitada. E a cidade aprendeu a não falar o nome dela em voz alta. Aprendeu tão bem que até hoje, quando alguém fala, o outro olha para a porta."],
["n","Ela se virou da janela. Não olhou para a porta. Mas os dois perceberam que ela tinha pensado em olhar."],
["npc2","Então, se vocês viram quem eu estou pensando que vocês viram... a cidade não está com medo de vocês. Está com medo do que volta junto com ela."]
], escolhas:[
{texto:"Perguntar o que ela tinha descoberto",para:"c1-cida-conversa",custo:0,flag:"perguntou-descoberta"},
{texto:"Agradecer a franqueza e respirar antes de continuar",para:"c1-cida-conversa",custo:1}
] },

"c1-cida-fim":{ cena:"cena-2", falas:[
["n","Cida recolheu as canecas e enxaguou uma a uma, de costas, com gestos de quem encerra um assunto lavando a louça dele. Quando se virou, tinha de volta a expressão de dona de pousada: prática, cansada e dona da casa."],
["npc2","Eu vou ficar acordada até o relógio bater doze. Como metade da cidade. A outra metade vai fingir que dormiu."],
["npc2","Não, eu não vou dizer o nome dela. Se ela quiser que vocês saibam, ela mesma diz. Ela já sabe o nome de vocês, afinal. Assinaram o livro, não assinaram?"],
["n","A porta se fechou atrás dos dois com um clique suave. A varanda estava escura, a rua também, e a praça, lá adiante, era só o desenho da torre contra as nuvens, com o relógio marcando uma hora que nenhum dos dois conseguiu ler direito na penumbra."]
], escolhas:[
{texto:"Voltar à esquina da praça e reavaliar os caminhos",para:"c1-hub-investigacao",custo:2},
{texto:"Ficar um minuto na varanda, escutando a casa",para:"c1-hub-investigacao",custo:1,flag:"escutou-pousada"}
] },

"c1-praca-inicio":{ cena:"cena-3", falas:[
["n","A praça de Santa Bruma era um quadrado de pedra e grama, cercado por casas baixas, com a igreja de um lado, o coreto no centro e a torre do relógio subindo atrás da igreja como um dedo apontando para as nuvens. As bandeirinhas da festa pendiam entre os postes, encharcadas, e pingavam num ritmo irregular sobre os bancos."],
["p2","Vamos por partes. Primeiro o carro, que é nosso. Depois a praça, que é deles."],
["p2","Isso não é normal. O carro está desligado faz horas."],
["n","A porta do motorista estava trancada. A do passageiro também. Mas no banco de trás, através do vidro, dava para ver a mochila de {p2} no mesmo lugar — e, ao lado dela, uma coisa que não estava lá antes: um envelope pardo, seco, encostado no encosto como um passageiro paciente."]
], escolhas:[
{texto:"Destrancar o carro e pegar o envelope",para:"c1-carro-examinar",custo:0},
{texto:"Fotografar o carro por fora antes de tocar em nada",para:"c1-carro-examinar",custo:2,flag:"fotografou-carro"}
] },

"c1-carro-examinar":{ cena:"cena-3", falas:[
["n","O envelope não tinha nome, nem selo, nem nada escrito. Estava seco por fora, o que era impossível para qualquer coisa que tivesse atravessado aquela chuva — a menos que tivesse vindo de dentro de algum lugar, direto para dentro do carro, por mãos que tinham a chave ou sabiam abrir fechadura sem deixar marca."],
["p2","Abre. Ou não abre. Decide rápido, que eu já decidi três vezes."],
["p1","Abro. Se fosse para explodir, já tinha explodido a noite inteira."],
["p2","A gente não ia assinar nada. A gente nem é daqui."],
["p1","Mas alguém acha que a gente pode ser usado para assinar. Testemunha de fora, que não conhece ninguém, que vai embora depois e não volta para contestar. É o tipo de testemunha perfeita."],
["p1","Ou alguém quer que a gente pense que foi ela. Nesta cidade, as duas coisas valem o mesmo até prova em contrário."]
], escolhas:[
{texto:"Guardar o bilhete e vasculhar os bancos da praça",para:"c1-praca-banco",custo:2,flag:"guardou-bilhete"},
{texto:"Trancar o carro e conferir as quatro portas",para:"c1-praca-banco",custo:0}
] },

"c1-praca-banco":{ cena:"cena-3", falas:[
["n","Os bancos da praça eram de ferro e madeira, dispostos em círculo em volta do coreto. Num deles, o mais próximo da igreja, havia restos da festa interrompida: um copo de papel, um pratinho com bolo desmanchado pela chuva e um guardanapo dobrado com capricho, protegido debaixo do prato."],
["p2","Isso aqui não é de hoje. Isso aqui é de muito antes."],
["p1","Vira. Devagar. Se estiver grudado, não força."],
["p2","É ela. É ela, só que mais nova. E olha quem está do lado dela, com a mão no ombro dela."],
["n","Ao lado da mulher, um homem de terno claro sorria para a câmera com a mão pousada no ombro dela, num gesto que podia ser carinho ou posse. Atrás deles, uma senhora de coque e olhar duro encarava a lente sem sorrir. {p1} aproximou a lanterna e leu, no canto inferior da foto, a data impressa em laranja, do jeito que as máquinas antigas faziam."]
], escolhas:[
{texto:"Guardar a foto com cuidado, dentro do envelope",para:"c1-foto-encontra",custo:1,pista:"foto"},
{texto:"Examinar a foto ali mesmo, sob a lanterna",para:"c1-foto-encontra",custo:1,pista:"foto",flag:"examinou-foto-praca"}
] },

"c1-foto-encontra":{ cena:"cena-3", falas:[
["n","A data dizia um ano de doze anos atrás. O mesmo intervalo que Cida tinha mencionado na cozinha, sem querer mencionar. Doze anos: o tempo de uma morte declarada, de uma mãe que morreu de desgosto, de uma cidade que aprendeu a não dizer um nome."],
["p1","Doze anos. A foto é de pouco antes de ela sumir. Olha a faixa atrás do grupo: 'Festa das Águas'."],
["p2","Festa das águas. O rio, o moinho, a praça com bandeirinha. A festa da padroeira é a mesma festa, só mudou de nome."],
["p2","Alguém riscou um nome daqui. Rasgando o papel de raiva, ou de medo."],
["n","Um sino bateu na torre, uma vez só, e os dois levantaram a cabeça ao mesmo tempo. O relógio marcava 20h17. A badalada não correspondia a nada, a menos que correspondesse a um aviso: alguém, na torre ou na sacristia, estava contando o tempo para eles."]
], escolhas:[
{texto:"Ir até a porta da igreja e escutar de perto",para:"c1-praca-igreja",custo:1},
{texto:"Ficar sob o coreto, longe das janelas, e pensar",para:"c1-praca-igreja",custo:2,flag:"pensou-coreto"}
] },

"c1-praca-igreja":{ cena:"cena-3", falas:[
["n","A porta principal da igreja era de madeira maciça, com ferragens pretas e um aviso pregado num quadro de vidro: horários de missa, uma rifa de uma bicicleta, um pedido de doação para o telhado. O aviso mais recente, impresso em papel branco e ainda seco atrás do vidro, anunciava uma assembleia extraordinária para o dia seguinte, às dez da manhã, no salão paroquial. Pauta: 'deliberação sobre as terras e águas comunais'."],
["p2","Terras e águas comunais. É isso que vão assinar amanhã."],
["p1","Comunais quer dizer de todo mundo. Da cidade inteira. E alguém quer vender o que é de todo mundo, com assinatura de testemunha de fora, se precisar."],
["n","Ao se afastarem da porta, {p2} percebeu um detalhe no quadro de avisos: entre os papéis, havia um espaço retangular mais claro na madeira, do tamanho exato de uma folha que tinha ficado ali muito tempo e fora arrancada havia pouco. Alguém estava recolhendo os papéis da cidade, um a um, antes da assembleia."]
], escolhas:[
{texto:"Fotografar o aviso da assembleia com o celular",para:"c1-praca-fim",custo:1,flag:"fotografou-aviso"},
{texto:"Memorizar a pauta e a hora, sem deixar registro",para:"c1-praca-fim",custo:0}
] },

"c1-praca-fim":{ cena:"cena-3", falas:[
["p2","A gente tem uma foto de doze anos atrás, um bilhete mandando não assinar nada e uma mulher que devia estar morta andando na chuva. Para uma parada de uma noite, está de bom tamanho."],
["p1","E ainda tem a reunião na sacristia, o cadeado novo no arquivo e a assinatura de amanhã."],
["p2","Você está fazendo a lista como quem vai ficar."],
["p1","Estou fazendo a lista como quem percebeu que ir embora também é uma decisão, e que ela tem dono. Se a gente sai antes da meia-noite, como ela pediu, a assembleia acontece do mesmo jeito, com outra testemunha qualquer."],
["p2","Então vamos juntar tudo, com calma, e decidir como gente grande. Sem correr, sem fugir e sem assinar nada."]
], escolhas:[
{texto:"Voltar à esquina da praça e reavaliar os caminhos",para:"c1-hub-investigacao",custo:2},
{texto:"Passar pela frente da igreja uma última vez",para:"c1-hub-investigacao",custo:1,flag:"repassou-igreja"}
] },

"c1-reuniao-foto":{ cena:"cena-3", falas:[
["n","Eles se sentaram nos degraus do coreto, onde o telhado de ferro segurava a chuva e a luz da lanterna criava um círculo pequeno e honesto no meio da praça escura. A foto foi posta sobre o envelope, como sobre uma mesa de trabalho, e os dois se inclinaram sobre ela com a seriedade de quem examina um documento, não uma lembrança."],
["p1","Vamos olhar direito, pedaço por pedaço. O que a foto conta que a gente ainda não viu?"],
["p1","Ela guardou isso tudo esse tempo. Ou alguém guardou por ela."],
["p2","E escolheu a gente para entregar. Dois estranhos que assinaram um livro. Ou ela está desesperada, ou a gente é exatamente o que ela precisava: gente de fora, sem dívida com ninguém daqui."]
], escolhas:[
{texto:"Examinar o verso e a lista de nomes riscada",para:"c1-foto-verso",custo:1},
{texto:"Examinar os rostos, um por um",para:"c1-foto-rostos",custo:2},
{texto:"Examinar a data e os detalhes da festa",para:"c1-foto-data",custo:1}
] },

"c1-foto-verso":{ cena:"cena-3", falas:[
["p2","Aqui. O nome dela está escrito e depois riscado por cima, várias vezes. Dá para ler por baixo do risco, se inclinar para a luz."],
["p1","Lê."],
["p2","Helena. Helena... o sobrenome está rasgado pelo lápis. Mas o nome é Helena."],
["p1","Alguém riscou o nome dela da foto. Mas não jogou a foto fora. Guardou, com o risco e tudo."],
["p2","Quem guarda uma foto riscada guarda a prova do risco. Isso aqui é um documento de apagamento. Alguém quis que a gente visse o apagamento, não só a foto."],
["n","Abaixo da lista, numa letra diferente, mais leve, havia uma anotação curta: 'antes da água subir'. Nada mais. {p1} repetiu a frase em voz baixa, e os dois olharam, sem combinar, para o rio que rugia atrás das casas."]
], escolhas:[
{texto:"Juntar o nome ao resto do que sabem",para:"c1-foto-conclusao",custo:1,flag:"sabe-nome-helena"},
{texto:"Copiar os nomes da lista no celular",para:"c1-foto-conclusao",custo:1,flag:"copiou-nomes"}
] },

"c1-foto-rostos":{ cena:"cena-3", falas:[
["n","Rosto por rosto, a foto foi entregando a cidade de doze anos atrás: o padre jovem, que hoje devia ser o padre velho da reunião na sacristia; o homem de terno claro, com a mão no ombro de Helena e o sorriso de quem se acha dono da cena; a senhora de coque, atrás, encarando a câmera como quem encara um adversário."],
["p2","Tem uma menina olhando para ela como quem olha para uma heroína. Quem é?"],
["p1","Pelo verso, a gente descobre. Mas repara: todo mundo na foto está olhando para a câmera, menos ela e menos a Lúcia. A Lúcia olha para a câmera como quem desafia. A menina olha para a Helena como quem espera uma ordem."],
["n","Helena, no centro da primeira fila, sorria com a boca fechada e os olhos muito abertos — os mesmos olhos da mulher na chuva. Doze anos tinham passado pelo rosto dela, mas não tinham apagado o jeito de olhar: direto, sem piscar, como quem já decidiu."]
], escolhas:[
{texto:"Juntar os rostos ao resto do que sabem",para:"c1-foto-conclusao",custo:1,flag:"reconheceu-rostos"},
{texto:"Procurar a menina da trança entre os nomes do verso",para:"c1-foto-conclusao",custo:2,flag:"procurou-menina"}
] },

"c1-foto-data":{ cena:"cena-3", falas:[
["n","A data impressa no canto da foto marcava um mês de festa, doze anos atrás. A faixa atrás do grupo dizia 'Festa das Águas', e as crianças seguravam bandeirinhas iguais às que agora pendiam encharcadas sobre a praça."],
["p1","A festa é a mesma. O rio, o moinho, a praça. Só o nome mudou para festa da padroeira."],
["p1","Arrancaram a placa, trocaram o nome da festa, riscaram o nome dela da foto. É um trabalho de apagamento feito com paciência, ao longo de anos."],
["n","{p2} virou a foto para a luz e viu, no canto inferior, uma marca de dobra antiga, como se a fotografia tivesse passado muito tempo dobrada dentro de um livro. Um livro de registro, talvez. Ou um livro de atas, onde se guarda o que não se pode perder nem mostrar."]
], escolhas:[
{texto:"Juntar a data ao resto do que sabem",para:"c1-foto-conclusao",custo:1,flag:"entendeu-festa"},
{texto:"Comparar a foto com a praça de hoje, detalhe a detalhe",para:"c1-foto-conclusao",custo:0,flag:"comparou-praca"}
] },

"c1-foto-conclusao":{ cena:"cena-3", falas:[
["n","A foto voltou para dentro do envelope, e o envelope, para o bolso interno da jaqueta de {p2}, junto ao coração, onde as coisas importantes viajam. Os dois ficaram um tempo olhando a praça vazia, com a sensação de que a noite tinha mudado de natureza: não era mais uma parada forçada numa cidade estranha. Era um prazo correndo."],
["p1","Recapitulando. Helena descobriu alguma coisa sobre as terras e as águas, doze anos atrás. Sumiu, foi dada como morta, e a cidade aprendeu a não falar dela. Agora ela voltou, na véspera de uma assembleia que vai decidir a venda dessas terras, e escolheu a gente para avisar."],
["p1","E a família Vasconcellos quer a venda, com a Lúcia mandando, o Caio sorrindo e o prefeito assinando o que puserem na frente dele."],
["p1","Mostrar é arriscar que ela avise alguém. Guardar é perder a chance de ver a verdade no rosto dela. Eu voto em ver o rosto dela."]
], escolhas:[
{texto:"Mostrar a foto a Cida e observar a reação",para:"c1-mostrar-cida",custo:2,flag:"decidiu-mostrar"},
{texto:"Guardar a foto e não revelar o que acharam",para:"c1-foto-escondida",custo:0,flag:"decidiu-esconder"}
] },

"c1-mostrar-cida":{ cena:"cena-2", falas:[
["n","Cida abriu a porta da cozinha antes da segunda batida, como se estivesse atrás dela o tempo todo. Tinha um xale sobre os ombros e uma vela acesa na mão, embora a luz elétrica estivesse funcionando. Gente que vive em cidade de rio aprende a não confiar na luz que vem de longe."],
["npc2","Vocês voltaram. A rua devolveu vocês, então."],
["p2","A rua devolveu a gente com uma coisa. A gente achou isto no banco da praça, protegido da chuva. Queríamos que a senhora visse."],
["npc2","Onde vocês arrumaram isso?"],
["p1","No banco, como eu disse. Alguém deixou para a gente achar."],
["npc2","Ela tinha esse vestido. Verde, com florzinha. A mãe dela fez. Eu lembro da mãe dela costurando na varanda, cantando baixo. Meu Deus. Meu Deus do céu."]
], escolhas:[
{texto:"Esperar em silêncio, deixando Cida falar no tempo dela",para:"c1-cida-ve-foto",custo:2},
{texto:"Perguntar, com gentileza, quem deixou a foto no banco",para:"c1-cida-ve-foto",custo:2,flag:"perguntou-quem-deixou"}
] },

"c1-cida-ve-foto":{ cena:"cena-2", falas:[
["npc2","Vocês querem saber quem deixou. Eu também quero. Porque quem guardou essa foto por doze anos guardou junto uma decisão, e decisão guardada tanto tempo, quando sai, sai para valer."],
["p2","Pode ter sido ela mesma. A Helena."],
["npc2","Eu guardei o que pude. Carta, recorte, nome anotado. Não mostrei para ninguém em doze anos, porque mostrar era perigoso e porque ninguém perguntava. Vocês são os primeiros que perguntam. Isso me assusta e me alivia na mesma medida."],
["p1","A senhora vai ajudar a gente?"],
["npc2","Vou ajudar do meu jeito, que é o jeito de quem tem que continuar morando aqui depois que vocês forem embora. Não peçam mais do que isso. E, pelo amor de Deus, não mostrem essa foto para o prefeito nem para a delegada antes de saberem de que lado cada um está."]
], escolhas:[
{texto:"Agradecer e prometer discrição com a foto",para:"c1-telefone-mudo",custo:0,flag:"cida-aliada"},
{texto:"Perguntar de que lado a delegada está",para:"c1-telefone-mudo",custo:2,flag:"perguntou-delegada"}
] },

"c1-foto-escondida":{ cena:"cena-3", falas:[
["n","Guardar a foto foi uma decisão tomada em voz baixa, no coreto, e executada com gestos pequenos: envelope no bolso, zíper fechado, mão conferindo o volume de tempos em tempos, como quem confere se o coração ainda bate."],
["p2","A gente não mostra para ninguém. Nem para a Cida, por enquanto. Quem deixou a foto escolheu a gente, não a cidade."],
["p1","Concordo. Mas a gente precisa de informação, e informação aqui só sai de conversa. A gente conversa sem mostrar a carta que tem na manga."],
["p2","Ela sabe. Não sei como, mas sabe."],
["n","O celular de {p2}, que estava sem sinal desde a estrada, vibrou de repente no bolso: uma única barra de rede, um único instante de conexão com o mundo de fora. Na tela, uma mensagem antiga, de horas atrás, perguntando se a viagem estava indo bem. Os dois olharam para aquilo como para um objeto de outra época."]
], escolhas:[
{texto:"Tentar responder antes que o sinal suma",para:"c1-telefone-mudo",custo:1,flag:"tentou-mensagem"},
{texto:"Guardar o celular e preservar a bateria",para:"c1-telefone-mudo",custo:0}
] },

"c1-telefone-mudo":{ cena:"cena-2", falas:[
["n","O sinal durou menos de um minuto. Tempo suficiente para a mensagem sair pela metade e para os dois perceberem, com um frio na barriga, que estavam de fato isolados: sem estrada, sem rede e, pelo que a noite vinha mostrando, sem a opção de simplesmente esperar o amanhecer fingindo que nada tinha acontecido."],
["p2","A gente está sozinho aqui dentro. Lá fora, a vida continua, mas não alcança a gente."],
["p2","Telefone morto, celular sem sinal, estrada alagada. Alguém desenhou essa noite com régua."],
["n","Como para responder, o sino da torre bateu outra vez, uma badalada só, grave e fora de hora. Eram 20h51. Os dois contaram os segundos até o eco morrer sobre o rio, e nenhum dos dois disse o que os dois estavam pensando: que as badaladas avulsas pareciam um código, ou um coração, ou uma contagem regressiva feita por alguém que não tinha outro jeito de avisar."]
], escolhas:[
{texto:"Ir até a torre e olhar a porta de perto",para:"c1-sino-errado",custo:1},
{texto:"Ficar na praça, contando as badaladas e os intervalos",para:"c1-sino-errado",custo:2,flag:"contou-badaladas"}
] },

"c1-sino-errado":{ cena:"cena-7", falas:[
["n","A torre do relógio subia atrás da igreja, estreita, com uma escada externa de ferro que levava a uma portinha no alto, onde ficava o mecanismo. A portinha estava fechada, mas a escada, molhada, tinha marcas recentes: o corrimão, lavado pela chuva, mostrava o brilho de mãos que tinham passado por ali havia pouco, levando a poeira embora."],
["p2","Alguém subiu aí hoje. Com chuva e tudo."],
["p1","Para acertar o relógio, para tocar o sino, ou para olhar a cidade de cima. Da torre se vê tudo: a praça, o rio, a estrada, o moinho."],
["p2","Você viu isso? O relógio está adiantando. Na nossa frente."],
["p1","Mecanismo velho faz isso. Ou alguém está mexendo lá dentro agora."],
["p2","Se o relógio adianta, a meia-noite chega mais cedo. E o prazo dela encurta."],
["p1","Então a gente não pode confiar na torre. A gente confia no nosso relógio e trata a meia-noite da cidade como se fosse antes. Por segurança."]
], escolhas:[
{texto:"Testar a escada da torre, degrau a degrau",para:"c1-tentar-sair",custo:1,flag:"testou-torre"},
{texto:"Afastar-se da torre e voltar à rua principal",para:"c1-tentar-sair",custo:2}
] },

"c1-tentar-sair":{ cena:"cena-1", falas:[
["n","Foi {p2} quem disse em voz alta o que os dois vinham adiando desde o aviso na chuva."],
["p2","A gente precisa testar a saída. Não para fugir. Para saber se fugir é uma opção. Se a ponte estiver boa, a gente decide com liberdade. Se estiver ruim, a gente decide sabendo que está preso, que é outra conversa."],
["p1","Concordo. Vamos até a ponte, devagar, com o carro. Se a água estiver alta, a gente volta."],
["n","Eles desceram a rua devagar, passaram pela padaria fechada, pela farmácia, pelo posto de saúde com a ambulância coberta por uma lona. Na saída da cidade, onde a rua virava estrada, havia uma placa nova, pintada à mão, fincada na lama: PONTE INTERDITADA. A tinta ainda estava fresca o bastante para a chuva fazê-la escorrer em fios vermelhos."]
], escolhas:[
{texto:"Seguir até a ponte, apesar da placa",para:"c1-estrada-bloqueada",custo:1},
{texto:"Parar e examinar a placa e a tinta fresca",para:"c1-estrada-bloqueada",custo:2,flag:"examinou-placa"}
] },

"c1-estrada-bloqueada":{ cena:"cena-5", falas:[
["n","A ponte era uma estrutura baixa de concreto, de uma pista só, sobre o trecho mais estreito do rio. Naquela noite, o rio tinha subido até lamber a parte de baixo do tabuleiro, e a água passava por cima da pista em lençóis intermitentes, carregando galhos que batiam nas muretas e giravam, presos, antes de serem levados."],
["n","Mas havia mais do que água fechando a ponte. Atravessada na entrada, presa com correntes às duas muretas, havia uma barreira de cavaletes de madeira com uma faixa refletiva. Os cavaletes eram novos, a corrente era nova e o cadeado, outra vez, era daquele modelo brilhante que os dois já tinham visto no arquivo e no portão da igreja."],
["p2","A água fecha a ponte. Mas alguém fez questão de fechar também com corrente. Para ninguém tentar, ou para ninguém voltar?"]
], escolhas:[
{texto:"Examinar a barreira e o cadeado de perto",para:"c1-barreira-examinar",custo:0},
{texto:"Esperar na margem, observando o outro lado",para:"c1-esperar-estrada",custo:2}
] },

"c1-barreira-examinar":{ cena:"cena-5", falas:[
["n","{p1} desceu do carro e foi até a barreira com a lanterna baixa. O cadeado era pesado, de latão, sem marca de ferrugem, e a corrente tinha elos grossos, daqueles que se compram em loja de ferragens da cidade grande. Não era material da prefeitura de Santa Bruma, que mal tinha dinheiro para a rifa da bicicleta."],
["p2","Isso é equipamento de quem veio de fora, ou de quem tem dinheiro dentro."],
["p2","Papel sem assinatura fechando a cidade. E amanhã, papel com assinatura vendendo a terra. A noite inteira é feita de papel."],
["p1","Fotografa isso. Carimbo, corrente, cadeado. Se um dia alguém disser que a ponte fechou sozinha, a gente mostra."],
["n","A foto saiu tremida, com a chuva na lente, mas saiu. Ao guardar o celular, {p1} ouviu, atrás deles, na estrada escura, o som inconfundível de um motor se aproximando devagar, sem faróis."]
], escolhas:[
{texto:"Apagar a lanterna e esperar o motor passar",para:"c1-retorno",custo:2,flag:"ouviu-motor"},
{texto:"Manter os faróis acesos e encarar quem vem",para:"c1-retorno",custo:0}
] },

"c1-esperar-estrada":{ cena:"cena-5", falas:[
["n","Eles esperaram na margem com o motor desligado, ouvindo o rio trabalhar contra a ponte. A água fazia um som de muitas vozes baixas, e de vez em quando um tronco batia no concreto com um baque surdo que subia pela sola dos pés."],
["p2","Você acha que ela sabia que a ponte estava assim? Quando mandou a gente sair antes da meia-noite?"],
["p1","Acho que ela sabia de tudo: da ponte, da corrente, da assembleia. O aviso não era um plano de fuga. Era um relógio que ela colocou na nossa cabeça. 'Antes da meia-noite' é o prazo de alguma coisa que vai acontecer, com a gente aqui dentro."],
["p2","Tem alguém lá. E respondeu no mesmo ritmo."],
["p1","Ou é coincidência, ou é código, ou é alguém testando a gente. Em qualquer caso, a gente acabou de anunciar que está aqui, acordado e prestando atenção."]
], escolhas:[
{texto:"Voltar para a cidade antes que a margem alague",para:"c1-retorno",custo:2,flag:"sinalizou-margem"},
{texto:"Esperar mais um pouco por outra resposta da luz",para:"c1-retorno",custo:1}
] },

"c1-retorno":{ cena:"cena-1", falas:[
["n","O caminho de volta para a cidade foi feito em silêncio, com os faróis varrendo a chuva e as casas fechadas desfilando dos dois lados como uma plateia que não aplaude. Eram 21h23 pelo relógio do carro. Pela torre, quem sabia."],
["p2","Então é oficial: a gente está preso em Santa Bruma até a água baixar ou alguém tirar a corrente."],
["p1","Preso é uma palavra forte. A gente está hospedado, com prazo e com plateia."],
["p2","A gente tem comitê de recepção."],
["n","O homem levantou a mão num aceno largo, de político em dia de feira, e deu dois passos para o meio da rua, obrigando o carro a parar. A chuva batia no guarda-chuva dele com um tamborilar alegre, completamente fora de lugar."]
], escolhas:[
{texto:"Parar e baixar o vidro para ouvir o homem",para:"c1-prefeito-encontro",custo:1},
{texto:"Parar mais longe e descer do carro, de pé na rua",para:"c1-prefeito-encontro",custo:1,flag:"desceu-carro"}
] },

"c1-prefeito-encontro":{ cena:"cena-1", falas:[
["npc3","Boa noite, boa noite! Vocês devem ser o casal da pousada da Cida. Eu sou o Rafael, prefeito aqui de Santa Bruma. Desculpem abordar assim, no meio da rua, mas com essa chuva a gente faz o que pode para cuidar das visitas."],
["p1","Boa noite, prefeito. A gente foi até a ponte ver a situação da estrada."],
["npc3","A ponte está interditada, infelizmente. Defesa civil, precaução, vocês entendem. O rio está bravo este ano. Mas não se preocupem: a cidade cuida de quem está nela. Amanhã a gente resolve, com calma, com café e com tudo no papel."],
["p2","O senhor sabia que a gente ia até a ponte?"],
["p1","E o senhor veio pessoalmente, de noite, na chuva, só para avisar da ponte?"],
["npc3","Vim porque amanhã é um dia importante para a cidade, e eu não quero visita preocupada nem visita curiosa demais. Quero visita descansada. Durmam bem, tomem o café da Cida, e depois do almoço a gente vê a estrada. Combinado?"]
], escolhas:[
{texto:"Perguntar sobre a corrente e o cadeado da ponte",para:"c1-prefeito-estrada",custo:1},
{texto:"Perguntar sobre a mulher que apareceu na rua",para:"c1-prefeito-mulher",custo:2},
{texto:"Aceitar o conselho e encerrar a conversa",para:"c1-prefeito-convite",custo:1}
] },

"c1-prefeito-estrada":{ cena:"cena-1", falas:[
["p1","A ponte tem uma corrente com cadeado novo, prefeito. E um papel de interdição sem assinatura. Isso é procedimento normal da defesa civil?"],
["npc3","Vocês repararam bem. Repararam bem demais para quem só foi ver a estrada."],
["p2","A gente repara em corrente quando está preso atrás dela."],
["npc3","Ninguém está preso. A corrente é para proteger vocês de tentar atravessar e acontecer uma tragédia. Já perdemos gente nesse rio. Gente boa. A cidade não aguenta outra perda, ainda mais de visita."],
["npc3","Amanhã, com a luz do dia, tudo se explica melhor. Papel, ponte, assembleia. Santa Bruma de noite assusta quem não conhece. De dia, é só uma cidadezinha com cheiro de café e de rio. Vocês vão ver."],
["p1","A gente espera ver mesmo, prefeito. Com tudo no papel, como o senhor disse."]
], escolhas:[
{texto:"Deixar Rafael ir e observar para onde ele vai",para:"c1-prefeito-convite",custo:1,flag:"apertou-prefeito"},
{texto:"Agradecer a preocupação e encerrar",para:"c1-prefeito-convite",custo:1}
] },

"c1-prefeito-mulher":{ cena:"cena-1", falas:[
["p2","Prefeito, uma mulher parou a gente na rua, na chuva, e mandou a gente sair da cidade antes da meia-noite. O senhor sabe quem pode ser?"],
["npc3","Mulher na chuva, de noite, falando coisa sem sentido... Santa Bruma tem uma ou outra pessoa com problema, infelizmente. A gente cuida, a família cuida, mas em noite de tempestade, às vezes escapa. Não deem importância."],
["p1","Ela sabia nossos nomes. Sabia que a gente assinou o livro da pousada."],
["npc3","Cidade pequena, já falei. O livro da Cida é quase um jornal. Todo mundo sabe quem chega."],
["npc3","Durmam bem. Amanhã é outro dia, e Santa Bruma sabe receber. Se precisarem de alguma coisa, a prefeitura é aquela casa de esquina, a de bandeira. Podem bater. De dia, claro. De noite, a gente descansa."],
["p2","De noite a cidade inteira descansa, pelo visto. Menos quem não descansa."]
], escolhas:[
{texto:"Deixar Rafael ir e observar para onde ele vai",para:"c1-prefeito-convite",custo:2,flag:"mencionou-mulher-prefeito"},
{texto:"Agradecer e encerrar a conversa na rua",para:"c1-prefeito-convite",custo:0}
] },

"c1-prefeito-convite":{ cena:"cena-1", falas:[
["n","Rafael entrou na caminhonete, deu ré com cuidado e desceu a rua principal devagar, com os faróis varrendo as fachadas. Não foi para a casa da bandeira, a da prefeitura. Dobrou na esquina da igreja e sumiu na direção da casa grande, do outro lado da praça, aquela cuja janela tinha se apagado quando a lanterna apontou para ela."],
["p2","Ele vai prestar contas. Para a dona Lúcia, aposto."],
["p1","Prefeito que sai de noite para acalmar visita e depois vai para a casa da matriarca. A cidade tem um organograma, e ele não está no topo."],
["p2","A gente tem uma foto, um bilhete, uma corrente na ponte e um prefeito nervoso. O que falta?"],
["p1","Falta saber o que vai ser assinado amanhã, quem vai assinar e o que a Helena descobriu doze anos atrás que fez ela sumir. E falta saber onde ela está agora, enquanto a cidade inteira finge dormir."],
["p2","O arquivo. Alguém está no arquivo, de vela, a essa hora."]
], escolhas:[
{texto:"Ir até o arquivo e olhar a janela de perto",para:"c1-delegada-passagem",custo:2},
{texto:"Esperar no carro, observando a praça",para:"c1-delegada-passagem",custo:0,flag:"esperou-carro"}
] },

"c1-delegada-passagem":{ cena:"cena-3", falas:[
["n","Antes que qualquer decisão virasse movimento, uma viatura entrou na praça sem sirene, só com os faróis baixos e o giroflex apagado. Era uma caminhonete antiga, com o brasão da polícia pintado na porta e lama até a metade das rodas. Ela deu a volta no coreto devagar, como quem faz ronda, e parou diante da igreja."],
["p2","Delegada Ramos, deve ser. A Cida falou dela."],
["p1","Ela sabe que a gente está aqui dentro. Ela está decidindo se vem falar ou se deixa a gente em paz."],
["p2","A delegada entra na reunião secreta sem bater. Ou ela faz parte, ou ela manda nela."],
["p1","Ou ela está contando quem está lá dentro. Nem todo mundo que entra numa sala está do lado da sala."]
], escolhas:[
{texto:"Aproveitar a praça vazia e ir ao arquivo",para:"c1-luz-arquivo",custo:2},
{texto:"Esperar a delegada sair da sacristia",para:"c1-luz-arquivo",custo:2,flag:"esperou-delegada"}
] },

"c1-luz-arquivo":{ cena:"cena-4", falas:[
["n","O arquivo municipal era um prédio baixo e comprido, colado à lateral da igreja, com janelas altas e grades finas. Na porta, uma placa de metal dizia ARQUIVO E REGISTRO — SANTA BRUMA, e embaixo, em letras menores, o horário de funcionamento: segunda a sexta, das oito às quatro. Nada ali devia estar aceso às dez da noite de uma tempestade."],
["p2","Tem um livro aberto lá dentro, com vela do lado. Alguém estava lendo, ou copiando, ou arrancando página."],
["p1","E saiu depressa, deixando a vela acesa. Ou ainda está lá dentro, no escuro, esperando a gente ir embora."],
["p2","Amanhã assinam a venda das terras. Hoje à noite, alguém mexe nos livros do arquivo, de vela, escondido. A gente não precisa ser detetive para ligar os pontos."],
["p1","Precisa ser testemunha. É isso que a gente é, desde que assinou aquele livro: testemunha. A questão é de qual lado a nossa assinatura vai contar."]
], escolhas:[
{texto:"Contornar o arquivo e procurar a porta dos fundos",para:"c1-gancho-final",custo:2,flag:"contornou-arquivo"},
{texto:"Voltar à pousada e guardar tudo o que viram",para:"c1-gancho-final",custo:1}
] },

"c1-gancho-final":{ cena:"cena-3", falas:[
["n","A chuva tinha virado uma garoa fina quando os dois voltaram para a esquina da praça. O relógio da torre marcava 22h05, ou dizia que marcava. O rio rugia atrás das casas. A cidade fingia dormir com todas as janelas, e cada janela fingia pior que a outra."],
["p2","Resumo da nossa primeira noite em Santa Bruma: uma mulher que devia estar morta mandou a gente sair antes da meia-noite. A ponte está fechada com corrente. Amanhã vão assinar a venda das terras e das águas de todo mundo. E alguém está mexendo nos papéis do arquivo, de vela, enquanto a cidade inteira se reúne escondida."],
["p1","E a gente tem uma foto de doze anos atrás com o nome dela riscado, e um bilhete mandando não assinar nada."],
["n","Do beco entre a igreja e o arquivo vieram três batidas numa madeira, nem fortes, nem fracas. No fundo do beco, uma silhueta de vestido escuro e cabelo comprido olhava para os dois."],
["npc1","Vocês ficaram."],
["p2","A gente ficou. A ponte está fechada, Helena."],
["npc1","Então escutem bem, porque eu só vou dizer uma vez. Amanhã, às dez, eles vão assinar a escritura. Se assinarem, a terra e a água deixam de ser da cidade para sempre. Eu tentei impedir isso doze anos atrás e paguei com a minha vida — a vida que eu tinha. Agora eu voltei para impedir de novo. E eu não consigo sozinha."],
["n","O sino da torre bateu uma vez, grave, fora de hora, e quando o eco morreu sobre o rio, o beco estava vazio outra vez. Restavam as pegadas na lama, a foto no bolso, o bilhete dobrado e uma cidade inteira fingindo dormir, enquanto o relógio — o da torre, o do carro, o da cabeça dos dois — contava os minutos que faltavam para a meia-noite."]
], escolhas:[
{texto:"Aceitar: ficar acordados e esperar a meia-noite",para:"c2-inicio",custo:2,flag:"aceitou-helena"},
{texto:"Voltar à pousada, mas de olhos abertos até meia-noite",para:"c2-inicio",custo:2,flag:"voltou-pousada-acordado"}
] }

} };
