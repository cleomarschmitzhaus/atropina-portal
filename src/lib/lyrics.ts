export interface TrackLyrics {
  title: string;
  credit?: string;
  isInstrumental?: boolean;
  badgeLabel?: string;
  instrumentalLabel?: string;
  lyrics: string;
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Normaliza o título da faixa removendo prefixos de banda/álbum, numeração inicial ("01 - ", "2. ")
 * e acentuação para garantir correspondência exata com os arquivos vindos do Google Drive.
 */
export function normalizeTrackKey(trackTitle: string): string {
  const withoutPrefix = trackTitle
    .replace(/^(?:atropina|legis\s+edax)\s*-\s*.*?\s*-\s*/i, '')
    .replace(/^\d+\s*[-–.]?\s*/, '')
    .replace(/\s*\((?:faixa\s*)?b[oô]nus\)\s*$/i, '')
    .trim();

  return normalizeText(withoutPrefix);
}

const SANTOS_DE_PORCELANA_LYRICS: Record<string, TrackLyrics> = {
  agonia: {
    title: 'Agonia',
    isInstrumental: true,
    lyrics: 'AGONIA (INSTRUMENTAL)',
  },
  fantasmas: {
    title: 'Fantasmas',
    lyrics: `Já começo a ver o que não é feito pra ver.
Os olhos mentem as verdades do peito que eu preciso esconder e esquecer.
O tormento da culpa gela meu sangue.
O invisível tão presente quanto à dor e o vigia perfeito em cada esconderijo.
O erro pode ser inconsciente mas a justiça sem forma sempre está presente.
A cilada fatal ao mais esperto acompanha o erro desde o primeiro momento.
Os fantasmas sem forma mas sempre medonhos.
Como a brisa suave que pode trazer a peste.
O castigo sorrateiro como a própria maldade.
Espectros do pavor do imperdoado.
Manchas na alma de qualquer pecador, onde o pecado é tão indefinido quanto a virtude.
Fantasmas da consciência!
Me corroem enquanto eu quiser ser cego.
Fantasmas que nem conheço!
Que mesmo criei e que não entendo.
Fantasmas que desesperam!
Não há escapatória ao nosso próprio espelho!`,
  },
  'a verdade absoluta': {
    title: 'A Verdade Absoluta',
    lyrics: `Do alimento vem a força, do sustento, a coragem.
E do medo, a invalidez, a loucura na vertigem.
Na mentira os fiéis encontram sua desculpa.
Na verdade da denúncia reina a opressão que cala.
A verdade absoluta, resoluta e morta!
Fidelidade, encravada, mofada, farta!
Da revolta, a nova idéia, da idéia, a obsessão.
E do erro, o placebo para a própria inanição.
O adequado como regra,a insensatez como a fuga.
Ou a vida numa régua, ou a fúria como a quebra.
A verdade absoluta, resoluta e morta!
Radicalismo, eufemismo do orgulho cego!
A verdade absoluta é a guerra que se trava.
O bom senso depurado no desespero é esmagado!
E o dogma da clausura nos enfraquece e silencia.
E a violência na ruptura nos concede a arrogância!
Aceite a loucura, a invalidez da exatidão.
O erro pode estimular, se lhe servir de uma lição!
Altivez!
Insensatez!
Alimentar a própria paranóia!
Que lhe destrói!
Minta!
Ou sinta!
O seu desejo de se entregar!
A verdade não é sua…
.
Não...
Não...
Não…
.
Sem mágoa!
Sem dor!
O obstáculo pode se transpor!
Mas nunca vai sumir!
Da consciência, da relutância!
Por se redimir!
Ao princípio e do erro…
.
Erro...
De se enganar...
Com a verdade`,
  },
  'santos de porcelana': {
    title: 'Santos de Porcelana',
    lyrics: `A crença que se cria como a lama na chuva
A crença que despedaça como a lama seca
A imagem ludibriosa que se vai e retorna
A verdade ociosa que nunca toma forma
Mentira escandalosa, sem prosa.
Estampada, indiferente, incontestado
Fama rígida na forma da glória do mesmo pó que suja a história
Imagem inerte ou aquela que chora
Nua, vestida, mas sempre com pudor , pudor que condena, sofrimento que gangrena
Os santos sorriem, os dízimos circulam
Belas paredes escondem, vidas que cegas labutam
Pelas belas promessas, pelas belas imagens
Um paraíso em festa, muma vida de miragens
Valores distorcidos, corrompidos, alusivos ao eterno sacrifício
De se render do nada , de aceitar o miserável ofício
Perdão divino inexplicável pelo pecado inafiançável
Tentar lustrar a bela cerâmica com as mãos sujas de lama
Os santos condenam, os dízimos se perdem
Entre paredes de glória e sangue, entre vidas perdidas no escuro
Pelas falsas promessas, pelas imagens avessas
Ao paraíso decadente que se faz sempre imponente
Estanque...
não respire...
não viva!
E afunde..
seus sonhos...
na lama!
Espere...
ela...
secar!
E sinta...
Sua liberdade...
Parar!!`,
  },
  'a chama acesa': {
    title: 'A Chama Acesa',
    lyrics: `Abra os olhos, sinta o ódio que o mundo gerou.
Mas apenas sinta, não o retribua.
Respire fundo, inspire o medo que você causou.
O temor é deles, a força é sua.
Todo momento, o seu tormento procura encontrar.
Sua fraqueza desapercebida.
Fique atento, não se permita nunca descansar.
Não se concededas chances de errar.
Espírito em chama, enxofre que emana, a revolta proclama, a liberdade profana.
Profana aos cegos, aos alienados.
A liberdade sua, como a carne nua, corre nas entranhas, a fornalha insinua.
Sua vez de atacar, de pegar o que é seu.
A chama acesa pela fúria.
A vasta força do renegado.
A bondade ilesa sempre dura.
Nossa defesa simples e pura.
Sofrer e arder e se conter na dor.
Esteja a liberdade onde for.
Explodir sem chorar, sem ao menos lutar.
Incinerar o sonho de sonhar.
Sonho real, sem mal, nosso humilde ideal.
Nossa bondade natural.
A fé livre, sincera, sem crença na quimera.
A paz que o espírito espera.
Enxertar a vontade, criar a coragem, derrubar a barreira, a atitude primeira.
Para não se perder, para não esquecer.
O sofrimento besta, a atitude lânguida, o intelecto impotente, o rumo perdido.
Nos fazem seus escravos, sempre silenciosos.
A chama que inflama a atitude por breve momento nos faz ver.
A chama que inflama é muito pouca.
Sozinha é incapaz de vencer`,
  },
  insolencia: {
    title: 'Insolência',
    lyrics: `Blasfêmias me nascem da boca.
Como o arroto de um porco saudável.
Me sinto forte, audaz, imbatível!
Desafio os medos que me aprisionam.
Sinto a força, desconheço o poder.
Desejando um final que nem posso prever!
A idéia moribunda e fétida.
Num meio irreal mas pomposo.
O tapete vermelho estendido ao leproso!
Realidade obscura, presunção buscando a cura.
É meu o poder, é minha a loucura!
Insolente quase inconsequente.
A certeza como simples orgulho.
A desgraça guardada é o meu pecúlio!
A graça do mundo desmoronando.
O sarcasmo da vida se esvaindo.
A demência de estar sempre afundando!
Esfacelo minha carne para estar nauseabundo.
O asqueroso que todos precisam ver.
Flagelado feliz por poder sofrer!
Nego e desprezo a ajuda.
Minto e destaco a jura.
É meu o poder, é minha a loucura!
Mentes doentes que criam o terror.
O horror gratuito contido na dor.
Na carne que sangra a nossa ambição!
E a minha insolência ridícula e cauta.
A minha blasfêmia insipiente e insipida.
Nada pode se não for com a razão!`,
  },
  'esperanca corrosiva': {
    title: 'Esperança Corrosiva',
    lyrics: `Seres sem rumo entregues ao acaso
Sentimento atordoante de solidão e desgosto
No reflexo dos olhos o horizonte limitado
A vista do fundo de um poço
Abastados ou pobres de espírito
Injustiçados e perdidos no mesmo ninho
Aglomerados, apertados e ao mesmo tempo sozinhos
Indecisos entre a esperança e o desespero
Sonho saudável, gratuito, se não for ambição
Sonhos coerentes com a própria fé
A hipocrisia do assumido poltrão
Que espera tudo dizendo que não quer!
Os degraus infindáveis da escada
Do que sonha mas não espera nada
Isolação sem dor, sem inveja
Tristeza é dor que se apega!
O sonho tenta, a fé alimenta
Hienas sorridentes
O sonho claro, a fé obscura
Sorriso sem dentes
Esperança é força do que não tenta
Carniça fácil
Esperanca individualista, corrosiva
Deteriora a paz!
A fé que embriaga, que cansa, mas vicia
O bando de hienas covardes só espera, se delicia
O riso do sarcasmo indica a presa, expõem o prêmio, o sonho como alvo
No atropelo, não será de ninguém e sempre sobrarão somente migalhas, corroídas`,
  },
  'o extremo enfermo': {
    title: 'O Extremo Enfermo',
    lyrics: `Morte, quem sabe a sorte.
O derradeiro corte na aflição.
Vida, nascida ferida.
Estúpida agonia, sem fim, sem razão.
Guerra, eterna guerra na terra.
Que sofre, que berra lamentos em efusão.
Porcos, em chiqueiros apertados.
Com os gritos degolados pelo gume da conformação.
E o extremo enfermo, sem voz, sem ação.
Sem mágoa nem noção do sofrimento salutar.
O choro da criança, sem berço, sem esperança.
Espera desesperada o enfermo acordar..
.
e encarar a morte!
A morte nas esquinas.
A morte sangrenta de chacinas.
A morte lenta e gradativa.
Morte mental e possessiva.
O herói que está morto.
O enfermo que imagina estar vivo.
A doença que esconde a verdade.
O inferno do enfermo acordado`,
  },
  'o medo e a farsa': {
    title: 'O Medo e a Farsa',
    lyrics: `Mastigo, engulo as palavras, sem dó, sem dor ao mentir pro meu peito
Meu sistema nervoso, ocioso, suporta e considera o meu mal
Engulo sem sentir o gosto, da derrota, do desprezo à mim mesmo
Nem vejo o poder que tenho, e retenho, me escondo em meu medo
A estupidez temerosa da sua própria farsa
Farsa sem escrúpulos, que não pode ter volta
O orgulho estampado mas nunca admitido bom senso condenado ao papel de culpado
Repudio, desprezo a bondade, tão boba, que não me traz riqueza
Destruo, corrompo a ação, é a minha presteza
Escolhi me entregar à pressão, decidi não ser bom e ser falso
Sendo assim me acabo, em mentiras, sou só mais um pedaço
A corrida ao "sucesso" não se faz de coragem
Se faz de medo e coragem mentida
Comprar a guerra e saber da derrota
Por motivos mundanos do nosso mundéu
Pegue seu troféu e o esconda
Esqueça a glória para não perdê-la
Do que vale o ouro em meio aos bandidos
A riqueza vigiada por um cão sem latidos
Mentir a si mesmo a bravura
Admitir ser doente sem cura
A vitória irreal, a derrota mental
Satisfação carnal, ilusão fatal!`,
  },
};

const PREGO_EM_CARNE_PODRE_LYRICS: Record<string, TrackLyrics> = {
  'vociferando sangue': {
    title: 'Vociferando Sangue',
    lyrics: `Na soberba e no ódio
O amor decesso
Sofrimentos em disfarces
Estúpido encômio
Corpo pobre esquecido
Sujo cálice quebrado
Velho pano malogrado
Sucumbido!!
Queimado!!
Pregos perfuram a carne
Infectada e fedida
Fogo eterno engole almas
Nuas...
Castradas...
Úmidas paredes, despedaçadas almas
Corre sangue velho, desprezível, fracassado
Alma libertada na doutrina queimada
Ódio pela vida disfarçado de amor
Ilusório, Inútil, indolente, insolente
Corre sangue sujo, declinante enfraquecido
Sombra libertada, velha casa queimada
Ódio pela vida disfarçado de amor
Em gélido espírito
Na madeira manchada
A olência de seu sangue
Em vozes…`,
  },
  'blasfemia eterna': {
    title: 'Blasfêmia Eterna',
    lyrics: `Somos sangue do oposto
Ácido bolçado
Pro verme decomposto
Mofo, Ódio
Blasfêmia Eterna
Blasfêmia
Somos parte da morte
A escuridão que domina
O extremo frio das geleiras
Fortaleza incrédula
Na fraqueza sagrada
O sangue regurgitado
Na carne deslembrada
A blasfêmia eterna`,
  },
  'lagrimas mortas': {
    title: 'Lágrimas Mortas',
    lyrics: `No velho prego sujo ressecado
Sangue insosso enferrujado
Desalmada e fétida madeira
A carne fria, algia odiosa
Seus olhos não nos enxergam
Lágrimas suas são falsas
Seu sofrimento é sem dor
Na fé a alma decessa
Lágrimas
Lágrimas mortas, lágrimas
Lágrimas
Lágrimas mortas
Passado e futuro extinguidos
Lágrimas em sangue
Carne comiserada e esquecida
A madeira fedida
Corroído pelas lágrimas insípidas
A voz tonificada na tortura
Lágrimas insossas
Lágrimas
Lágrimas mortas, lágrimas
Lágrimas
Lágrimas mortas`,
  },
  'prego em carne podre': {
    title: 'Prego em Carne Podre',
    lyrics: `O morto sentimento
O coração que cala
Do berço nasce o ódio
A carne está pregada
Desprezado mundo
Aniquilado em chamas
Finitudade envenenada
Mentes frias...
Cegadas
Engula-os, devore-os, invoque-os, lave-os
Em escuro sangue, aniquile-os nas sombras
Crucificado e oco
Vazio e asqueroso
O prego em carne podre
O coração que sangra
Convalescente e imundo
Madeira perfurada
Eternidade castigada
Cegas almas dominadas
Seus olhos pintados de preto
Suas roupas tingidas de sangue
Gritos estremecidos na fúria
Sonhos acorrentados na doutrina do caos
Engula-os
Devore-os
Invoque-os
Despreze-os`,
  },
  'gelida madeira': {
    title: 'Gélida Madeira',
    isInstrumental: true,
    badgeLabel: 'Vinheta',
    instrumentalLabel: 'Vinheta',
    lyrics: 'GÉLIDA MADEIRA (VINHETA)',
  },
  'anjo doentio': {
    title: 'Anjo Doentio',
    lyrics: `Dorme o anjo doentio
Apodrecido e esquecido
Na madeira empoeirada
Sobre o solo ensanguentado
Vozes frias lhe seduzem
Entre pregos e espinhos
Sua alma dominada
Sobre a escuridão da morte
Dançam a canção fatal
O anjo doentio
Medroso, cego e frio
Esquecido na cruz
O anjo doentio
Na ferrugem milenária
Queimo seu rosto gelado
Em sono profundo e eterno
Anjo
Anjo
Mofa o anjo, morto
Velho herdeiro, cego
Seu legado, sujo
Sacrifícios, falsos`,
  },
  'masmorra dos acoitados': {
    title: 'Masmorra dos Açoitados',
    credit: 'Luis Tomasini',
    lyrics: `Gritos estrondosos sufocados
Olhos arrancados pelas garras
Intolerância impondo a falsa verdade
Rastros gastos de desespero
Devastados
Esborcinados
Na piedade emudecidos
Ah
Acorrentados na masmorra
Espancados
Açoitados por covardes no desprezo
Nos olhares opressores o impuro sacerdote
Atrocidades cometidas
Almas soterradas
Inocentes torturadas
Carnes mutiladas
Sangue derramado
Medo sobreposto
Mente perturbada
Ira inflamada
Lágrimas extintas, roubadas sob tortura
Violência tolerada, aclamada
Sacerdotes abusivos, estuprando a pureza
Bela inocente violada sem defesa
Faces torturadas, deformadas, vingativas
Ódio florescendo, semeado em si
Nas pedras da masmorra, carregam a sua história
Arrastados na agonia, masmorra dos açoitados`,
  },
  'enfermidades torturadas': {
    title: 'Enfermidades Torturadas',
    lyrics: `Devoção falsificada
Perfurado amor anoso
Todo sangue derramado
Matança multiplicada
As Moléstias espalhadas
Mentes pravas castigadas
A morada que comporta
Enfermidades torturadas
Fúria, injúria, cinismo, moléstia
O amor abastardado
Amor azedo perfurado
Violência libertada
A Fúria exacerbada
Nevoas incorporadas
Crença cega enraizada
Desfaçatez desenrolada
Espesso prego depravado
Fúria, injúria, cinismo, moléstia`,
  },
  'delirios assombrados': {
    title: 'Delírios Assombrados',
    lyrics: `Sedados na escuridão
Delírios assombrados
A miséria lhe dominou
Na silenciosa dor
Em velhos ouvidos
Soam perecidas
Almas confinadas
Em funestos ouvidos
Ecoam vozes
Vidas confinadas esquecidas
Vidas confinadas
Tragédias construídas
Mazelas engordadas
Em sonhos profundos
Preguiça e vaidade
Da moral enfeitada
Violentos pesadelos
Perturbados pela dor
A mais leve das manchas
Da lama pesada
Sangue velho gelado
Contaminado
Afogado e afundado
Extremo ódio a si
Cicatrizam as feridas
Vidas assombradas`,
  },
  'hereditario fim': {
    title: 'Hereditário Fim',
    lyrics: `Dominação insciente
Submissão impotente
Oniausência escancarada
Delusão pluralizada
Doença massificada
Praga fria derramada
Seu pesadelo
O desespero
Em corpulenta fogueira
Incendiados
Sua derrota
Sua tragédia
Em paredes velhas pilhas de ossadas
Na sua dor
A compaixão
Sacrossanta corre a lágrima de sangue
Sua herança é leve longe de seu deus
Sua prole se liberta longe de seu deus
As amarras soltas longe de seu deus
Hereditário
A sua morte
O seu final
Sua extrema unção na pregação sangrada
Sua angustia
Sua derrota
Arruinado
Seu pecado é o meu prazer
Fúlgidos
No hereditário fim
Libertos
Puros
Vossa clemência infinita provida de seus males
Sua herança é leve longe de seu deus
Sua prole se liberta longe de seu deus
As amarras soltas longe de seu deus
Hereditário`,
  },
  'pensamento plano': {
    title: 'Pensamento Plano',
    lyrics: `Ainda que livres à luz da ciência
Alguns seguem escondidos
Nas sombras da ignorância
No obscurantismo dos cegos
Autoafirmação das piores escolhas
A crença na péssima ficção
Romantismo perdido nas trevas
Sob o domo da escuridão
Pensamento Plano
De cérebros achatados
Ilusões sob o domo ornamentado
De divindades cósmicas
Em constelações mortas
Ilusões sob o domo sufocante
A escolha pela limitação
Não pensar, somente rezar
O cabresto do bom cristão
A opressão tem forma circular
O pensamento pleno
Estancado no plano
A imaginação e o bom intento
Morrem sob o teto baixo
Pensamento Plano
De cérebros achatados
Ilusões sob o domo ornamentado
De divindades cósmicas
Em constelações mortas
Ilusões sob o domo sufocante`,
  },
};

const POROES_DAS_LUXURIAS_LYRICS: Record<string, TrackLyrics> = {
  'divino aborto': {
    title: 'Divino Aborto',
    isInstrumental: true,
    badgeLabel: 'Intro',
    instrumentalLabel: 'Intro',
    lyrics: 'DIVINO ABORTO (INTRO)',
  },
  'degeneradas civilizacoes': {
    title: 'Degeneradas Civilizações',
    lyrics: `Ao toque do sino rachado
Sino cansado
Ergue-se a cruz das mártires
Sobre degeneradas
Civilizações
Na melodia da trombeta
Do juízo final
Almas enfraquecidas
Almas abaladas
Perdidas em raciocínios proibidos
Pelas desordens dos sentimentos
Desordens dos julgamentos
No encontro de subterfúgios
Em busca de tranquilidade
Naquele que sabe colocar
Montanhas onde não as há
Antiguidade envelhecida
Civilizações degeneradas
Frias e assustadas,
Envenenadas
Aos olhos de uma serpente
Supérfluos seres enganados
Atacados, esmagados
Fracassados, engolidos`,
  },
  'prazer santificado': {
    title: 'Prazer Santificado',
    lyrics: `Na cegueira compaixão
Que a levam ao abismo
Julgamentos que devoram
Sentimentos sucumbidos
A beleza desprezível
Suja e banhada em sangue
Eternidade em pecado
De ódio doente e mortal
Almas aprisionadas
Corpos deformados
Almas batizadas
Prazer santificado
Corpos empobrecem
Lábios apodrecem
Palavras falsificadas
Corações envenenados
Na doutrina sangrada
Toda mentira sagrada
Excitação canonizada
O prazer santificado`,
  },
  'poroes das luxurias': {
    title: 'Porões das Luxúrias',
    lyrics: `Estupros ocultos em ruínas de ossadas
Prazeres proibidos que vedam a história
Paredes construídas recheadas de fetos
Volúpias louvadas em chuvas geladas de sangue
Prostituições sufocadas entre orgias
Almas consumidas, mal tratadas, sucumbidas
Espancadas no prazer, no desejo carnal
Degustado o sabor aguardando hora fatal
Madres abortaram
Renunciaram a si
Sangrentas luxúrias
Nos porões sagrados
Carnalidade em crimes
Devassidões sangrentas
Interminável exílio
Presas nos porões
Almas presas, abafadas, devoradas
Desfrutando do próprio desgaste
Salacidade entre paredes frias
A fúria infectada que brota da dor
Morte cruel, dolorosa, lenta e sofrida.
O despudor envenenado em troca de favor.
Sedução, encantamento, corpos desmembrados.
Lascívias escondidas, sanguinário fim.`,
  },
  'aflicao final': {
    title: 'Aflição Final',
    lyrics: `No desejo carnal que ressurge
Sua alma geme maldosamente
Seu corpo amaldiçoado treme
Enrolado em lençóis de luxúrias
Árdua luta em manter-se consciente
A segundos de se entregar
E parar pra poder degustar
A longa dor que antecede o final
Paraliso os últimos movimentos
E absorvo a maldade que vaza
Do veneno que está em seu sangue
Delicio sua dor e agonia
Lâminas que rasgam os seus pulsos
Cortam seu corpo ao meio
E no beijo da despedida
Surge a morte sua nova amante
Corpos apodrecem em porões de paredes espessas
Despidos, sofridos no santificado ódio extremo
Crendo no anseio compensando a eterna amargura
Preso às palavras que escondem a malevolência`,
  },
  'decadencia irreversivel': {
    title: 'Decadência Irreversível',
    lyrics: `Falsidade no instinto.
Explícito na face.
Pessimismo, sofrimento.
Mente envenenada.
Mentiras prazerosas.
No ódio, traição.
Na sede a vingança.
O poder e a ganância.
Aridez, inquietação.
Acabado, empobrecido.
Enfermo enfraquecido.
Na mórbida prisão.
No vazio da memória.
Transtornos conturbados.
Em seus dogmas afogados.
Na decadência irreversível.
A doença incurável.
Anímica disposição.
Condicionada à morte.
Penosa amargura.
Na dor, a aflição.
Martírio que aumenta.
Fraqueza que tormenta.
Na morte a punição.
Triste e sufocado em paredes frias....
Desolado, amargurado, enfermo.
Enlouquecido, preso ao passado....
Na decadência irreversível, próximo do fim.
Mergulhado em banhos de luxúrias....
Sonhos afogados, abafados na dor.`,
  },
  'calice blasfemico': {
    title: 'Cálice Blasfêmico',
    lyrics: `Com a força que domina
Seu corpo e sua mente
Amargurado, acovardado, devorado, aniquilado
Sua alma dominada
Em porões aprisionados
Corrompido, apodrecido, corpo batizado
No vinho sanguinário
Blasfêmia derramada
Suicídio soterrado, acobertado, abafado
Hóstias consumidas
Sabores degustados
Mal que percorre é vomitado regurgitado
Sufocados no silêncio
Corrompidos na paixão
Em paredes construídas
Mortes escondidas
Sonhos afogados
No suplício infernal
Com a força que domina
Seu corpo e sua mente
Amargurado, acovardado, devorado, aniquilado
Sua alma dominada
Em porões aprisionados
Corrompido, apodrecido, corpo batizado
No vinho sanguinário
Blasfêmia derramada
Suicídio soterrado, acobertado, abafado
Hóstias consumidas
Sabores degustados
Mal que percorre é vomitado regurgitado
Percorre sobre o cálice o vinho sanguinário
Batizado pelo ódio, sufocado pela dor
Ódio
Sangue
Dor
Cálice blasfêmico`,
  },
  'cordas em sangue': {
    title: 'Cordas em Sangue',
    isInstrumental: true,
    badgeLabel: 'Vinheta',
    instrumentalLabel: 'Vinheta',
    lyrics: 'CORDAS EM SANGUE (VINHETA)',
  },
  'lento suicidio': {
    title: 'Lento Suicídio',
    lyrics: `Registro nas velhas paredes.
Intransponível abismo que prevejo.
Do veneno que circula rapidamente.
Nas minhas veias apodrecidas pelo ódio.
Sacrificada liberdade, Consciência enfraquecida, viciada.
O Profundo pessimismo dominante e incurável.
A paixão que se transforma no anseio em morrer.
Ódio doentio.
Apatia eterna.
Escárnio de si.
Jejum, castidade.
Alma escravizada.
Lento Suicídio.
Apatia eterna.
Ódio doentio.
Alma escravizada.
Lento Suicídio.
Registro em minha fraca pele.
Sinais de que já me transformaram.
Minha vida naufragada, degenerada.
A profunda moléstia no final amargurado.
Delirado pela negação a si próprio.
Contaminado por resíduos de abortados.
Escondidos e abafados pela solidão.
Possuído pelo santificado sofrimento.
Apatia eterna.
Ódio doentio.
Alma escravizada.
Lento Suicídio`,
  },
  'funeral eterno': {
    title: 'Funeral Eterno',
    lyrics: `Suspendio animae Ostendere in finem In funere vitam aeternam
Cordas frias silenciam
Crenças falsas e falidas
No pesadelo em que você se esconde
Desesperadas almas enforcadas
Medos e angustias
Amaldiçoam sua alma
Atormentam sua vida
Revelam o fim
Almas sucumbidas
Almas massacradas
Mergulhadas em sangue
Num sono eterno
Almas sangradas
Almas geladas
Na eterna escuridão
O funeral eterno
A inocência queimada
Num passado obscuro
Chora a própria morte
Lambendo a própria ferida
Vozes vomitam o mal
Onde não há mais vidas
Estamos todos mortos
Afogados num banho de ódio
Almas sucumbidas
Almas massacradas
Mergulhadas em sangue
Num sono eterno
Almas sangradas
Almas geladas
Na eterna escuridão
O funeral eterno`,
  },
  'santos de porcelana': {
    title: 'Santos de Porcelana (Bônus)',
    lyrics: `A crença que se cria como a lama na chuva
A crença que despedaça como a lama seca
A imagem ludibriosa que se vai e retorna
A verdade ociosa que nunca toma forma
Mentira escandalosa sem prosa
Estampada, indiferente, incontestada
Fama rígida na forma da glória
Do mesmo pó que suja a história
Imagem inerente ou aquela que chora
Nua, vestida, mas sempre com pudor
Pudor que condena
Sentimento que gangrena
Os santos sorriem
Os dízimos circulam
Belas paredes escondem
Vidas que cegas labutam
Pelas belas promessas
Pelas belas imagens
Um paraíso em festa
Numa vida de miragens
Valores distorcidos, corrompidos
Alusivos ao eterno sacrifício
De se render ao nada
De aceitar o miserável ofício
Perdão divino inexplicável
Pelo pecado inafiançável
Tentar lustrar a bela cerâmica
Com as mãos sujas de lamas
Os santos condenam
Os dízimos se perdem
Entre paredes de glória e sangue
Entre vidas perdidas no escuro
Pelas falsas promessas
Pelas imagens avessas
Ao paraíso decadente
Que sempre se faz imponente
Estanque, não respira, não viva
E afunde seus sonhos na lama
E espere ela secar
E sinta sua liberdade parar`,
  },
};

const ALBUM_LYRICS_MAP: { matchAlbum: string; tracks: Record<string, TrackLyrics> }[] = [
  {
    matchAlbum: 'santos de porcelana',
    tracks: SANTOS_DE_PORCELANA_LYRICS,
  },
  {
    matchAlbum: 'poroes das luxurias',
    tracks: POROES_DAS_LUXURIAS_LYRICS,
  },
  {
    matchAlbum: 'prego em carne podre',
    tracks: PREGO_EM_CARNE_PODRE_LYRICS,
  },
];

/**
 * Retorna a letra correspondente à faixa dentro do álbum informado,
 * ou `null` caso o álbum/faixa ainda não possua letra cadastrada.
 */
export function getTrackLyrics(albumTitle: string | undefined, trackTitle: string): TrackLyrics | null {
  if (!albumTitle || !trackTitle) return null;

  const normalizedAlbum = normalizeText(albumTitle);
  const albumEntry = ALBUM_LYRICS_MAP.find((entry) => normalizedAlbum.includes(entry.matchAlbum));
  if (!albumEntry) return null;

  const trackKey = normalizeTrackKey(trackTitle);
  return albumEntry.tracks[trackKey] || null;
}
