// Aulas de gramática (técnica 4P do CAIZ) e flashcards para o Anki. {texto} = destaque.
import { GRAMMAR_PHASE2 } from "./grammar2"
import type { GrammarLesson, WeekId } from "./types"

const GRAMMAR_PHASE1: Record<"s1" | "s2" | "s3" | "s4" | "s5" | "s6" | "s7", GrammarLesson> = {
 "s1": {
  "short": "Perfecto vs. indefinido",
  "title": "Pretérito perfecto (he hablado) vs. pretérito indefinido (hablé)",
  "cardFormats": "Formatos escolhidos: escolha entre opções (o ponto difícil é decidir qual tempo usar) + correção de erro (para os marcadores que brasileiros trocam).",
  "html": "\n<div class=\"tip\">Por que essa gramática existe? O espanhol da Espanha separa o passado <strong>ligado ao presente</strong> (hoy, este año, ya, alguna vez) do passado <strong>fechado e datado</strong> (ayer, en 2020, el año pasado). Em português usamos quase sempre um tempo só (\"fui\"), por isso é o erro nº 1 de brasileiros.</div>\n\n<h2>1. Formas</h2>\n<table><tr><th></th><th>Perfecto: haber + particípio</th><th>Indefinido (regulares)</th></tr>\n<tr><td>yo</td><td>he hablado</td><td>hablé · comí · viví</td></tr>\n<tr><td>tú</td><td>has hablado</td><td>hablaste · comiste · viviste</td></tr>\n<tr><td>él/ella/usted</td><td>ha hablado</td><td>habló · comió · vivió</td></tr>\n<tr><td>nosotros/as</td><td>hemos hablado</td><td>hablamos · comimos · vivimos</td></tr>\n<tr><td>vosotros/as</td><td>habéis hablado</td><td>hablasteis · comisteis · vivisteis</td></tr>\n<tr><td>ellos/ustedes</td><td>han hablado</td><td>hablaron · comieron · vivieron</td></tr></table>\n<p><strong>Particípios irregulares:</strong> hecho (hacer), dicho (decir), visto (ver), puesto (poner), vuelto (volver), escrito (escribir), abierto (abrir), roto (romper), muerto (morir).</p>\n<p><strong>Indefinidos irregulares mais frequentes:</strong> fui (ser/ir), tuve (tener), estuve (estar), hice / hizo (hacer), dije (decir), pude (poder), puse (poner), vine (venir), quise (querer), supe (saber); dar → di, dio; ver → vi, vio. <em>Sem acento nos irregulares:</em> tuve, hizo, dijo.</p>\n\n<h2>2. Quando usar cada um</h2>\n<table><tr><th>Pretérito perfecto (he ido)</th><th>Pretérito indefinido (fui)</th></tr>\n<tr><td>Período que ainda não terminou: <em>hoy, esta mañana, esta semana, este mes, este año, últimamente</em></td><td>Período terminado: <em>ayer, anteayer, anoche, la semana pasada, el año pasado, en 2019, hace dos días, el lunes</em></td></tr>\n<tr><td>Experiências sem data: <em>alguna vez, nunca, ya, todavía no, dos veces</em></td><td>Fatos datados, biografias: <em>nació en 1990, se casó en 2015</em></td></tr>\n<tr><td><span class=\"ex\">Esta semana <strong>he ido</strong> al gimnasio tres veces.</span></td><td><span class=\"ex\">La semana pasada <strong>fui</strong> al gimnasio tres veces.</span></td></tr>\n<tr><td><span class=\"ex\">¿<strong>Has comido</strong> paella alguna vez?</span></td><td><span class=\"ex\"><strong>Comí</strong> paella por primera vez en Valencia, en 2024.</span></td></tr></table>\n<div class=\"tip\">Regra prática: <strong>olhe o marcador de tempo</strong>. Se o período inclui o \"agora\" (este/esta, hoy, ya) → perfecto. Se é um ponto fechado no passado (ayer, pasado, hace, en + data) → indefinido. Sem marcador, pergunte: \"falo de uma experiência da vida ou de um momento concreto?\"</div>\n<p><strong>Atenção:</strong> \"hace + tempo\" (hace dos años) pede indefinido: <em>Me mudé a Sevilla hace tres meses.</em> Mas \"desde hace\" fala de algo que continua (semana 3): <em>Vivo aquí desde hace tres meses.</em></p>\n\n<h2>3. ⚠️ Erros típicos de brasileiros</h2>\n<ul>\n<li>✗ <em>Hoy fui al médico</em> → ✓ <strong>Hoy he ido</strong> al médico (na Espanha; na América Latina se ouve \"fui\").</li>\n<li>✗ <em>Ayer he ido al cine</em> → ✓ <strong>Ayer fui</strong> al cine.</li>\n<li>✗ <em>¿Ya fuiste a Granada?</em> (soa latino-americano) → ✓ <strong>¿Ya has ido</strong> a Granada?</li>\n<li>✗ <em>Yo hize / él hició</em> → ✓ <strong>hice / hizo</strong>.</li>\n<li>✗ <em>He abrido, he rompido</em> → ✓ <strong>he abierto, he roto</strong>.</li>\n</ul>\n\n<h2>4. Elaboração (passo 1.4 do 4P)</h2>\n<ul>\n<li><strong>Comparação:</strong> o \"perfecto\" espanhol se parece com o <em>present perfect</em> do inglês (I have been / I went), que você já estuda no B1 de inglês. Não se parece com o \"tenho ido\" do português (que é repetição!).</li>\n<li><strong>Conexões:</strong> onde mais o espanhol usa \"haber\"? No pluscuamperfecto (había ido) e no \"hay\". O particípio é o mesmo dos adjetivos: la puerta está <em>abierta</em>.</li>\n<li><strong>Lógica:</strong> o perfecto diz ao ouvinte \"isso ainda importa agora\". \"He perdido las llaves\" = ainda estou sem elas.</li>\n</ul>\n\n<h2>5. Autoquestionamento</h2>\n<ul>\n<li>Consigo explicar a diferença para alguém que nunca viu, em 2 frases?</li>\n<li>Por que \"esta mañana\" pode pedir perfecto às 11h e às 20h? (A manhã ainda faz parte de \"hoje\".)</li>\n<li>Quais 10 particípios/indefinidos irregulares eu sei de memória?</li>\n<li>Que erro um brasileiro comete com \"ya\" e \"todavía no\"?</li>\n</ul>\n\n<h2>6. Blurting (feche a aula e escreva)</h2>\n<p>Sem olhar: (1) formas de haber; (2) 6 particípios irregulares; (3) 6 indefinidos irregulares; (4) 5 marcadores de cada tempo; (5) 2 exemplos seus. Depois corrija com a aula.</p>\n\n<h2>7. Exercícios</h2>\n<ol>\n<li>Este año ______ (viajar, yo) mucho por Andalucía.</li>\n<li>El año pasado ______ (viajar, yo) a Portugal.</li>\n<li>¿______ (estar, tú) alguna vez en Cádiz?</li>\n<li>Anoche ______ (hacer, nosotros) una cena en casa.</li>\n<li>Todavía no ______ (ver, yo) la última película de Almodóvar.</li>\n<li>Mi abuelo ______ (nacer) en 1945 y ______ (morir) en 2020.</li>\n<li>Hace dos semanas ______ (romperse) mi móvil y esta mañana ______ (comprar, yo) uno nuevo.</li>\n</ol>\n<details class=\"reveal\"><summary>Ver respostas</summary>\n<ol><li>he viajado</li><li>viajé</li><li>Has estado</li><li>hicimos</li><li>he visto</li><li>nació · murió</li><li>se rompió · he comprado</li></ol></details>\n\n<h2>8. Produção oral (passo 3)</h2>\n<p>Grave 2 minutos: \"¿Qué has hecho este año que no habías hecho nunca?\" e depois \"¿Qué hiciste el verano pasado?\". Ouça e conte quantas vezes trocou os tempos.</p>",
  "cards": [
   {
    "type": "escolha",
    "f": "Ayer ______ al médico. (he ido / fui)\nPeríodo terminado ou que inclui o agora?",
    "b": "{fui}\nIndefinido com marcador fechado (ayer).\nAyer fui al médico y me dijo que estaba bien."
   },
   {
    "type": "escolha",
    "f": "Hoy ______ al médico. (he ido / fui) — falando na Espanha",
    "b": "{he ido}\nPerfecto: 'hoy' ainda não terminou.\nHoy he ido al médico y ahora estoy en casa."
   },
   {
    "type": "escolha",
    "f": "¿______ alguna vez paella? (Has comido / Comiste)\nExperiência de vida ou momento concreto?",
    "b": "{Has comido}\nPerfecto para experiências sem data (alguna vez, nunca).\n¿Has estado alguna vez en Granada?"
   },
   {
    "type": "escolha",
    "f": "Me mudé a Sevilla ______ tres meses. (hace / desde hace)",
    "b": "{hace}\nhace + tempo + indefinido = há (momento pontual).\nLlegué hace tres meses. ≠ Vivo aquí desde hace tres meses."
   },
   {
    "type": "escolha",
    "f": "Este mes ______ dos exámenes. (he tenido / tuve)",
    "b": "{he tenido}\nPerfecto: 'este mes' inclui o presente.\nEste año he viajado mucho."
   },
   {
    "type": "escolha",
    "f": "En 2023 ______ la carrera de Biología. (he terminado / terminé)",
    "b": "{terminé}\nIndefinido: data fechada (en + ano).\nNació en 1998 y se mudó a España en 2026."
   },
   {
    "type": "escolha",
    "f": "—¿Ya has ido a las Setas? —No, todavía no ______. (fui / he ido)",
    "b": "{he ido}\n'Ya' e 'todavía no' pedem perfecto na Espanha.\nTodavía no he probado el salmorejo."
   },
   {
    "type": "escolha",
    "f": "La semana pasada ______ muy cansada. (he estado / estuve)",
    "b": "{estuve}\nIndefinido com 'la semana pasada' (período fechado).\nEl lunes estuve en casa todo el día."
   },
   {
    "type": "escolha",
    "f": "Últimamente ______ poco. (dormí / he dormido)",
    "b": "{he dormido}\nPerfecto: 'últimamente' chega até agora.\nÚltimamente he salido mucho."
   },
   {
    "type": "correcao",
    "f": "Qual o erro? Como corrigir?\n'Ayer he visto a Lucía en el centro.'",
    "b": "Perfecto com marcador fechado.\n✓ {Ayer vi} a Lucía en el centro.\n(ayer, anoche, el lunes → indefinido)"
   },
   {
    "type": "correcao",
    "f": "Qual o erro? Como corrigir?\n'Esta mañana hice la compra.' (dito às 13h, na Espanha)",
    "b": "Na Espanha, 'esta mañana' (parte de hoy) pede perfecto.\n✓ Esta mañana {he hecho} la compra."
   },
   {
    "type": "correcao",
    "f": "Qual o erro? Como corrigir?\n'He abrido la ventana porque hace calor.'",
    "b": "Particípio irregular.\n✓ He {abierto} la ventana.\n(abrir → abierto, romper → roto, volver → vuelto)"
   },
   {
    "type": "correcao",
    "f": "Qual o erro? Como corrigir?\n'El año pasado él hició un curso de cocina.'",
    "b": "Indefinido irregular de hacer.\n✓ El año pasado {hizo} un curso de cocina.\n(hice, hiciste, hizo — sem acento)"
   },
   {
    "type": "correcao",
    "f": "Qual o erro? Como corrigir?\n'¿Qué has hecho el fin de semana pasado?'",
    "b": "'pasado' fecha o período → indefinido.\n✓ ¿Qué {hiciste} el fin de semana pasado?"
   },
   {
    "type": "correcao",
    "f": "Qual o erro? Como corrigir?\n'Nunca estuve en Portugal, pero quiero ir.'",
    "b": "Experiência de vida até agora → perfecto (Espanha).\n✓ Nunca {he estado} en Portugal."
   },
   {
    "type": "correcao",
    "f": "Qual o erro? Como corrigir?\n'Mis padres han venido a verme hace dos semanas.'",
    "b": "'hace + tempo' pede indefinido.\n✓ Mis padres {vinieron} a verme hace dos semanas."
   }
  ]
 },
 "s2": {
  "short": "Imperfecto y contraste",
  "title": "Pretérito imperfecto (hablaba) e o contraste com o indefinido (+ estaba + gerundio)",
  "cardFormats": "Formatos escolhidos: completar lacunas com contexto (o imperfecto tem funções bem definidas) + escolha entre opções (para o contraste imperfecto × indefinido, o ponto mais difícil).",
  "html": "\n<div class=\"tip\">Por que existe? Para narrar, o espanhol separa o <strong>cenário</strong> (como as coisas eram: imperfecto) dos <strong>acontecimentos</strong> (o que aconteceu: indefinido). Pense num filme: o imperfecto é o cenário e a câmera parada; o indefinido é a ação que faz a história andar.</div>\n\n<h2>1. Formas (quase tudo regular!)</h2>\n<table><tr><th></th><th>-AR (llamar)</th><th>-ER / -IR (comer, salir)</th></tr>\n<tr><td>yo</td><td>llam<strong>aba</strong></td><td>com<strong>ía</strong> · sal<strong>ía</strong></td></tr>\n<tr><td>tú</td><td>llam<strong>abas</strong></td><td>com<strong>ías</strong></td></tr>\n<tr><td>él/ella</td><td>llam<strong>aba</strong></td><td>com<strong>ía</strong></td></tr>\n<tr><td>nosotros</td><td>llam<strong>ábamos</strong></td><td>com<strong>íamos</strong></td></tr>\n<tr><td>vosotros</td><td>llam<strong>abais</strong></td><td>com<strong>íais</strong></td></tr>\n<tr><td>ellos</td><td>llam<strong>aban</strong></td><td>com<strong>ían</strong></td></tr></table>\n<p><strong>Só 3 irregulares:</strong> ser → era, eras, era, éramos, erais, eran · ir → iba, ibas, iba, íbamos… · ver → veía, veías… · E: hay → <strong>había</strong>.</p>\n\n<h2>2. Funções do imperfecto (as 8 da aula)</h2>\n<table>\n<tr><td>1. Idade</td><td>Tenía cinco años cuando nos mudamos.</td></tr>\n<tr><td>2. Clima</td><td>Hacía mucho calor y no había nadie en la calle.</td></tr>\n<tr><td>3. Existência (hay → había)</td><td>En mi barrio había un parque enorme.</td></tr>\n<tr><td>4. Descrição de lugares</td><td>La casa era pequeña pero muy luminosa.</td></tr>\n<tr><td>5. Hora</td><td>Eran las tres de la madrugada.</td></tr>\n<tr><td>6. Descrição de pessoas</td><td>Mi abuela era muy cariñosa y llevaba gafas.</td></tr>\n<tr><td>7. Sentimentos e estados</td><td>Estaba nerviosa y tenía miedo.</td></tr>\n<tr><td>8. Pensamentos</td><td>Pensaba que era una broma.</td></tr>\n<tr><td>+ Hábitos no passado</td><td>De pequeña <strong>solía</strong> / iba a la playa todos los veranos.</td></tr>\n</table>\n\n<h2>3. O contraste na narração</h2>\n<table><tr><th>Imperfecto: cenário (como era)</th><th>Indefinido: ação (o que aconteceu)</th></tr>\n<tr><td>Hacía sol, <strong>estaba</strong> en la terraza…</td><td>…y de repente <strong>empezó</strong> a llover.</td></tr>\n<tr><td><strong>Eran</strong> las once y yo <strong>dormía</strong>…</td><td>…cuando <strong>sonó</strong> el teléfono.</td></tr>\n<tr><td>No <strong>conocía</strong> a nadie en Sevilla.</td><td>Un día <strong>conocí</strong> a Lucía en clase.</td></tr></table>\n<p><strong>Estaba + gerundio</strong> = ação em andamento interrompida: <em>Estaba duchándome cuando llegó el paquete.</em></p>\n<div class=\"tip\">Teste rápido: pergunte \"e então, o que aconteceu?\". Se a frase responde (aconteceu algo, a história avança) → indefinido. Se só descreve a situação (a história fica parada) → imperfecto.</div>\n<p><strong>Verbos que mudam de sentido:</strong> <em>conocía</em> (já conhecia) × <em>conocí</em> (conheci, primeira vez); <em>sabía</em> (sabia) × <em>supe</em> (fiquei sabendo); <em>tenía que ir</em> (tinha que ir, não se sabe se foi) × <em>tuve que ir</em> (tive que ir e fui).</p>\n\n<h2>4. ⚠️ Erros típicos de brasileiros</h2>\n<ul>\n<li>✗ <em>Cuando fui pequeña vivía en Minas</em> → ✓ Cuando <strong>era</strong> pequeña (descrição/idade).</li>\n<li>✗ <em>Ayer hizo mucho calor y entonces me quedaba en casa</em> → ✓ Ayer hacía mucho calor y me <strong>quedé</strong> en casa (a decisão é uma ação).</li>\n<li>✗ <em>Hubo mucha gente en la fiesta</em> (descrição) → ✓ <strong>Había</strong> mucha gente.</li>\n<li>Acento: com<strong>í</strong>a, viv<strong>í</strong>amos, llam<strong>á</strong>bamos (sem acento: llamaba).</li>\n</ul>\n\n<h2>5. Elaboração</h2>\n<ul>\n<li><strong>Comparação:</strong> aqui o português ajuda! O imperfeito brasileiro (eu morava, era) funciona quase igual. A diferença está no espanhol ser mais rígido: descrição SEMPRE no imperfecto.</li>\n<li><strong>Conexões:</strong> o imperfecto também aparece em pedidos educados: <em>Quería un café, por favor</em> (semana 5: cortesia).</li>\n<li><strong>Lógica:</strong> sem o imperfecto, uma história seria só uma lista de ações sem contexto.</li>\n</ul>\n\n<h2>6. Autoquestionamento</h2>\n<ul>\n<li>Quais são as 8 funções do imperfecto? Dou um exemplo meu para cada uma?</li>\n<li>Por que \"conocí\" e \"conocía\" não significam o mesmo?</li>\n<li>Em \"Estaba en la ducha cuando llamaste\", qual parte é cenário e qual é ação?</li>\n</ul>\n\n<h2>7. Exercícios</h2>\n<p>Conjugue no imperfecto ou no indefinido:</p>\n<ol>\n<li>Cuando ______ (tener, yo) diez años, ______ (vivir, nosotros) en una casa con jardín.</li>\n<li>______ (ser) las nueve de la noche y ______ (llover) mucho.</li>\n<li>Mientras ______ (cocinar, yo), ______ (llamar) mi madre.</li>\n<li>De niña ______ (ir, yo) a la playa todos los veranos, pero un año ______ (ir, nosotros) a la montaña.</li>\n<li>No ______ (saber, yo) que ella era brasileña hasta que me lo ______ (decir).</li>\n<li>______ (estar, yo) durmiendo cuando ______ (sonar) la alarma.</li>\n</ol>\n<details class=\"reveal\"><summary>Ver respostas</summary>\n<ol><li>tenía · vivíamos</li><li>Eran · llovía</li><li>cocinaba · llamó</li><li>iba · fuimos</li><li>sabía · dijo</li><li>Estaba · sonó</li></ol></details>\n\n<h2>8. Produção oral</h2>\n<p>Use os desenhos do exercício \"El paquete\" (pasta TAREAS) e conte a história em voz alta: primeiro descreva cada cena (imperfecto), depois diga o que aconteceu (indefinido).</p>",
  "cards": [
   {
    "type": "lacuna",
    "f": "Cuando ______ (ser, yo) pequeña, vivía en Minas Gerais.\nQual tempo para idade/descrição no passado?",
    "b": "{era}\nImperfecto: descrição e idade.\nCuando era niño, tenía un perro."
   },
   {
    "type": "lacuna",
    "f": "En mi barrio ______ (haber) un parque muy grande.\nExistência no passado",
    "b": "{había}\nhay → había (imperfecto).\nEn la fiesta había mucha gente."
   },
   {
    "type": "lacuna",
    "f": "______ (ser) las tres de la mañana cuando oí un ruido.\nHora no passado",
    "b": "{Eran}\nHora sempre em imperfecto (era la una / eran las…).\nEra la una cuando llegamos."
   },
   {
    "type": "lacuna",
    "f": "Imperfecto de IR (nosotros): De pequeños ______ al colegio andando.",
    "b": "{íbamos}\nir: iba, ibas, iba, íbamos, ibais, iban.\nAntes iba al trabajo en coche."
   },
   {
    "type": "lacuna",
    "f": "Imperfecto de VER (yo): Antes ______ mucho la tele.",
    "b": "{veía}\nver: veía, veías, veía… (um dos 3 irregulares).\nDe niña veía dibujos todas las mañanas."
   },
   {
    "type": "lacuna",
    "f": "______ (estar, yo) duchándome cuando sonó el timbre.\nAção em andamento interrompida",
    "b": "{Estaba}\nestaba + gerundio = ação em curso (cenário).\nEstábamos cenando cuando se fue la luz."
   },
   {
    "type": "lacuna",
    "f": "Hábito no passado: De joven ______ (soler) salir todos los sábados.",
    "b": "{solía}\nsoler no imperfecto para hábitos passados.\nMi abuelo solía pasear por el río."
   },
   {
    "type": "lacuna",
    "f": "______ (pensar, yo) que era una broma, pero era verdad.\nPensamento no passado",
    "b": "{Pensaba}\nPensamentos e opiniões no passado: imperfecto.\nCreía que el examen era el martes."
   },
   {
    "type": "escolha",
    "f": "Hacía sol y de repente ______ a llover. (empezaba / empezó)",
    "b": "{empezó}\nAção que interrompe o cenário → indefinido.\nEstábamos en la playa y de repente empezó a llover."
   },
   {
    "type": "escolha",
    "f": "Ayer no ______ a nadie en la fiesta, pero al final ______ a Marta. (conocía/conocí)",
    "b": "{conocía} · {conocí}\nconocía = já conhecia (estado); conocí = conheci (1ª vez).\nConocí a mi pareja en 2022."
   },
   {
    "type": "escolha",
    "f": "Mientras yo ______, mi hermano ponía la mesa. (cocinaba / cociné)",
    "b": "{cocinaba}\nmientras + duas ações simultâneas de fundo → imperfecto.\nMientras estudiaba, escuchaba música."
   },
   {
    "type": "escolha",
    "f": "El año pasado ______ (fui / iba) a Granada dos veces.",
    "b": "{fui}\nAções contadas/concluídas → indefinido (mesmo repetidas).\nEl verano pasado fui tres veces a la playa."
   },
   {
    "type": "escolha",
    "f": "Ayer ______ tanto calor que no salí de casa. (hizo / hacía)",
    "b": "{hacía}\nClima como cenário da decisão → imperfecto.\nHacía frío, así que me puse el abrigo."
   },
   {
    "type": "escolha",
    "f": "No ______ que eras brasileña. (supe / sabía)\nEstado de conhecimento",
    "b": "{sabía}\nsabía = sabia (estado); supe = fiquei sabendo (momento).\nAyer supe que te mudabas."
   },
   {
    "type": "escolha",
    "f": "Tenía que estudiar, pero ______ al cine. (iba / fui)",
    "b": "{fui}\nO que fez de fato → indefinido.\ntenía que = obrigação (cenário); fui = ação."
   },
   {
    "type": "escolha",
    "f": "La casa de mis abuelos ______ muy grande y ______ un jardín. (fue/era · tuvo/tenía)",
    "b": "{era} · {tenía}\nDescrição de lugar → imperfecto.\nEl hotel era antiguo y tenía vistas al río."
   }
  ]
 },
 "s3": {
  "short": "Perífrasis y cambio",
  "title": "Perífrases (empezar a, dejar de, volver a, seguir + gerundio, llevar + gerundio) e verbos de mudança",
  "cardFormats": "Formatos escolhidos: tradução contextualizada PT → ES (essas estruturas não existem do mesmo jeito em português, então o desafio é produzir) + escolha entre opções para os verbos de mudança (ponerse / quedarse / hacerse / volverse).",
  "html": "\n<div class=\"tip\">Por que existe? Para falar de <strong>mudanças na vida</strong> (tema da unidade \"Cambios en la vida\"): começar, parar, repetir, continuar e há quanto tempo. E o espanhol tem vários verbos para \"ficar/tornar-se\", cada um com um tipo de mudança, onde o português usa quase sempre \"ficar\".</div>\n\n<h2>1. Perífrases de fase</h2>\n<table><tr><th>Estrutura</th><th>Sentido</th><th>Exemplo</th></tr>\n<tr><td>empezar / ponerse <strong>a</strong> + inf.</td><td>começar</td><td>Empecé a estudiar español en mayo.</td></tr>\n<tr><td>dejar <strong>de</strong> + inf.</td><td>parar de</td><td>Dejé de fumar hace dos años.</td></tr>\n<tr><td>volver <strong>a</strong> + inf.</td><td>fazer de novo</td><td>He vuelto a estudiar después de cinco años.</td></tr>\n<tr><td>seguir / continuar + <strong>gerundio</strong></td><td>continuar</td><td>Sigo viviendo con mis padres.</td></tr>\n<tr><td>seguir <strong>sin</strong> + inf.</td><td>continuar sem</td><td>Sigo sin entender el andaluz.</td></tr>\n<tr><td>acabar <strong>de</strong> + inf.</td><td>acabar de (agora mesmo)</td><td>Acabo de llegar a casa.</td></tr>\n<tr><td>llevar + tempo + <strong>gerundio</strong></td><td>estar há (tempo) fazendo</td><td>Llevo tres meses estudiando aquí.</td></tr>\n<tr><td>llevar + tempo + <strong>sin</strong> + inf.</td><td>estar há (tempo) sem</td><td>Llevo un año sin ver a mi familia.</td></tr></table>\n\n<h2>2. Expressar duração: desde, desde hace, hace … que</h2>\n<table>\n<tr><td><strong>desde</strong> + data/momento</td><td>Vivo en Sevilla <em>desde septiembre</em>.</td></tr>\n<tr><td><strong>desde hace</strong> + quantidade de tempo</td><td>Vivo en Sevilla <em>desde hace tres meses</em>.</td></tr>\n<tr><td><strong>hace</strong> + tempo + <strong>que</strong> + presente</td><td><em>Hace tres meses que</em> vivo en Sevilla.</td></tr>\n<tr><td><strong>llevar</strong> + tempo + gerundio</td><td><em>Llevo tres meses</em> viviendo en Sevilla.</td></tr>\n<tr><td><strong>hace</strong> + tempo (ponto no passado) + indefinido</td><td>Llegué <em>hace tres meses</em>.</td></tr></table>\n\n<h2>3. Verbos de mudança (\"ficar / tornar-se\")</h2>\n<table><tr><th>Verbo</th><th>Tipo de mudança</th><th>Exemplos</th></tr>\n<tr><td><strong>ponerse</strong> + adj.</td><td>rápida e passageira (emoção, aspecto)</td><td>Se puso rojo / nerviosa / triste / muy contento.</td></tr>\n<tr><td><strong>quedarse</strong> + adj. / sin</td><td>resultado de algo, muitas vezes duradouro ou inesperado</td><td>Se quedó sin trabajo / embarazada / sorprendido / ciego.</td></tr>\n<tr><td><strong>hacerse</strong> + subst./adj.</td><td>por decisão ou esforço, gradual</td><td>Se hizo médica / vegetariano / rico / mayor.</td></tr>\n<tr><td><strong>volverse</strong> + adj.</td><td>mudança de caráter, involuntária</td><td>Se volvió loco / egoísta / muy desconfiada.</td></tr>\n<tr><td><strong>convertirse en</strong> + subst.</td><td>transformação profunda</td><td>Se convirtió en un problema / en un museo.</td></tr></table>\n<div class=\"tip\">Truque: emoção que passa → <em>ponerse</em>. Consequência de algo → <em>quedarse</em>. Escolha/esforço → <em>hacerse</em>. Mudou o jeito de ser sem querer → <em>volverse</em>.</div>\n\n<h2>4. ⚠️ Erros típicos de brasileiros</h2>\n<ul>\n<li>✗ <em>Sigo a vivir / continúo a trabajar</em> → ✓ Sigo <strong>viviendo</strong> / continúo <strong>trabajando</strong>.</li>\n<li>✗ <em>Paré de fumar</em> → ✓ <strong>Dejé de</strong> fumar.</li>\n<li>✗ <em>Vivo aquí hace tres meses</em> → ✓ Vivo aquí <strong>desde hace</strong> tres meses / <strong>Hace</strong> tres meses <strong>que</strong> vivo aquí.</li>\n<li>✗ <em>Me quedé nerviosa</em> → ✓ <strong>Me puse</strong> nerviosa.</li>\n<li>✗ <em>Fiqué rica = me quedé rica</em> → ✓ <strong>Me hice</strong> rica.</li>\n</ul>\n\n<h2>5. Elaboração</h2>\n<ul>\n<li><strong>Comparação:</strong> \"llevar + gerundio\" equivale ao <em>present perfect continuous</em> do inglês (I've been living here for 3 months).</li>\n<li><strong>Padrão:</strong> perífrases com preposição pedem infinitivo (a, de); as de continuidade pedem gerúndio (seguir, llevar, estar).</li>\n<li><strong>Conexões:</strong> 'volver' aparece 3 vezes: volver (voltar), volver a + inf. (repetir), volverse (tornar-se). Não estude as 3 no mesmo dia.</li>\n</ul>\n\n<h2>6. Autoquestionamento</h2>\n<ul>\n<li>Sei dizer de 4 maneiras \"moro em Sevilha há 3 meses\"?</li>\n<li>Qual a diferença entre \"se puso triste\" e \"se volvió triste\"?</li>\n<li>Que preposição vai com empezar, dejar, volver e acabar?</li>\n</ul>\n\n<h2>7. Exercícios</h2>\n<ol>\n<li>Mi padre ______ fumar cuando nació mi hermano. (parou de)</li>\n<li>Después del verano, ______ ir al gimnasio. (voltei a)</li>\n<li>______ dos horas ______ (esperar) el autobús. (estamos há… esperando)</li>\n<li>Cuando le dieron la noticia, ______ muy contenta. (ficou)</li>\n<li>Con la crisis, muchas personas ______ sin trabajo. (ficaram)</li>\n<li>Estudió mucho y ______ abogada. (tornou-se)</li>\n<li>Vivo en España ______ septiembre / ______ tres meses.</li>\n</ol>\n<details class=\"reveal\"><summary>Ver respostas</summary>\n<ol><li>dejó de</li><li>volví a</li><li>Llevamos · esperando</li><li>se puso</li><li>se quedaron</li><li>se hizo</li><li>desde · desde hace</li></ol></details>\n\n<h2>8. Produção oral</h2>\n<p>Responda em voz alta à atividade \"¿Qué cosas cambian más la vida?\": fale de 3 mudanças da sua vida usando dejar de, empezar a, seguir + gerundio e llevar + gerundio.</p>",
  "cards": [
   {
    "type": "traducao",
    "f": "Fale em espanhol: \"Parei de comer carne há dois anos.\"\n(interromper um hábito)",
    "b": "{Dejé de comer} carne hace dos años.\ndejar DE + infinitivo.\nHe dejado de usar el coche."
   },
   {
    "type": "traducao",
    "f": "Fale: \"Voltei a estudar depois de cinco anos.\"\n(repetir uma ação)",
    "b": "{Volví a estudiar} después de cinco años.\nvolver A + infinitivo.\nNo vuelvas a llegar tarde."
   },
   {
    "type": "traducao",
    "f": "Fale: \"Continuo morando com meus pais.\"",
    "b": "{Sigo viviendo} con mis padres.\nseguir + GERUNDIO (nunca 'a' + inf.).\n¿Sigues trabajando allí?"
   },
   {
    "type": "traducao",
    "f": "Fale: \"Continuo sem entender o sotaque andaluz.\"",
    "b": "{Sigo sin entender} el acento andaluz.\nseguir SIN + infinitivo.\nSigo sin saber qué hacer."
   },
   {
    "type": "traducao",
    "f": "Fale com LLEVAR: \"Estou há três meses estudando espanhol.\"",
    "b": "{Llevo tres meses estudiando} español.\nllevar + tempo + gerundio.\n¿Cuánto tiempo llevas viviendo aquí?"
   },
   {
    "type": "traducao",
    "f": "Fale com LLEVAR: \"Estou há um ano sem ver minha família.\"",
    "b": "{Llevo un año sin ver} a mi familia.\nllevar + tempo + SIN + infinitivo."
   },
   {
    "type": "traducao",
    "f": "Fale com DESDE HACE: \"Moro em Sevilha há três meses.\"",
    "b": "Vivo en Sevilla {desde hace} tres meses.\n(= Hace tres meses que vivo en Sevilla)\ndesde + data: desde septiembre."
   },
   {
    "type": "traducao",
    "f": "Fale: \"Acabei de chegar em casa.\" (agora mesmo)",
    "b": "{Acabo de llegar} a casa.\nacabar DE + infinitivo = passado imediato (verbo no presente)."
   },
   {
    "type": "traducao",
    "f": "Fale: \"Comecei a trabalhar no laboratório em outubro.\"",
    "b": "{Empecé a trabajar} en el laboratorio en octubre.\nempezar A + infinitivo (empecé com c)."
   },
   {
    "type": "escolha",
    "f": "Cuando vio al profesor, ______ rojo. (se puso / se quedó / se hizo)\nEmoção rápida e passageira",
    "b": "{se puso}\nponerse + adj. = mudança rápida e passageira.\nMe pongo nerviosa en los exámenes."
   },
   {
    "type": "escolha",
    "f": "Con la crisis, mi vecino ______ sin trabajo. (se puso / se quedó / se volvió)",
    "b": "{se quedó}\nquedarse sin / + adj. = resultado de algo.\nMe quedé sin batería."
   },
   {
    "type": "escolha",
    "f": "Estudió muchos años y ______ médica. (se puso / se hizo / se volvió)\nMudança por esforço",
    "b": "{se hizo}\nhacerse + profissão/ideologia/estado alcançado.\nSe hizo vegetariano en la universidad."
   },
   {
    "type": "escolha",
    "f": "Desde que es famoso, ______ muy arrogante. (se ha puesto / se ha vuelto / se ha hecho)\nMudança de caráter",
    "b": "{se ha vuelto}\nvolverse + adj. = mudança de personalidade, involuntária.\nCon la edad se volvió más tranquilo."
   },
   {
    "type": "escolha",
    "f": "El antiguo mercado ______ un centro cultural. (se ha hecho / se ha convertido en)",
    "b": "{se ha convertido en}\nconvertirse EN + substantivo = transformação.\nSu afición se convirtió en su profesión."
   },
   {
    "type": "escolha",
    "f": "Cuando me contó la noticia, ______ sin palabras. (me puse / me quedé)",
    "b": "{me quedé}\nquedarse = estado resultante (sem palavras, surpreso).\nSe quedó sorprendido."
   }
  ]
 },
 "s4": {
  "short": "Imperativo",
  "title": "Imperativo afirmativo e negativo, com pronomes",
  "cardFormats": "Formatos escolhidos: contexto situacional (o imperativo serve para agir em situações reais: pedir, aconselhar, dar direções) + tradução contextualizada para a posição dos pronomes (dámelo / no me lo des).",
  "html": "\n<div class=\"tip\">Por que existe? Para <strong>agir sobre o outro</strong>: instruções, direções, conselhos, ordens, convites e pedidos. No exame aparece em mensagens com conselhos (tarefa escrita) e no oral. É o tema atual da aula (Consejos 1).</div>\n\n<h2>1. Situações de uso (da aula)</h2>\n<ul>\n<li>Instruções e direções: <em>Sigue recto y gira a la derecha.</em></li>\n<li>Conselhos: <em>Habla español con nativos. Haz más ejercicio.</em></li>\n<li>Ordens: <em>Siéntate y cállate.</em></li>\n<li>Convidar e oferecer: <em>Toma un trozo de tarta. ¡Pasa, pasa!</em></li>\n<li>Pedir: <em>Pásame la sal. Ponme un café.</em> (mais educado: ¿Me pones…? / ¿Puedes…?)</li>\n</ul>\n\n<h2>2. Afirmativo: formas</h2>\n<table><tr><th></th><th>hablar</th><th>comer</th><th>escribir</th><th>Como formar</th></tr>\n<tr><td>tú</td><td>habla</td><td>come</td><td>escribe</td><td>= 3ª pessoa do presente (él habla)</td></tr>\n<tr><td>vosotros</td><td>hablad</td><td>comed</td><td>escribid</td><td>infinitivo: -r → -d (sempre regular)</td></tr>\n<tr><td>usted</td><td>hable</td><td>coma</td><td>escriba</td><td>troca a vogal: a → e, e/i → a</td></tr>\n<tr><td>ustedes</td><td>hablen</td><td>coman</td><td>escriban</td><td>forma de usted + n</td></tr></table>\n<p><strong>Irregulares de tú:</strong> ten (tener), pon (poner), haz (hacer), sal (salir), ven (venir), di (decir), ve (ir), sé (ser).<br>\n<strong>Usted vem da 1ª pessoa do presente:</strong> tengo → tenga, pongo → ponga, hago → haga, digo → diga, vengo → venga, salgo → salga; e mais: ir → vaya, ser → sea, dar → dé, estar → esté.<br>\n<strong>Irregulares vocálicos mantêm a mudança:</strong> duerme / duerma, cierra / cierre, pide / pida.</p>\n\n<h2>3. Negativo: formas (= presente de subjuntivo)</h2>\n<table><tr><th></th><th>hablar</th><th>comer</th><th>hacer</th><th>ir</th></tr>\n<tr><td>tú</td><td>no habl<strong>es</strong></td><td>no com<strong>as</strong></td><td>no hag<strong>as</strong></td><td>no vay<strong>as</strong></td></tr>\n<tr><td>vosotros</td><td>no habl<strong>éis</strong></td><td>no com<strong>áis</strong></td><td>no hag<strong>áis</strong></td><td>no vay<strong>áis</strong></td></tr>\n<tr><td>usted</td><td>no hable</td><td>no coma</td><td>no haga</td><td>no vaya</td></tr>\n<tr><td>ustedes</td><td>no hablen</td><td>no coman</td><td>no hagan</td><td>no vayan</td></tr></table>\n<div class=\"tip\">Truque: o negativo de tú = forma de usted + <strong>s</strong> (hable → no hables; haga → no hagas). Isso já é o presente de subjuntivo, que você vai usar na semana 6!</div>\n\n<h2>4. Pronomes</h2>\n<ul>\n<li><strong>Afirmativo:</strong> pronomes <strong>depois e colados</strong>, com acento para manter a tônica: <em>dame, dímelo, siéntate, pruébatelo, cómpralo</em>.</li>\n<li><strong>Negativo:</strong> pronomes <strong>antes e separados</strong>: <em>no me lo digas, no te sientes, no lo compres</em>.</li>\n<li>Ordem: indireto antes do direto (me lo, te la); le/les + lo/la → <strong>se</strong>: <em>dáselo</em> (não \"dálelo\").</li>\n<li>Vosotros + os perde o -d: <em>sentaos, levantaos</em> (exceção: idos).</li>\n</ul>\n\n<h2>5. ⚠️ Erros típicos de brasileiros</h2>\n<ul>\n<li>✗ <em>No hablas tan alto</em> → ✓ No <strong>hables</strong> tan alto.</li>\n<li>✗ <em>Me dá un café</em> → ✓ <strong>Dame</strong> un café / ¿Me das un café?</li>\n<li>✗ <em>No dímelo</em> → ✓ <strong>No me lo digas</strong>.</li>\n<li>✗ <em>Hace los deberes</em> (para tú) → ✓ <strong>Haz</strong> los deberes.</li>\n<li>Esquecer o acento: ✗ <em>damelo</em> → ✓ <strong>dámelo</strong>.</li>\n</ul>\n\n<h2>6. Elaboração e autoquestionamento</h2>\n<ul>\n<li><strong>Comparação:</strong> no Brasil falamos \"me dá\", \"faz isso\" (formas do indicativo). O espanhol é mais rígido: o afirmativo e o negativo têm formas diferentes.</li>\n<li><strong>Lógica:</strong> por que o negativo usa subjuntivo? Porque é uma ação desejada que ainda não existe (como em português: \"não faça\").</li>\n<li>Consigo dar direções da minha casa até a ETSI só com imperativo de tú e de usted?</li>\n<li>Sei transformar 5 frases afirmativas com pronomes em negativas?</li>\n</ul>\n\n<h2>7. Exercícios</h2>\n<ol>\n<li>(tú, hacer) ______ los deberes antes de cenar.</li>\n<li>(tú, no hacer) ______ ruido, que el bebé duerme.</li>\n<li>(usted, tomar) ______ la segunda calle a la izquierda.</li>\n<li>(vosotros, sentarse) ______, por favor.</li>\n<li>El libro → (tú, dar, a mí) ______ / (negativo) ______.</li>\n<li>(tú, ir) ______ al médico; (tú, no ir) ______ a trabajar con fiebre.</li>\n</ol>\n<details class=\"reveal\"><summary>Ver respostas</summary>\n<ol><li>Haz</li><li>No hagas</li><li>Tome</li><li>Sentaos</li><li>Dámelo · No me lo des</li><li>Ve · no vayas</li></ol></details>\n\n<h2>8. Produção oral</h2>\n<p>Grave instruções: \"como chegar da sua casa ao centro\" (tú) e \"conselhos para um turista em Sevilha\" (usted). Depois diga 5 coisas que ele NÃO deve fazer.</p>",
  "cards": [
   {
    "type": "situacao",
    "f": "Você está jantando em casa e quer o sal. Peça ao seu colega de apartamento (tú), com pronome.",
    "b": "{Pásame} la sal, por favor.\nImperativo afirmativo + pronome colado.\n(mais suave: ¿Me pasas la sal?)"
   },
   {
    "type": "situacao",
    "f": "Num bar, peça um café ao garçom de forma natural (tú, como na Espanha).",
    "b": "{Ponme} un café, por favor. / ¿Me pones un café?\nponer → pon (irregular) + me."
   },
   {
    "type": "situacao",
    "f": "Um turista (usted) pergunta como chegar à catedral: diga para seguir reto e virar à direita.",
    "b": "{Siga} recto y {gire} a la derecha.\nusted: seguir → siga, girar → gire (troca de vogal)."
   },
   {
    "type": "situacao",
    "f": "Seu amigo está com febre e quer ir trabalhar. Diga que NÃO vá e que descanse (tú).",
    "b": "{No vayas} a trabajar y {descansa}.\nnegativo = subjuntivo (vayas); afirmativo = 3ª pessoa (descansa)."
   },
   {
    "type": "situacao",
    "f": "Um amigo chega à sua casa e fica na porta. Convide-o a entrar (tú), de forma calorosa.",
    "b": "¡{Pasa}, pasa!\nImperativo para convidar.\n¡Toma un trozo de tarta!"
   },
   {
    "type": "situacao",
    "f": "Seu irmão faz barulho enquanto você estuda. Mande parar (tú, negativo, 'hacer ruido').",
    "b": "{No hagas} ruido, que estoy estudiando.\nhacer → haga → no hagas."
   },
   {
    "type": "situacao",
    "f": "No médico (usted): o médico pede que você tire a camisa. O que ele diz?",
    "b": "{Quítese} la camisa, por favor.\nusted + pronome se colado + acento.\n(tú: quítate la camisa)"
   },
   {
    "type": "situacao",
    "f": "Dê um conselho a um amigo que vai estudar espanhol: que fale com nativos (tú).",
    "b": "{Habla} con nativos todo lo que puedas.\nImperativo para conselhos.\nHaz intercambios de idiomas."
   },
   {
    "type": "situacao",
    "f": "Você diz a dois amigos (vosotros) que se sentem.",
    "b": "{Sentaos}, por favor.\nsentad + os → sentaos (cai o -d)."
   },
   {
    "type": "traducao",
    "f": "Fale (tú): \"Me dá o livro!\" → com pronomes: \"Me dá ele!\"",
    "b": "¡{Dámelo}!\nme + lo colados ao verbo, acento em 'dá'."
   },
   {
    "type": "traducao",
    "f": "Fale (tú): \"Não me diz isso!\" (negativo com pronomes)",
    "b": "¡{No me lo digas}!\nNegativo: pronomes ANTES, separados.\ndecir → diga → digas."
   },
   {
    "type": "traducao",
    "f": "Fale (tú): \"Experimenta este vestido!\" → \"Experimenta-o!\"",
    "b": "¡{Pruébatelo}!\nprobarse: prueba + te + lo (acento em 'prué')."
   },
   {
    "type": "traducao",
    "f": "Fale (tú): \"Não compre isso (o casaco)!\"",
    "b": "¡{No lo compres}!\ncomprar → compre → compres; lo antes do verbo."
   },
   {
    "type": "traducao",
    "f": "Fale (tú) para dar o presente à sua mãe: \"Dá o presente a ela\" → com pronomes.",
    "b": "{Dáselo}.\nle + lo → se lo (nunca 'lelo').\nCómpraselo, díselo."
   },
   {
    "type": "traducao",
    "f": "Imperativo de tú dos irregulares: tener, poner, hacer, salir, venir, decir, ir, ser.",
    "b": "{ten, pon, haz, sal, ven, di, ve, sé}\nTen paciencia. Ven aquí. Sé puntual."
   },
   {
    "type": "traducao",
    "f": "Fale (tú): \"Não se preocupe, vai dar tudo certo.\"",
    "b": "{No te preocupes}, todo va a salir bien.\npreocuparse → preocupe → no te preocupes."
   }
  ]
 },
 "s5": {
  "short": "Condicional",
  "title": "Condicional simples: conselhos, desejos e cortesia",
  "cardFormats": "Formatos escolhidos: contexto situacional (o condicional serve para situações sociais: aconselhar, pedir com educação, desejar) + completar lacunas para as 12 raízes irregulares.",
  "html": "\n<div class=\"tip\">Por que existe? Para falar de algo <strong>hipotético</strong>, e por isso também para suavizar: aconselhar sem mandar (deberías), pedir com educação (¿podría…?) e expressar desejos (me gustaría). É o tema \"Consejos 2\" do curso.</div>\n\n<h2>1. Formas: infinitivo + -ía</h2>\n<table><tr><th></th><th>hablar / comer / vivir</th></tr>\n<tr><td>yo</td><td>hablar<strong>ía</strong></td></tr><tr><td>tú</td><td>hablar<strong>ías</strong></td></tr>\n<tr><td>él/ella/usted</td><td>hablar<strong>ía</strong></td></tr><tr><td>nosotros</td><td>hablar<strong>íamos</strong></td></tr>\n<tr><td>vosotros</td><td>hablar<strong>íais</strong></td></tr><tr><td>ellos/ustedes</td><td>hablar<strong>ían</strong></td></tr></table>\n<p><strong>12 raízes irregulares (as mesmas do futuro):</strong></p>\n<table><tr><td>tener → <strong>tendr</strong>ía</td><td>poner → <strong>pondr</strong>ía</td><td>salir → <strong>saldr</strong>ía</td><td>venir → <strong>vendr</strong>ía</td></tr>\n<tr><td>poder → <strong>podr</strong>ía</td><td>saber → <strong>sabr</strong>ía</td><td>haber → <strong>habr</strong>ía</td><td>querer → <strong>querr</strong>ía</td></tr>\n<tr><td>hacer → <strong>har</strong>ía</td><td>decir → <strong>dir</strong>ía</td><td>caber → <strong>cabr</strong>ía</td><td>valer → <strong>valdr</strong>ía</td></tr></table>\n\n<h2>2. Usos</h2>\n<table>\n<tr><td><strong>Conselhos</strong></td><td><em>Deberías</em> dormir más. <em>Yo que tú</em>, hablaría con ella. <em>Yo en tu lugar</em> no iría. <em>Sería mejor</em> esperar.</td></tr>\n<tr><td><strong>Pedidos educados</strong></td><td>¿<em>Podría</em> decirme la hora? ¿Te <em>importaría</em> cerrar la ventana? ¿Me <em>harías</em> un favor?</td></tr>\n<tr><td><strong>Desejos</strong></td><td><em>Me gustaría</em> vivir en Madrid. <em>Me encantaría</em> ir contigo. <em>Preferiría</em> quedarme.</td></tr>\n<tr><td><strong>Hipótese</strong></td><td>Con más dinero, <em>viajaría</em> más. (Si + imperfecto de subjuntivo virá depois, no B1+.)</td></tr>\n<tr><td><strong>Opinião suavizada</strong></td><td><em>Yo diría</em> que es mejor esperar.</td></tr></table>\n<div class=\"tip\">Três jeitos de dar conselho, do mais suave ao mais forte: <em>yo que tú + condicional</em> → <em>deberías + infinitivo</em> → <em>imperativo</em> (haz…). No exame, use os três para mostrar variedade.</div>\n\n<h2>3. ⚠️ Erros típicos de brasileiros</h2>\n<ul>\n<li>✗ <em>Tenería, ponería, hacería, decería</em> → ✓ <strong>tendría, pondría, haría, diría</strong>.</li>\n<li>✗ <em>Si tendría dinero, viajaría</em> → ✓ <em>Si tuviera dinero</em> (nunca condicional depois de \"si\"). Até lá, use \"Con más dinero, viajaría\".</li>\n<li>Acento obrigatório no <strong>í</strong> em todas as pessoas: hablar<strong>í</strong>a, hablar<strong>í</strong>amos, tendr<strong>í</strong>an.</li>\n<li>✗ <em>Deberías de estudiar</em> (popular) → ✓ <strong>Deberías estudiar</strong> (sem \"de\").</li>\n</ul>\n\n<h2>4. Elaboração e autoquestionamento</h2>\n<ul>\n<li><strong>Comparação:</strong> o futuro do pretérito do português (falaria) funciona igual: mesma terminação, mesmos usos. O que muda são as raízes irregulares.</li>\n<li><strong>Padrão:</strong> condicional = futuro + terminações do imperfecto de -er (-ía). Quem sabe um sabe o outro.</li>\n<li>Consigo dar o mesmo conselho de 3 formas diferentes (yo que tú / deberías / imperativo)?</li>\n<li>Por que o condicional deixa um pedido mais educado? (Ele o transforma em hipótese: dá ao outro a opção de dizer não.)</li>\n</ul>\n\n<h2>5. Exercícios</h2>\n<ol>\n<li>Yo que tú, ______ (hacer) más ejercicio.</li>\n<li>¿______ (poder, usted) ayudarme con la maleta?</li>\n<li>Me ______ (gustar) aprender a bailar flamenco.</li>\n<li>Con más tiempo, ______ (salir, yo) más con mis amigos.</li>\n<li>______ (deber, tú) reciclar más en casa.</li>\n<li>Yo en tu lugar no ______ (decir) nada.</li>\n</ol>\n<details class=\"reveal\"><summary>Ver respostas</summary>\n<ol><li>haría</li><li>Podría</li><li>gustaría</li><li>saldría</li><li>Deberías</li><li>diría</li></ol></details>\n\n<h2>6. Produção oral</h2>\n<p>Responda a um amigo imaginário: \"Quiero reducir el plástico en casa y gastar menos. ¿Qué me recomiendas?\" Use yo que tú, deberías, sería mejor e me gustaría.</p>",
  "cards": [
   {
    "type": "situacao",
    "f": "Sua amiga dorme 5 horas por noite. Dê um conselho suave com DEBER.",
    "b": "{Deberías} dormir más.\ndeber no condicional + infinitivo (sem 'de').\nDeberías ir al médico."
   },
   {
    "type": "situacao",
    "f": "Dê o mesmo conselho com 'YO QUE TÚ': ela devia falar com o chefe.",
    "b": "{Yo que tú, hablaría} con tu jefe.\nyo que tú + condicional."
   },
   {
    "type": "situacao",
    "f": "Na rua, peça a um senhor (usted) que diga as horas, de forma educada.",
    "b": "¿{Podría} decirme la hora, por favor?\npoder → podr- + ía.\n¿Podría repetirlo?"
   },
   {
    "type": "situacao",
    "f": "No ônibus, pergunte com educação a alguém (tú) se se importa de fechar a janela.",
    "b": "¿Te {importaría} cerrar la ventana?\nimportar no condicional = pedido muito educado."
   },
   {
    "type": "situacao",
    "f": "Expresse um desejo: você gostaria de morar um ano em Madri.",
    "b": "{Me gustaría} vivir un año en Madrid.\ngustar no condicional + infinitivo.\nMe encantaría ir contigo."
   },
   {
    "type": "situacao",
    "f": "Um amigo te convida para jantar, mas você tem prova. Recuse com educação.",
    "b": "{Me encantaría}, pero tengo un examen mañana.\ncondicional suaviza a recusa."
   },
   {
    "type": "situacao",
    "f": "Dê uma opinião suavizada: você diria que é melhor esperar.",
    "b": "{Yo diría} que es mejor esperar.\ndecir → dir- + ía."
   },
   {
    "type": "lacuna",
    "f": "Condicional de TENER (yo): Con más tiempo, ______ un perro.",
    "b": "{tendría}\ntener → tendr-. (✗ tenería)\nTendríamos que salir antes."
   },
   {
    "type": "lacuna",
    "f": "Condicional de HACER (tú): ¿Qué ______ en mi lugar?",
    "b": "{harías}\nhacer → har-.\nYo que tú haría la reserva ya."
   },
   {
    "type": "lacuna",
    "f": "Condicional de DECIR (yo): Yo no le ______ nada.",
    "b": "{diría}\ndecir → dir-.\n¿Qué le dirías?"
   },
   {
    "type": "lacuna",
    "f": "Condicional de SALIR (nosotros): Con buen tiempo, ______ más.",
    "b": "{saldríamos}\nsalir → saldr-.\nYo saldría ahora mismo."
   },
   {
    "type": "lacuna",
    "f": "Condicional de PONER (yo): Yo ______ el sofá junto a la ventana.",
    "b": "{pondría}\nponer → pondr-.\n¿Dónde lo pondrías?"
   },
   {
    "type": "lacuna",
    "f": "Condicional de SABER (yo): No ______ qué decirte.",
    "b": "{sabría}\nsaber → sabr-.\n¿Sabrías llegar sin GPS?"
   },
   {
    "type": "lacuna",
    "f": "Condicional de QUERER (yo) — pedido educado numa loja: ______ ver ese abrigo.",
    "b": "{Querría} ver ese abrigo. (também: Quería…)\nquerer → querr- (dois r)."
   },
   {
    "type": "lacuna",
    "f": "Condicional de VENIR (ellos): Dijeron que ______ a la fiesta.",
    "b": "{vendrían}\nvenir → vendr-.\n¿Vendrías conmigo?"
   }
  ]
 },
 "s6": {
  "short": "Presente de subjuntivo",
  "title": "Presente de subjuntivo: formas e usos para recomendar, desejar e opinar",
  "cardFormats": "Formatos escolhidos: completar lacunas (formas, com o 'gatilho' que pede subjuntivo) + correção de erro (o erro real é usar indicativo depois de 'quiero que', 'no creo que', 'ojalá').",
  "html": "\n<div class=\"tip\">Por que existe? O subjuntivo marca o que <strong>não é apresentado como fato</strong>: desejos, conselhos, ordens, valorações e dúvidas. \"Quiero que vengas\" (você ainda não veio; é desejo). É o tema \"Consejos 3\" do curso e o grande salto de A2 para B1.</div>\n\n<h2>1. Formas: troca de vogal (você já conhece do imperativo negativo!)</h2>\n<table><tr><th></th><th>hablar → habl<strong>e</strong></th><th>comer → com<strong>a</strong></th><th>vivir → viv<strong>a</strong></th></tr>\n<tr><td>yo</td><td>hable</td><td>coma</td><td>viva</td></tr>\n<tr><td>tú</td><td>hables</td><td>comas</td><td>vivas</td></tr>\n<tr><td>él/ella/usted</td><td>hable</td><td>coma</td><td>viva</td></tr>\n<tr><td>nosotros</td><td>hablemos</td><td>comamos</td><td>vivamos</td></tr>\n<tr><td>vosotros</td><td>habléis</td><td>comáis</td><td>viváis</td></tr>\n<tr><td>ellos/ustedes</td><td>hablen</td><td>coman</td><td>vivan</td></tr></table>\n<p><strong>Regra de ouro:</strong> parta da forma <strong>yo do presente</strong> e troque a vogal: teng-o → teng<strong>a</strong>; hag-o → hag<strong>a</strong>; dig-o → dig<strong>a</strong>; pong-o → pong<strong>a</strong>; salg-o → salg<strong>a</strong>; conozc-o → conozc<strong>a</strong>; vuelv-o → vuelv<strong>a</strong>; pid-o → pid<strong>a</strong>.</p>\n<p><strong>Totalmente irregulares:</strong> ser → <strong>sea</strong> · ir → <strong>vaya</strong> · estar → <strong>esté</strong> · dar → <strong>dé</strong> · saber → <strong>sepa</strong> · haber → <strong>haya</strong>.</p>\n<p><strong>Ditongo (e→ie, o→ue) muda menos em nosotros/vosotros:</strong> quiera, quieras, quiera, queramos, queráis, quieran · pueda… podamos. Verbos -ir com e→i mantêm i: pida, pidamos; dormir: duerma, durmamos.</p>\n\n<h2>2. A estrutura: verbo-gatilho + QUE + subjuntivo (sujeitos diferentes)</h2>\n<table><tr><th>Função</th><th>Gatilhos</th><th>Exemplo</th></tr>\n<tr><td>Desejo</td><td>quiero que, espero que, ojalá (que), me gustaría que*</td><td>Espero que <strong>apruebes</strong>. Ojalá <strong>haga</strong> sol.</td></tr>\n<tr><td>Conselho e recomendação</td><td>te recomiendo que, te aconsejo que, te sugiero que</td><td>Te recomiendo que <strong>vayas</strong> al Alcázar.</td></tr>\n<tr><td>Ordem e pedido</td><td>te pido que, necesito que, dile que (= ordem)</td><td>Te pido que <strong>llegues</strong> puntual.</td></tr>\n<tr><td>Valoração</td><td>es importante / necesario / mejor / normal que, me parece bien que</td><td>Es importante que <strong>descanses</strong>.</td></tr>\n<tr><td>Sentimento</td><td>me alegra que, me molesta que, me hace ilusión que</td><td>Me alegra que <strong>estés</strong> aquí.</td></tr>\n<tr><td>Opinião NEGATIVA</td><td>no creo que, no pienso que, no me parece que</td><td>No creo que <strong>sea</strong> fácil.</td></tr></table>\n<p class=\"small\">* \"me gustaría que\" pede o imperfeito de subjuntivo (me gustaría que vinieras): fica para depois do exame.</p>\n<div class=\"tip\"><strong>Mesmo sujeito → infinitivo:</strong> Quiero aprobar (eu quero, eu passo). <strong>Sujeitos diferentes → que + subjuntivo:</strong> Quiero que apruebes (eu quero, você passa).<br><strong>Opinião afirmativa → indicativo:</strong> Creo que <em>es</em> fácil. <strong>Negativa → subjuntivo:</strong> No creo que <em>sea</em> fácil.</div>\n\n<h2>3. ⚠️ Erros típicos de brasileiros</h2>\n<ul>\n<li>✗ <em>Quiero que vienes</em> → ✓ Quiero que <strong>vengas</strong>.</li>\n<li>✗ <em>Creo que sea verdad</em> → ✓ Creo que <strong>es</strong> verdad (afirmativo = indicativo).</li>\n<li>✗ <em>No creo que es verdad</em> → ✓ No creo que <strong>sea</strong> verdad.</li>\n<li>✗ <em>Quiero que yo aprenda</em> → ✓ Quiero <strong>aprender</strong> (mesmo sujeito).</li>\n<li>Português ajuda aqui (\"quero que você venha\" é subjuntivo também), mas o brasileiro falado muitas vezes evita o subjuntivo. Em espanhol ele é obrigatório.</li>\n</ul>\n\n<h2>4. Elaboração e autoquestionamento</h2>\n<ul>\n<li><strong>Conexão:</strong> o imperativo negativo (no hables) e o de usted (hable) <em>são</em> formas do subjuntivo: você já sabia metade da tabela.</li>\n<li><strong>Lógica:</strong> por que \"no creo que\" pede subjuntivo e \"creo que\" não? Porque com \"creo\" você afirma algo como verdade; com \"no creo\" não afirma nada.</li>\n<li>Consigo explicar a regra \"mesmo sujeito × sujeitos diferentes\" com 2 exemplos meus?</li>\n<li>Sei as 6 formas totalmente irregulares (sea, vaya, esté, dé, sepa, haya)?</li>\n</ul>\n\n<h2>5. Exercícios</h2>\n<ol>\n<li>Te recomiendo que ______ (probar) el salmorejo.</li>\n<li>Ojalá ______ (hacer) buen tiempo mañana.</li>\n<li>Es importante que ______ (llegar, vosotros) a la hora.</li>\n<li>No creo que el examen ______ (ser) muy difícil.</li>\n<li>Creo que el examen ______ (ser) el lunes.</li>\n<li>Quiero ______ (aprobar) / Quiero que mis amigos ______ (aprobar).</li>\n<li>Espero que ______ (estar, tú) bien y que ______ (tener) un buen año.</li>\n</ol>\n<details class=\"reveal\"><summary>Ver respostas</summary>\n<ol><li>pruebes</li><li>haga</li><li>lleguéis</li><li>sea</li><li>es</li><li>aprobar · aprueben</li><li>estés · tengas</li></ol></details>\n\n<h2>6. Produção oral e escrita</h2>\n<p>Escreva o fim de um e-mail para um amigo que vai prestar uma prova: 3 recomendações (te recomiendo que…, es importante que…), 1 desejo (ojalá…) e 1 opinião negativa (no creo que…).</p>",
  "cards": [
   {
    "type": "lacuna",
    "f": "Te recomiendo que ______ (ir) al Alcázar temprano.\nRecomendação + que",
    "b": "{vayas}\nrecomendar que + subjuntivo; ir → vaya.\nTe recomiendo que reserves."
   },
   {
    "type": "lacuna",
    "f": "Ojalá ______ (hacer) buen tiempo el sábado.",
    "b": "{haga}\nojalá + subjuntivo; hago → haga.\nOjalá apruebe."
   },
   {
    "type": "lacuna",
    "f": "Es importante que ______ (descansar, tú) antes del examen.",
    "b": "{descanses}\nvaloração + que + subjuntivo (-ar → -e).\nEs mejor que lo hagas hoy."
   },
   {
    "type": "lacuna",
    "f": "Espero que ______ (estar, tú) bien.\n(fórmula de e-mail)",
    "b": "{estés}\nestar → esté (com acento).\nEspero que os guste."
   },
   {
    "type": "lacuna",
    "f": "Mis padres quieren que ______ (volver, yo) a Brasil en verano.",
    "b": "{vuelva}\nquerer que + subjuntivo; vuelvo → vuelva.\nQuiero que vengas."
   },
   {
    "type": "lacuna",
    "f": "No creo que ______ (ser) una buena idea.\nOpinião negativa",
    "b": "{sea}\nno creo que + subjuntivo; ser → sea.\nNo pienso que tenga razón."
   },
   {
    "type": "lacuna",
    "f": "Necesito que me ______ (decir, tú) la verdad.",
    "b": "{digas}\ndigo → diga → digas.\nTe pido que me ayudes."
   },
   {
    "type": "lacuna",
    "f": "Me alegra que ______ (venir, vosotros) a la fiesta.",
    "b": "{vengáis}\nsentimento + que + subjuntivo; vengo → venga → vengáis."
   },
   {
    "type": "lacuna",
    "f": "Es mejor que no ______ (saber, ellos) nada todavía.",
    "b": "{sepan}\nsaber → sepa (irregular).\nQuiero que lo sepas."
   },
   {
    "type": "correcao",
    "f": "Qual o erro? Como corrigir?\n'Quiero que vienes a mi casa.'",
    "b": "Indicativo depois de 'quiero que' (sujeitos diferentes).\n✓ Quiero que {vengas} a mi casa."
   },
   {
    "type": "correcao",
    "f": "Qual o erro? Como corrigir?\n'Creo que sea verdad.'",
    "b": "Opinião AFIRMATIVA pede indicativo.\n✓ Creo que {es} verdad.\n(No creo que sea verdad.)"
   },
   {
    "type": "correcao",
    "f": "Qual o erro? Como corrigir?\n'No creo que el piso es caro.'",
    "b": "Opinião NEGATIVA pede subjuntivo.\n✓ No creo que el piso {sea} caro."
   },
   {
    "type": "correcao",
    "f": "Qual o erro? Como corrigir?\n'Quiero que yo apruebe el examen.'",
    "b": "Mesmo sujeito → infinitivo.\n✓ Quiero {aprobar} el examen."
   },
   {
    "type": "correcao",
    "f": "Qual o erro? Como corrigir?\n'Ojalá tienes suerte en la entrevista.'",
    "b": "ojalá sempre + subjuntivo.\n✓ Ojalá {tengas} suerte."
   },
   {
    "type": "correcao",
    "f": "Qual o erro? Como corrigir?\n'Te aconsejo que llevas paraguas.'",
    "b": "aconsejar que + subjuntivo.\n✓ Te aconsejo que {lleves} paraguas."
   },
   {
    "type": "correcao",
    "f": "Qual o erro? Como corrigir?\n'Es necesario que vosotros pidéis cita.'",
    "b": "Subjuntivo de pedir (e→i): pida, pidamos, pidáis.\n✓ Es necesario que {pidáis} cita."
   }
  ]
 },
 "s7": {
  "short": "Hábitos y repaso",
  "title": "Hábitos e normas (soler, cuantificadores, se puede / está prohibido) + repasso para a prova",
  "cardFormats": "Formato escolhido: tradução contextualizada (são estruturas curtas para produzir na redação e no oral). Para o repasso, use os cartões das semanas 1–6 que você mais erra.",
  "html": "\n<div class=\"tip\">Por que existe? Para descrever <strong>como as coisas costumam ser</strong> (hábitos pessoais e de um país) e <strong>o que se pode ou não fazer</strong> (normas). Foi o primeiro tema do curso (\"Hábitos\"); aqui você o revisa e depois se prepara para a prova.</div>\n\n<h2>1. Falar de hábitos</h2>\n<table>\n<tr><td><strong>soler</strong> + infinitivo</td><td>Suelo cenar a las nueve. De pequeña solía ir al pueblo. (soler, semana 2)</td></tr>\n<tr><td><strong>frequência</strong></td><td>siempre · casi siempre · normalmente · a menudo · a veces · de vez en cuando · casi nunca · nunca</td></tr>\n<tr><td><strong>tener la costumbre de</strong> + inf.</td><td>Tengo la costumbre de leer antes de dormir.</td></tr>\n<tr><td><strong>acostumbrar a</strong> + inf. (formal)</td><td>Los españoles acostumbran a cenar tarde.</td></tr></table>\n<p>⚠️ \"Casi nunca / nunca\" depois do verbo exige \"no\": <em>No ceno nunca antes de las nueve</em> = <em>Nunca ceno antes de las nueve</em>.</p>\n\n<h2>2. Quantificadores (para generalizar)</h2>\n<table><tr><td>todo el mundo (+ verbo singular)</td><td>Todo el mundo <em>sale</em> los viernes.</td></tr>\n<tr><td>casi todos / la mayoría de</td><td>La mayoría de los estudiantes <em>vive/viven</em> en pisos compartidos.</td></tr>\n<tr><td>mucha gente (+ singular)</td><td>Mucha gente <em>come</em> fuera los domingos.</td></tr>\n<tr><td>algunos / pocos / casi nadie / nadie</td><td>Casi nadie cena antes de las ocho.</td></tr></table>\n<p>⚠️ \"La gente\" é singular: ✓ <em>La gente es muy amable</em> (✗ la gente son).</p>\n\n<h2>3. Normas: permitido e proibido</h2>\n<table>\n<tr><td><strong>se puede</strong> + inf. / no se puede</td><td>Aquí no se puede fumar.</td></tr>\n<tr><td><strong>está prohibido</strong> + inf.</td><td>Está prohibido aparcar en la puerta.</td></tr>\n<tr><td><strong>(no) está permitido</strong> / no se permite</td><td>No está permitido entrar con perros.</td></tr>\n<tr><td><strong>hay que</strong> + inf. (obrigação geral)</td><td>Hay que llevar el DNI al examen.</td></tr>\n<tr><td><strong>es obligatorio</strong> + inf.</td><td>Es obligatorio llevar casco en la moto.</td></tr>\n<tr><td><strong>no hace falta</strong> + inf.</td><td>No hace falta reservar.</td></tr></table>\n\n<h2>4. Checklist de repasso (semana da prova)</h2>\n<ul>\n<li><strong>Passados:</strong> marcadores do perfecto × indefinido; 8 funções do imperfecto; ação × cenário.</li>\n<li><strong>Mudanças:</strong> dejar de / volver a / seguir + gerundio / llevar + gerundio; ponerse × quedarse × hacerse × volverse.</li>\n<li><strong>Conselhos (3 níveis):</strong> imperativo (haz / no hagas) → condicional (deberías, yo que tú) → subjuntivo (te recomiendo que hagas).</li>\n<li><strong>Conectores para a redação:</strong> en primer lugar · además · sin embargo · en cambio · por un lado… por otro · por lo tanto · de hecho · en cuanto a · para concluir.</li>\n</ul>\n\n<h2>5. Estratégia para a prova escrita (18/01)</h2>\n<ul>\n<li><strong>Compreensão leitora (3 tarefas, 20 perguntas):</strong> leia primeiro as perguntas, depois o texto. As opções erradas costumam repetir palavras do texto com sentido diferente (veja o simulado \"Turismo\").</li>\n<li><strong>Compreensão auditiva:</strong> sublinhe palavras-chave nas perguntas antes de cada áudio; não trave numa pergunta.</li>\n<li><strong>Expressão escrita (2 × ~120 palavras):</strong> planeje 2 minutos (início / 2 ideias / fechamento), use pelo menos 3 conectores e 2 tempos verbais diferentes, guarde 5 minutos para revisar acentos e concordâncias.</li>\n<li>Mínimo de 50% em cada parte para passar ao oral: não deixe nenhuma parte em branco.</li>\n</ul>\n\n<h2>6. Exercícios</h2>\n<ol>\n<li>En España, la mayoría de la gente ______ (cenar) después de las nueve.</li>\n<li>En la biblioteca no ______ hablar por teléfono.</li>\n<li>De pequeña ______ (soler, yo) pasar el verano en la playa.</li>\n<li>No ______ falta traer comida, ya hay de todo.</li>\n<li>______ que llevar el pasaporte al examen.</li>\n</ol>\n<details class=\"reveal\"><summary>Ver respostas</summary>\n<ol><li>cena (ou cenan)</li><li>se puede / está permitido</li><li>solía</li><li>hace</li><li>Hay</li></ol></details>",
  "cards": [
   {
    "type": "traducao",
    "f": "Fale com SOLER: \"Costumo jantar às nove.\"",
    "b": "{Suelo cenar} a las nueve.\nsoler (o→ue) + infinitivo.\nNo suelo salir entre semana."
   },
   {
    "type": "traducao",
    "f": "Fale com SOLER no passado: \"Quando pequena, eu costumava ir à praia.\"",
    "b": "De pequeña {solía ir} a la playa.\nsoler no imperfecto para hábitos passados."
   },
   {
    "type": "traducao",
    "f": "Fale: \"Quase nunca janto antes das dez.\" (2 ordens possíveis)",
    "b": "{Casi nunca ceno} antes de las diez.\n= {No ceno casi nunca} antes de las diez.\n(depois do verbo exige 'no')"
   },
   {
    "type": "traducao",
    "f": "Fale: \"A maioria dos estudantes mora em apartamentos compartilhados.\"",
    "b": "{La mayoría de los estudiantes vive} en pisos compartidos.\n(vive/viven: as duas formas são aceitas)"
   },
   {
    "type": "traducao",
    "f": "Fale: \"As pessoas são muito simpáticas aqui.\"",
    "b": "{La gente es} muy simpática aquí.\n'la gente' = singular (✗ la gente son)."
   },
   {
    "type": "traducao",
    "f": "Fale: \"Todo mundo sai às sextas.\"",
    "b": "{Todo el mundo sale} los viernes.\ntodo el mundo + verbo no singular."
   },
   {
    "type": "traducao",
    "f": "Num aviso: \"É proibido fumar.\" (com ESTAR)",
    "b": "{Está prohibido fumar}.\nestar prohibido + infinitivo."
   },
   {
    "type": "traducao",
    "f": "Fale: \"Aqui não se pode estacionar.\"",
    "b": "Aquí {no se puede aparcar}.\n'se puede' impessoal; estacionar na Espanha = aparcar."
   },
   {
    "type": "traducao",
    "f": "Fale: \"É preciso levar o passaporte à prova.\" (obrigação geral)",
    "b": "{Hay que llevar} el pasaporte al examen.\nhay que + infinitivo (impessoal)."
   },
   {
    "type": "traducao",
    "f": "Fale: \"Não precisa reservar.\"",
    "b": "{No hace falta reservar}.\nhacer falta = ser necessário (≠ sentir falta)."
   },
   {
    "type": "traducao",
    "f": "Fale: \"Tenho o costume de ler antes de dormir.\"",
    "b": "{Tengo la costumbre de leer} antes de dormir.\ntener la costumbre DE + infinitivo."
   },
   {
    "type": "traducao",
    "f": "Fale: \"Não é permitido entrar com cachorros.\"",
    "b": "{No está permitido entrar} con perros.\n= No se permite entrar con perros."
   },
   {
    "type": "traducao",
    "f": "Redação: abra o 2º argumento com 'além disso' e o contraste com 'no entanto'.",
    "b": "{Además}, … / {Sin embargo}, …\nAdemás, el transporte es barato. Sin embargo, hay mucho ruido."
   },
   {
    "type": "traducao",
    "f": "Redação: feche um texto de opinião com 'para concluir, acho que…'.",
    "b": "{Para concluir}, creo que…\nCreo que + indicativo (opinião afirmativa)."
   }
  ]
 }
}

export const B1_GRAMMAR: Record<WeekId, GrammarLesson> = { ...GRAMMAR_PHASE1, ...GRAMMAR_PHASE2 }
