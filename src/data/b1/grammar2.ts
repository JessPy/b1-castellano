// Fase 2 (depois da prova escrita): aulas 4P e flashcards dos temas que completam o B1. {texto} = destaque.
import type { GrammarLesson } from './types'

type Phase2Id = 's8' | 's9' | 's10' | 's11' | 's12' | 's13' | 's14' | 's15' | 's16' | 's17'

const ex = (items: string[], answers: string[]) =>
  `<h2>5. Exercícios</h2>\n<ol>${items.map((i) => `<li>${i}</li>`).join('')}</ol>\n<details class="reveal"><summary>Ver respostas</summary><ol>${answers.map((a) => `<li>${a}</li>`).join('')}</ol></details>`

export const GRAMMAR_PHASE2: Record<Phase2Id, GrammarLesson> = {
  s8: {
    short: 'Futuro e hipótese',
    title: 'Futuro simple (hablaré) e expressões de hipótese (quizá, a lo mejor, seguramente)',
    cardFormats: 'Formatos: lacuna (formas irregulares do futuro) + escolha (indicativo × subjuntivo depois de quizá / a lo mejor).',
    html: `
<div class="tip">Por que essa gramática existe? Para falar de planos e previsões (<em>mañana lloverá</em>) e para fazer suposições sobre o presente (<em>¿Dónde está Ana? — Estará en clase</em>). O futuro de suposição quase não existe em português falado, por isso brasileiros quase nunca o usam.</div>

<h2>1. Formas</h2>
<p>Infinitivo + <strong>-é, -ás, -á, -emos, -éis, -án</strong> (iguais para -ar, -er, -ir): hablaré, comerás, vivirá, iremos, seréis, estarán.</p>
<table><tr><th>Irregulares (a raiz muda, as terminações não)</th><th></th></tr>
<tr><td>tener → <strong>tendr</strong>é · poner → pondré · salir → saldré · venir → vendré · valer → valdré</td><td>o -e/-i vira -d-</td></tr>
<tr><td>poder → <strong>podr</strong>é · saber → sabré · haber → habrá · querer → querré · caber → cabré</td><td>cai a vogal</td></tr>
<tr><td>hacer → <strong>har</strong>é · decir → <strong>dir</strong>é</td><td>totalmente irregulares</td></tr></table>
<p>As mesmas raízes servem para o condicional (semana 5): tendría, podría, haría, diría.</p>

<h2>2. Usos</h2>
<ul>
<li><strong>Previsões e promessas:</strong> <span class="ex">Mañana <strong>hará</strong> sol. Te <strong>llamaré</strong> cuando llegue.</span></li>
<li><strong>Suposição sobre o presente</strong> (= "deve ser / será que"): <span class="ex">—¿Qué hora es? —<strong>Serán</strong> las diez.</span> <span class="ex">No contesta… <strong>estará</strong> durmiendo.</span></li>
<li><strong>Ir a + infinitivo</strong> = plano já decidido: <em>Este verano voy a viajar a Portugal.</em> O futuro simples soa mais distante ou menos certo.</li>
<li><strong>Hipótese com advérbios:</strong>
  <table><tr><th>Expressão</th><th>Modo</th></tr>
  <tr><td><strong>a lo mejor</strong>, igual (coloquial)</td><td>sempre indicativo: <em>A lo mejor viene mañana.</em></td></tr>
  <tr><td><strong>quizá(s), tal vez, probablemente, posiblemente</strong></td><td>indicativo ou subjuntivo (subjuntivo = mais dúvida): <em>Quizá viene / venga.</em></td></tr>
  <tr><td><strong>seguramente</strong>, seguro que</td><td>indicativo (alta probabilidade): <em>Seguramente llegará tarde.</em></td></tr>
  <tr><td><strong>puede (ser) que</strong>, es posible que</td><td>sempre subjuntivo: <em>Puede que llueva.</em></td></tr></table></li>
</ul>
<div class="tip">Regra prática para a prova: <strong>a lo mejor + indicativo</strong>, <strong>puede que + subjuntivo</strong>. Com quizá/tal vez, os dois estão certos.</div>

<h2>3. ⚠️ Erros típicos de brasileiros</h2>
<ul>
<li>✗ <em>teneré, podré-é, haceré, deciré</em> → ✓ <strong>tendré, podré, haré, diré</strong>.</li>
<li>✗ <em>A lo mejor venga</em> → ✓ <strong>A lo mejor viene</strong>.</li>
<li>✗ <em>Puede que viene</em> → ✓ <strong>Puede que venga</strong>.</li>
<li>✗ <em>Cuando llegaré, te llamo</em> → ✓ <strong>Cuando llegue</strong>, te llamo (cuando + futuro → subjuntivo; semana 13).</li>
<li>Português "deve estar em casa" → espanhol natural: <strong>Estará en casa</strong> (ou <em>debe de estar</em>).</li>
</ul>

<h2>4. Blurting</h2>
<p>Feche a aula e escreva: (1) as terminações; (2) 10 futuros irregulares; (3) a diferença entre <em>voy a</em> e o futuro; (4) qual modo depois de a lo mejor, quizá e puede que; (5) duas suposições sobre o que um amigo estará fazendo agora.</p>

${ex(
  ['El año que viene ______ (tener, yo) más tiempo libre.', 'Mañana te lo ______ (decir, yo) todo.', '—¿Dónde está Luis? —No sé, ______ (estar) en el gimnasio.', 'A lo mejor ______ (ir, nosotros) a Cádiz el sábado.', 'Puede que ______ (llover) esta tarde.', 'Seguramente ______ (haber) mucha gente en la Feria.', '¿Crees que ______ (poder, tú) venir a la cena?'],
  ['tendré', 'diré', 'estará', 'vamos', 'llueva', 'habrá', 'podrás'],
)}

<h2>6. Produção oral</h2>
<p>Grave 2 minutos: "¿Cómo será tu vida dentro de cinco años?" (futuro) e depois olhe uma foto qualquer e faça 4 suposições: "Serán amigos… Estarán de vacaciones… A lo mejor…".</p>`,
    cards: [
      { type: 'lacuna', f: 'tener → yo ______ (futuro)', b: '{tendré}\nO -e- vira -d-: tendré, pondré, saldré, vendré.' },
      { type: 'lacuna', f: 'hacer → nosotros ______ (futuro)', b: '{haremos}\nRaiz irregular: har-.\nHaremos una fiesta.' },
      { type: 'lacuna', f: 'decir → ellos ______ (futuro)', b: '{dirán}\nRaiz irregular: dir-.\n¿Qué dirán tus padres?' },
      { type: 'lacuna', f: 'saber → tú ______ (futuro)', b: '{sabrás}\nCai a vogal: sabr-, podr-, querr-, habr-.' },
      { type: 'escolha', f: 'A lo mejor ______ mañana. (viene / venga)', b: '{viene}\nA lo mejor + indicativo, sempre.' },
      { type: 'escolha', f: 'Puede que ______ tarde. (llega / llegue)', b: '{llegue}\nPuede que / es posible que + subjuntivo.' },
      { type: 'escolha', f: 'Quizá ______ razón. (tienes / tengas)', b: '{tienes} ou {tengas}\nCom quizá/tal vez os dois servem; o subjuntivo marca mais dúvida.' },
      { type: 'situacao', f: 'Seu amigo não atende o telefone. Faça uma suposição com o futuro.', b: '{Estará} ocupado / {Estará} durmiendo.\nFuturo de suposição = "deve estar".' },
      { type: 'correcao', f: 'Qual o erro? "El próximo año teneré un trabajo nuevo."', b: '✓ {tendré}\nteneré não existe: tener → tendr-.' },
      { type: 'traducao', f: 'Fale: "Devem ser umas oito horas."', b: '{Serán} las ocho.\nSuposição sobre o presente com futuro.' },
      { type: 'escolha', f: 'Plano já decidido: Este verano ______ a Italia. (voy a viajar / viajaré quizá)', b: '{voy a viajar}\nir a + infinitivo para planos decididos.' },
    ],
  },
  s9: {
    short: 'Pluscuamperfecto e relato',
    title: 'Pretérito pluscuamperfecto (había hecho) e como montar um relato no passado',
    cardFormats: 'Formatos: lacuna (había + particípio irregular) + escolha (qual passado no relato).',
    html: `
<div class="tip">Por que existe? Para contar algo que aconteceu <strong>antes de outro fato passado</strong>: <em>Cuando llegué a la estación, el tren ya <strong>había salido</strong>.</em> É o "tinha saído" do português, e é muito parecido. O difícil é combinar os quatro passados num relato.</div>

<h2>1. Formas</h2>
<p><strong>había, habías, había, habíamos, habíais, habían</strong> + particípio (hablado, comido, vivido). Irregulares: hecho, dicho, visto, puesto, vuelto, escrito, abierto, roto, muerto, descubierto.</p>

<h2>2. Os quatro passados num relato</h2>
<table><tr><th>Tempo</th><th>Função</th><th>Exemplo</th></tr>
<tr><td>Imperfecto</td><td>cenário, descrição, hábitos</td><td><em>Era domingo y hacía mucho calor.</em></td></tr>
<tr><td>Indefinido</td><td>ações que fazem a história avançar</td><td><em>De repente, sonó el teléfono.</em></td></tr>
<tr><td>Pluscuamperfecto</td><td>o que já tinha acontecido antes</td><td><em>Mi hermana me había dicho que vendría.</em></td></tr>
<tr><td>Estaba + gerundio</td><td>ação em curso interrompida</td><td><em>Estaba durmiendo cuando sonó.</em></td></tr></table>
<p><strong>Marcadores de relato:</strong> aquel día, al principio, de repente, entonces, en ese momento, al final, al cabo de un rato, nunca antes había…</p>
<div class="tip">Na redação da prova, use pelo menos um pluscuamperfecto com <strong>ya</strong> ou <strong>nunca antes</strong>: <em>Nunca antes había visto el mar.</em> Mostra alcance B1.</div>

<h2>3. ⚠️ Erros típicos de brasileiros</h2>
<ul>
<li>✗ <em>Cuando llegué, el tren ya salió</em> (ordem confusa) → ✓ <strong>ya había salido</strong>.</li>
<li>✗ <em>tenía salido</em> (calco do "tinha saído") → ✓ <strong>había salido</strong>. Em espanhol o auxiliar é sempre <em>haber</em>.</li>
<li>✗ <em>había abrido, había hacido</em> → ✓ <strong>había abierto, había hecho</strong>.</li>
<li>✗ separar o auxiliar: <em>había ya comido</em> → ✓ <strong>ya había comido</strong>.</li>
</ul>

<h2>4. Blurting</h2>
<p>Sem olhar: formas de haber no imperfecto; 8 particípios irregulares; a função de cada um dos quatro passados; 6 marcadores de relato.</p>

${ex(
  ['Cuando llegamos al cine, la película ya ______ (empezar).', 'Nunca antes ______ (ver, yo) una tormenta así.', 'Le pregunté si ______ (hacer, él) los deberes.', '______ (ser) las once de la noche y ______ (llover).', 'Yo ______ (estar) cocinando cuando ______ (llamar) mi madre.', 'Me dijo que ______ (perder) las llaves el día anterior.'],
  ['había empezado', 'había visto', 'había hecho', 'Eran · llovía', 'estaba · llamó', 'había perdido'],
)}

<h2>6. Produção oral</h2>
<p>Grave 2–3 minutos: "Un día en que todo salió mal". Use os quatro passados e pelo menos dois pluscuamperfectos.</p>`,
    cards: [
      { type: 'lacuna', f: 'Cuando llegué, el tren ya ______ (salir).', b: '{había salido}\nAção anterior a outra no passado.' },
      { type: 'lacuna', f: 'Nunca antes ______ (ver, yo) el mar.', b: '{había visto}\nnunca antes + pluscuamperfecto.' },
      { type: 'lacuna', f: 'Le pregunté si ______ (hacer, ella) la reserva.', b: '{había hecho}\nParticípio irregular: hecho.' },
      { type: 'correcao', f: 'Qual o erro? "Cuando llegué a casa, ya tenía cenado."', b: '✓ ya {había cenado}\nO auxiliar é sempre haber (não tener).' },
      { type: 'correcao', f: 'Qual o erro? "Había abrido la ventana."', b: '✓ {había abierto}\nabrir → abierto.' },
      { type: 'escolha', f: '______ un día precioso y el sol brillaba. (Fue / Era)', b: '{Era}\nCenário/descrição → imperfecto.' },
      { type: 'escolha', f: 'De repente, ______ la luz. (se iba / se fue)', b: '{se fue}\nAção pontual que faz a história avançar → indefinido.' },
      { type: 'escolha', f: '______ duchándome cuando sonó el timbre. (Estuve / Estaba)', b: '{Estaba}\nAção em curso interrompida → estaba + gerundio.' },
      { type: 'traducao', f: 'Fale: "Ela me disse que já tinha comido."', b: 'Me dijo que ya {había comido}.' },
      { type: 'situacao', f: 'Abra um relato com um marcador e um cenário no imperfecto.', b: '{Aquel día} hacía mucho frío y…\nMarcadores: aquel día, al principio, de repente, al final.' },
    ],
  },
  s10: {
    short: 'Prova oral: opinar e descrever',
    title: 'Prova oral: descrever uma foto, comparar e dar opinião (acordo e desacordo)',
    cardFormats: 'Formatos: situação (o que dizer na prova oral) + escolha (creo que × no creo que + subjuntivo).',
    html: `
<div class="tip">A prova oral (4–10 de fevereiro) tem a descrição de uma foto (Tarea 2) e uma conversa sobre o tema (Tarea 3). O examinador avalia se você descreve com ordem, faz suposições, compara e justifica opiniões. Esta semana é de frases-ferramenta.</div>

<h2>1. Descrever uma foto (Tarea 2)</h2>
<ul>
<li><strong>Visão geral:</strong> En la foto se ve / aparece(n)… · Parece que es… · Es una foto de…</li>
<li><strong>Lugar:</strong> en primer plano · al fondo · a la izquierda / a la derecha · en el centro · encima de / debajo de / al lado de</li>
<li><strong>Pessoas:</strong> Lleva (ropa) · Tiene el pelo… · Está sentado/a, de pie · Está + gerundio (está leyendo)</li>
<li><strong>Suposições (semana 8):</strong> Serán amigos · Estarán de vacaciones · A lo mejor acaban de llegar · Parece que están contentos</li>
<li><strong>Relacionar com você:</strong> Me recuerda a… · Yo también suelo… · En mi país esto es diferente porque…</li>
</ul>

<h2>2. Opinar, concordar, discordar</h2>
<table><tr><th>Função</th><th>Expressões</th><th>Modo</th></tr>
<tr><td>Opinião</td><td>creo que, pienso que, me parece que, en mi opinión, para mí</td><td>indicativo</td></tr>
<tr><td>Opinião negada</td><td>no creo que, no pienso que, no me parece que</td><td><strong>subjuntivo</strong></td></tr>
<tr><td>Valorar</td><td>es importante / necesario / normal que…</td><td>subjuntivo</td></tr>
<tr><td>Concordar</td><td>(Estoy) de acuerdo · Tienes razón · Yo también / Yo tampoco · Claro</td><td></td></tr>
<tr><td>Discordar com educação</td><td>No estoy de acuerdo del todo · Depende · Sí, pero… · Yo no lo veo así</td><td></td></tr></table>
<p><strong>Comparar:</strong> más/menos + adj + que · tan + adj + como · tanto/a/os/as + sust + como · mejor/peor/mayor/menor (✗ más bueno).</p>
<p><strong>Ganhar tempo (natural):</strong> Pues… · A ver… · Es una buena pregunta · Lo que quiero decir es que…</p>

<h2>3. ⚠️ Erros típicos de brasileiros</h2>
<ul>
<li>✗ <em>No creo que es verdad</em> → ✓ <strong>No creo que sea</strong> verdad.</li>
<li>✗ <em>Creo que sea</em> → ✓ <strong>Creo que es</strong> (afirmativo = indicativo).</li>
<li>✗ <em>Estoy de acuerdo contigo de que…</em> → ✓ <strong>Estoy de acuerdo contigo en que…</strong></li>
<li>✗ <em>más bueno, más malo</em> → ✓ <strong>mejor, peor</strong>.</li>
<li>✗ <em>En la foto tiene dos chicos</em> → ✓ <strong>hay / se ven / aparecen</strong> dos chicos.</li>
</ul>

<h2>4. Blurting</h2>
<p>Escreva de memória: 6 expressões de lugar na foto; 4 formas de suposição; 3 de opinião + 3 de desacordo educado; a regra de creo que × no creo que.</p>

${ex(
  ['En la foto ______ (aparecer) tres personas.', 'No creo que ______ (ser) una buena idea.', 'Creo que la ciudad ______ (ser) más tranquila que Madrid.', 'Es importante que los niños ______ (hacer) deporte.', 'Mi barrio es ______ ruidoso ______ el centro.', 'Estoy de acuerdo contigo ______ que hace falta más transporte público.'],
  ['aparecen', 'sea', 'es', 'hagan', 'tan · como', 'en'],
)}

<h2>6. Produção oral</h2>
<p>Todos os dias desta semana: escolha uma foto (revista, Instagram, Google Imagens "familia en la playa", "mercado") e grave 2 minutos de descrição + 1 minuto de opinião sobre o tema. Use o Shadowing para imitar a entonação.</p>`,
    cards: [
      { type: 'situacao', f: 'Prova oral: comece a descrever a foto.', b: '{En la foto se ve / aparece}…\nDepois: en primer plano, al fondo, a la izquierda…' },
      { type: 'situacao', f: 'Diga onde está uma árvore que aparece atrás das pessoas.', b: '{Al fondo} hay un árbol.\nen primer plano ≠ al fondo.' },
      { type: 'situacao', f: 'Faça uma suposição sobre as pessoas da foto.', b: '{Serán} compañeros de trabajo / {A lo mejor} están celebrando algo.' },
      { type: 'escolha', f: 'No creo que ______ fácil. (es / sea)', b: '{sea}\nOpinião negada → subjuntivo.' },
      { type: 'escolha', f: 'Creo que ______ difícil. (es / sea)', b: '{es}\nOpinião afirmativa → indicativo.' },
      { type: 'correcao', f: 'Qual o erro? "Este café es más bueno que el otro."', b: '✓ {mejor}\nbueno → mejor, malo → peor.' },
      { type: 'correcao', f: 'Qual o erro? "En la foto tiene una mujer con un perro."', b: '✓ {hay / aparece} una mujer\ntener não é existencial em espanhol.' },
      { type: 'situacao', f: 'Discorde com educação do examinador.', b: '{No estoy de acuerdo del todo}, porque… / {Yo no lo veo así}.' },
      { type: 'lacuna', f: 'Estoy de acuerdo contigo ______ que es caro.', b: '{en}\nestar de acuerdo con alguien EN algo.' },
      { type: 'traducao', f: 'Fale: "Meu bairro é tão barulhento quanto o centro."', b: 'Mi barrio es {tan} ruidoso {como} el centro.' },
    ],
  },
  s11: {
    short: 'Ser/estar e por/para',
    title: 'Ser × estar (com adjetivos que mudam de sentido) e por × para',
    cardFormats: 'Formatos: escolha (os dois pares mais errados por brasileiros) + correção de erro.',
    html: `
<div class="tip">Por que revisar? São os erros que mais aparecem nas redações de brasileiros, porque o português usa as mesmas palavras com divisões um pouco diferentes. Na prova, contam como erros "graves" de correção.</div>

<h2>1. Ser × estar</h2>
<table><tr><th>SER</th><th>ESTAR</th></tr>
<tr><td>identidade, profissão, origem, material, caráter: <em>Es médica. Es de Brasil. Es simpático.</em></td><td>estado, resultado, localização: <em>Está cansada. Está en Sevilla. La tienda está cerrada.</em></td></tr>
<tr><td><strong>eventos</strong> (onde/quando acontecem): <em>La fiesta <strong>es</strong> en mi casa.</em></td><td>pessoas e objetos (onde estão): <em>Mi casa <strong>está</strong> en Triana.</em></td></tr>
<tr><td>hora, data: <em>Son las tres. Hoy es lunes.</em></td><td><em>Estamos a 5 de enero. Estamos en invierno.</em></td></tr></table>
<p><strong>Adjetivos que mudam de sentido:</strong> ser listo (inteligente) × estar listo (pronto) · ser rico (ter dinheiro) × estar rico (gostoso) · ser aburrido (chato) × estar aburrido (entediado) · ser malo (mau) × estar malo (doente) · ser verde (cor) × estar verde (imaturo).</p>
<p><strong>Haber × estar:</strong> <em>hay</em> + indefinido (hay un banco, hay muchos bares) × <em>está(n)</em> + definido (el banco está en la esquina).</p>

<h2>2. Por × para</h2>
<table><tr><th>PARA</th><th>POR</th></tr>
<tr><td>finalidade: <em>Estudio para aprobar.</em></td><td>causa: <em>Lo hago por ti. Gracias por todo.</em></td></tr>
<tr><td>destino: <em>Salgo para Madrid. Un regalo para ti.</em></td><td>movimento através: <em>Paseamos por el centro.</em></td></tr>
<tr><td>prazo: <em>Es para el lunes.</em></td><td>tempo aproximado / parte do dia: <em>por la mañana, por Navidad</em></td></tr>
<tr><td>opinião: <em>Para mí, es fácil.</em></td><td>meio e troca: <em>por teléfono, por 10 euros</em>; voz passiva: <em>escrito por Cervantes</em></td></tr></table>

<h2>3. ⚠️ Erros típicos de brasileiros</h2>
<ul>
<li>✗ <em>La reunión está en la sala 3</em> → ✓ <strong>es</strong> en la sala 3 (evento).</li>
<li>✗ <em>Hay el supermercado cerca</em> → ✓ <strong>El supermercado está</strong> cerca / <strong>Hay un</strong> supermercado cerca.</li>
<li>✗ <em>Estoy aburrido</em> querendo dizer "sou chato" → ✓ <strong>Soy aburrido</strong>.</li>
<li>✗ <em>Gracias para todo</em> → ✓ <strong>Gracias por</strong> todo.</li>
<li>✗ <em>por la noche</em> ≠ <em>a la noche</em>; ✗ <em>en la mañana</em> (soa latino) → ✓ <strong>por la mañana</strong>.</li>
</ul>

<h2>4. Blurting</h2>
<p>Escreva as duas tabelas de memória e 5 pares de adjetivos ser/estar com tradução.</p>

${ex(
  ['El concierto ______ en el estadio.', 'Mi piso ______ cerca de la universidad.', 'Esta paella ______ riquísima.', '______ un mercado muy bonito en mi barrio.', 'Gracias ______ tu ayuda.', 'Necesito el informe ______ el viernes.', 'Te llamo ______ teléfono ______ la tarde.'],
  ['es', 'está', 'está', 'Hay', 'por', 'para', 'por · por'],
)}

<h2>6. Produção oral</h2>
<p>Grave: descreva sua casa e seu bairro (ser/estar/hay) e explique por que estuda espanhol e para que (por/para).</p>`,
    cards: [
      { type: 'escolha', f: 'La fiesta ______ en casa de Marta. (es / está)', b: '{es}\nEventos: ser + lugar.' },
      { type: 'escolha', f: 'Marta ______ en casa. (es / está)', b: '{está}\nPessoas e objetos: estar + lugar.' },
      { type: 'escolha', f: '¡Qué rica ______ la tortilla! (es / está)', b: '{está}\nestar rico = estar gostoso (sabor agora).' },
      { type: 'escolha', f: '______ una farmacia en esta calle? (¿Hay / ¿Está)', b: '{¿Hay}\nhay + indefinido; la farmacia está…' },
      { type: 'escolha', f: 'Ya ______ listos, podemos salir. (somos / estamos)', b: '{estamos}\nestar listo = pronto; ser listo = inteligente.' },
      { type: 'escolha', f: 'Gracias ______ venir. (por / para)', b: '{por}\nCausa/agradecimento → por.' },
      { type: 'escolha', f: 'Ahorro ______ comprar un coche. (por / para)', b: '{para}\nFinalidade → para.' },
      { type: 'escolha', f: 'Me gusta pasear ______ el río. (por / para)', b: '{por}\nMovimento através/ao longo → por.' },
      { type: 'correcao', f: 'Qual o erro? "Hay el banco al lado de mi casa."', b: '✓ {El banco está} al lado… / {Hay un} banco…' },
      { type: 'correcao', f: 'Qual o erro? "Trabajo en la mañana y estudio en la noche."', b: '✓ {por la mañana} · {por la noche}\nPartes do dia: por.' },
      { type: 'traducao', f: 'Fale: "Para mim, o mais difícil é a pronúncia."', b: '{Para mí}, lo más difícil es la pronunciación.' },
    ],
  },
  s12: {
    short: 'Pronomes OD/OI',
    title: 'Pronomes de objeto direto e indireto, combinados (se lo) e posição',
    cardFormats: 'Formatos: lacuna (substituir por pronomes) + correção (le × lo, posição).',
    html: `
<div class="tip">Por que existe? Para não repetir: <em>¿Le diste el libro a Ana? — Sí, <strong>se lo</strong> di.</em> No português falado quase não usamos esses pronomes ("dei pra ela"), então eles somem das redações de brasileiros, e o texto fica repetitivo.</div>

<h2>1. Formas</h2>
<table><tr><th></th><th>Objeto direto (o quê?)</th><th>Objeto indireto (a quem?)</th></tr>
<tr><td>yo / tú</td><td>me / te</td><td>me / te</td></tr>
<tr><td>él, ella, usted</td><td><strong>lo / la</strong></td><td><strong>le</strong></td></tr>
<tr><td>nosotros / vosotros</td><td>nos / os</td><td>nos / os</td></tr>
<tr><td>ellos, ellas, ustedes</td><td><strong>los / las</strong></td><td><strong>les</strong></td></tr></table>
<p><strong>Ordem:</strong> indireto antes do direto: <em>me lo, te la, nos los</em>. <strong>le/les + lo/la/los/las → se</strong>: <em>✗ le lo → ✓ se lo</em>.</p>
<p><strong>Duplicação obrigatória</strong> com o indireto: <em><strong>Le</strong> regalé flores <strong>a mi madre</strong>.</em> E com o direto anteposto: <em>El libro <strong>lo</strong> tengo yo.</em></p>

<h2>2. Posição</h2>
<ul>
<li>Antes do verbo conjugado: <em>Te lo explico.</em></li>
<li>Colado ao infinitivo, gerúndio e imperativo afirmativo: <em>Voy a explicártelo / Te lo voy a explicar. Estoy haciéndolo / Lo estoy haciendo. ¡Dímelo!</em></li>
<li>Imperativo negativo: antes: <em>¡No me lo digas!</em> (semana 4).</li>
<li>Acento ao juntar: <em>explicártelo, dámelo, comprándola</em>.</li>
</ul>

<h2>3. ⚠️ Erros típicos de brasileiros</h2>
<ul>
<li>✗ <em>Vi ella ayer</em> → ✓ <strong>La vi</strong> ayer.</li>
<li>✗ <em>Le lo di</em> → ✓ <strong>Se lo</strong> di.</li>
<li>✗ <em>Regalé flores a mi madre</em> (sem le) → ✓ <strong>Le</strong> regalé flores a mi madre.</li>
<li>✗ <em>Dame lo</em> → ✓ <strong>Dámelo</strong> (junto e com acento).</li>
<li>Na Espanha você vai ouvir <em>le</em> para homem como OD (<em>le vi</em>, leísmo aceito). Na prova, use <strong>lo</strong>: nunca está errado.</li>
</ul>

<h2>4. Blurting</h2>
<p>Escreva a tabela; a regra le → se; três posições possíveis com "voy a decir"; dois imperativos com dois pronomes.</p>

${ex(
  ['¿Has comprado el pan? — Sí, ya ______ he comprado.', '¿Le has dado el regalo a Pedro? — Sí, ______ ______ di ayer.', 'Las llaves, ¿dónde ______ has puesto?', '¿Me prestas tu bici? — Sí, ______ ______ presto.', 'Quiero enseñar______ las fotos (a vosotros).', '¡Di______ la verdad! (a mí, la verdad)'],
  ['lo', 'se lo', 'las', 'te la', 'os', 'Dímela'],
)}

<h2>6. Produção oral</h2>
<p>Grave: conte o que você deu de presente no último Natal e a quem, e o que te deram, usando pronomes ("A mi madre le regalé un libro; se lo compré en…").</p>`,
    cards: [
      { type: 'lacuna', f: '¿Has visto a Laura? — Sí, ______ vi ayer.', b: '{la}\nObjeto direto feminino: la.' },
      { type: 'lacuna', f: '¿Le diste el dinero a tu hermano? — Sí, ______ di.', b: '{se lo}\nle + lo → se lo.' },
      { type: 'lacuna', f: '¿Me dejas tus apuntes? — Sí, ______ dejo.', b: '{te los}\nIndireto antes do direto.' },
      { type: 'lacuna', f: 'Voy a regalár______ un libro (a ella, un libro).', b: '{selo}: Voy a regalárselo / Se lo voy a regalar.' },
      { type: 'correcao', f: 'Qual o erro? "Ayer vi ella en el centro."', b: '✓ Ayer {la vi} en el centro.' },
      { type: 'correcao', f: 'Qual o erro? "Le lo expliqué dos veces."', b: '✓ {Se lo} expliqué dos veces.' },
      { type: 'correcao', f: 'Qual o erro? "Escribí un correo a mi jefe." (falta algo para soar natural)', b: '✓ {Le} escribí un correo a mi jefe.\nDuplicação do indireto.' },
      { type: 'lacuna', f: 'Imperativo: Da me lo → ______', b: '{Dámelo}\nJunto ao imperativo afirmativo, com acento.' },
      { type: 'lacuna', f: 'Imperativo negativo: (decir, a mí, eso) ¡No ______!', b: '¡No {me lo digas}!\nNegativo: pronomes antes.' },
      { type: 'traducao', f: 'Fale: "Estou fazendo isso agora." (duas formas)', b: '{Lo estoy haciendo} / {Estoy haciéndolo} ahora.' },
    ],
  },
  s13: {
    short: 'Subjuntivo: cuando e para que',
    title: 'Subjuntivo em orações temporais (cuando, en cuanto, hasta que) e finais (para que)',
    cardFormats: 'Formatos: escolha (cuando + indicativo × subjuntivo) + lacuna (para + infinitivo × para que + subjuntivo).',
    html: `
<div class="tip">Por que existe? O espanhol marca com o subjuntivo o que <strong>ainda não aconteceu</strong> depois de "quando": <em>Cuando <strong>tenga</strong> tiempo, te llamo.</em> O português usa o futuro do subjuntivo ("quando tiver"), que não existe no espanhol moderno, por isso brasileiros inventam "cuando tendré" ou "cuando tengo".</div>

<h2>1. Temporais</h2>
<table><tr><th>Situação</th><th>Modo</th><th>Exemplo</th></tr>
<tr><td>Futuro (ainda não aconteceu)</td><td><strong>subjuntivo</strong></td><td><em>Cuando <strong>llegue</strong> a casa, te escribo.</em></td></tr>
<tr><td>Hábito ou verdade geral</td><td>indicativo</td><td><em>Cuando <strong>llego</strong> a casa, siempre me ducho.</em></td></tr>
<tr><td>Passado</td><td>indicativo</td><td><em>Cuando <strong>llegué</strong>, ya estaban allí.</em></td></tr>
<tr><td>Pergunta (¿cuándo?)</td><td>indicativo/futuro</td><td><em>¿Cuándo vendrás?</em></td></tr></table>
<p>Funciona igual com <strong>en cuanto</strong> (assim que), <strong>hasta que</strong>, <strong>después de que</strong>, <strong>mientras</strong>, <strong>siempre que</strong>. <strong>Antes de que</strong> leva sempre subjuntivo.</p>

<h2>2. Finais</h2>
<ul>
<li><strong>para + infinitivo</strong> quando o sujeito é o mesmo: <em>Estudio para aprobar.</em></li>
<li><strong>para que + subjuntivo</strong> quando o sujeito muda: <em>Te lo explico <strong>para que</strong> lo <strong>entiendas</strong>.</em></li>
<li>Pergunta: <em>¿Para qué…?</em> (indicativo): <em>¿Para qué sirve esto?</em></li>
</ul>
<div class="tip">Truque: se em português dá para dizer "quando eu <strong>tiver</strong>", "assim que você <strong>chegar</strong>", em espanhol é presente do subjuntivo.</div>

<h2>3. ⚠️ Erros típicos de brasileiros</h2>
<ul>
<li>✗ <em>Cuando tendré dinero, viajaré</em> → ✓ <strong>Cuando tenga</strong> dinero, viajaré.</li>
<li>✗ <em>Cuando tengo vacaciones, iré a Brasil</em> (futuro) → ✓ <strong>Cuando tenga</strong> vacaciones…</li>
<li>✗ <em>Te lo digo para que lo sabes</em> → ✓ <strong>para que lo sepas</strong>.</li>
<li>✗ <em>para que yo apruebe</em> (mesmo sujeito) → ✓ <strong>para aprobar</strong>.</li>
</ul>

<h2>4. Blurting</h2>
<p>Escreva a tabela de cuando; 5 conectores temporais; a regra de para × para que; 6 subjuntivos irregulares (tenga, haga, diga, sepa, vaya, sea).</p>

${ex(
  ['Cuando ______ (terminar, yo) el curso, buscaré trabajo.', 'Cuando ______ (ser, yo) pequeña, vivía en el campo.', 'Llámame en cuanto ______ (saber, tú) algo.', 'No me voy hasta que ______ (venir, tú).', 'Te dejo mis apuntes para que ______ (estudiar, tú).', 'Ahorro para ______ (viajar, yo) en verano.', 'Siempre que ______ (ir, yo) a Madrid, visito el Prado.'],
  ['termine', 'era', 'sepas', 'vengas', 'estudies', 'viajar', 'voy'],
)}

<h2>6. Produção oral</h2>
<p>Grave: "¿Qué harás cuando termines el curso? ¿Y cuando vuelvas a Brasil?". Use cuando, en cuanto e hasta que com subjuntivo.</p>`,
    cards: [
      { type: 'escolha', f: 'Cuando ______ tiempo, te llamo. (tengo / tenga / tendré)', b: '{tenga}\nFuturo depois de cuando → subjuntivo.' },
      { type: 'escolha', f: 'Cuando ______ tiempo, siempre leo. (tengo / tenga)', b: '{tengo}\nHábito → indicativo.' },
      { type: 'escolha', f: 'Cuando ______ a Sevilla, no conocía a nadie. (llegué / llegue)', b: '{llegué}\nPassado → indicativo.' },
      { type: 'lacuna', f: 'Avísame en cuanto ______ (llegar, tú).', b: '{llegues}\nen cuanto + futuro → subjuntivo.' },
      { type: 'lacuna', f: 'Espera aquí hasta que yo ______ (volver).', b: '{vuelva}' },
      { type: 'lacuna', f: 'Hay que salir antes de que ______ (empezar) a llover.', b: '{empiece}\nantes de que → sempre subjuntivo.' },
      { type: 'escolha', f: 'Estudio mucho para ______. (aprobar / que apruebe)', b: '{aprobar}\nMesmo sujeito → para + infinitivo.' },
      { type: 'lacuna', f: 'Te lo explico para que lo ______ (entender, tú).', b: '{entiendas}\nSujeito diferente → para que + subjuntivo.' },
      { type: 'correcao', f: 'Qual o erro? "Cuando tendré vacaciones, iré a Brasil."', b: '✓ Cuando {tenga} vacaciones, iré a Brasil.' },
      { type: 'traducao', f: 'Fale: "Assim que eu souber, te conto."', b: '{En cuanto lo sepa}, te lo cuento.' },
    ],
  },
  s14: {
    short: 'Subjuntivo: sentimentos e aunque',
    title: 'Subjuntivo para sentimentos e valorações (me alegra que, es normal que) e concessivas (aunque)',
    cardFormats: 'Formatos: lacuna (verbo no subjuntivo) + situação (reagir a notícias) + escolha (aunque + indicativo × subjuntivo).',
    html: `
<div class="tip">Por que existe? Quando reagimos a algo (<em>me alegro de que vengas</em>) ou o avaliamos (<em>es una pena que no puedas</em>), o fato já não é "informação nova": é algo sobre o qual damos uma opinião. Essa reação pede subjuntivo. É muito usado em e-mails informais da prova ("¡Qué bien que…!").</div>

<h2>1. Sentimentos</h2>
<p><strong>Me / te / le + alegra, molesta, preocupa, da pena, da miedo, encanta, sorprende + que + subjuntivo</strong>: <em>Me molesta que la gente <strong>hable</strong> alto.</em></p>
<p><strong>Me alegro de que</strong>, <strong>siento que</strong>, <strong>tengo miedo de que</strong> + subjuntivo: <em>Siento que no <strong>puedas</strong> venir.</em></p>
<p>Mesmo sujeito → infinitivo: <em>Me alegro de <strong>verte</strong>. Me molesta <strong>llegar</strong> tarde.</em></p>

<h2>2. Valorações</h2>
<p><strong>Es / me parece + bueno, malo, normal, raro, una pena, increíble, lógico + que + subjuntivo</strong>. Reações curtas: <strong>¡Qué bien que…! ¡Qué pena que…! ¡Qué raro que…!</strong> + subjuntivo.</p>
<p>Atenção: <strong>es verdad / es cierto / está claro / es obvio que</strong> + <em>indicativo</em> (afirmam um fato). Negados: <em>no es verdad que + subjuntivo</em>.</p>

<h2>3. Aunque</h2>
<table><tr><th>aunque + indicativo</th><th>aunque + subjuntivo</th></tr>
<tr><td>fato conhecido/informado: <em>Aunque <strong>llueve</strong>, voy a salir.</em> (está chovendo)</td><td>hipótese ou fato que não importa: <em>Aunque <strong>llueva</strong>, voy a salir.</em> (mesmo que chova)</td></tr></table>
<p>Outros concessivos: <strong>a pesar de</strong> + infinitivo/sustantivo (<em>a pesar del frío</em>), <strong>sin embargo</strong> (no início da frase, com vírgula).</p>

<h2>4. ⚠️ Erros típicos de brasileiros</h2>
<ul>
<li>✗ <em>Me alegro que vienes</em> → ✓ <strong>Me alegro de que vengas</strong>.</li>
<li>✗ <em>Es normal que estás nerviosa</em> → ✓ <strong>Es normal que estés</strong> nerviosa.</li>
<li>✗ <em>Es verdad que sea caro</em> → ✓ <strong>Es verdad que es</strong> caro.</li>
<li>✗ <em>Mismo que llueva</em> (calco de "mesmo que") → ✓ <strong>Aunque llueva</strong>.</li>
</ul>

<h2>5. Blurting</h2>
<p>Escreva 8 expressões de sentimento/valoração com um exemplo; a exceção es verdad/está claro; a diferença aunque + indicativo × subjuntivo.</p>

${ex(
  ['Me encanta que mis amigos me ______ (visitar).', 'Es una pena que no ______ (poder, tú) venir.', 'Está claro que el español ______ (ser) útil.', '¡Qué bien que ______ (aprobar, tú) el examen!', 'Aunque ______ (estar, yo) cansada, iré a clase. (estou cansada)', 'Aunque me lo ______ (pedir, él), no lo haré. (hipótese)', 'Me molesta ______ (esperar, yo).'],
  ['visiten', 'puedas', 'es', 'hayas aprobado / apruebes', 'estoy', 'pida', 'esperar'],
)}

<h2>6. Produção oral</h2>
<p>Grave: reaja a 5 notícias inventadas ("Tu amiga se casa", "Suben los alquileres", "Cierran tu cafetería favorita") com ¡Qué bien/pena que…!, me preocupa que…, es normal que…</p>`,
    cards: [
      { type: 'lacuna', f: 'Me alegro de que ______ (venir, tú) a la fiesta.', b: '{vengas}\nSentimento + que → subjuntivo.' },
      { type: 'lacuna', f: 'Me molesta que la gente ______ (hablar) alto en el cine.', b: '{hable}' },
      { type: 'lacuna', f: 'Es normal que ______ (estar, tú) nerviosa antes del examen.', b: '{estés}\nValoração → subjuntivo.' },
      { type: 'situacao', f: 'Sua amiga conta que passou na prova. Reaja.', b: '¡{Qué bien que hayas aprobado}! / ¡Me alegro mucho!' },
      { type: 'situacao', f: 'Um amigo não pode ir ao seu aniversário. Reaja.', b: '¡{Qué pena que no puedas venir}!' },
      { type: 'escolha', f: 'Es verdad que el piso ______ caro. (es / sea)', b: '{es}\nes verdad / está claro + indicativo.' },
      { type: 'escolha', f: 'Aunque ______, saldremos. (mesmo que chova) (llueve / llueva)', b: '{llueva}\nHipótese → subjuntivo.' },
      { type: 'escolha', f: 'Aunque ______ mucho, no aprueba. (sabemos que estuda) (estudia / estudie)', b: '{estudia}\nFato conhecido → indicativo.' },
      { type: 'correcao', f: 'Qual o erro? "Mismo que no tenga tiempo, te ayudaré."', b: '✓ {Aunque} no tenga tiempo…\n"mismo que" é calco do português.' },
      { type: 'lacuna', f: 'Me encanta ______ (pasear, yo) por el río.', b: '{pasear}\nMesmo sujeito → infinitivo.' },
    ],
  },
  s15: {
    short: 'Orações de relativo',
    title: 'Orações de relativo: que, quien, donde, lo que (indicativo × subjuntivo)',
    cardFormats: 'Formatos: lacuna (escolher o relativo) + escolha (busco un piso que tiene / tenga).',
    html: `
<div class="tip">Por que existe? Para juntar duas frases e descrever algo sem repetir: <em>Tengo una amiga. Mi amiga vive en Cádiz → Tengo una amiga <strong>que</strong> vive en Cádiz.</em> Na redação, frases com relativo mostram coesão e alcance (critérios da prova).</div>

<h2>1. Relativos</h2>
<table><tr><th>Relativo</th><th>Uso</th><th>Exemplo</th></tr>
<tr><td><strong>que</strong></td><td>o mais comum (pessoas e coisas)</td><td><em>El libro que leo es bueno.</em></td></tr>
<tr><td><strong>el/la/los/las que</strong></td><td>depois de preposição</td><td><em>La chica con la que vivo es italiana.</em></td></tr>
<tr><td><strong>quien(es)</strong></td><td>pessoas, depois de preposição</td><td><em>El profesor con quien hablé…</em></td></tr>
<tr><td><strong>donde</strong></td><td>lugar</td><td><em>El bar donde nos conocimos.</em></td></tr>
<tr><td><strong>lo que</strong></td><td>"o que" (ideia, sem antecedente)</td><td><em>Lo que más me gusta es el clima.</em></td></tr>
<tr><td><strong>cuyo/a</strong></td><td>"cujo" (formal)</td><td><em>Un autor cuya obra…</em></td></tr></table>

<h2>2. Indicativo × subjuntivo</h2>
<ul>
<li>Antecedente <strong>conhecido/existente</strong> → indicativo: <em>Vivo en un piso que <strong>tiene</strong> terraza.</em></li>
<li>Antecedente <strong>desconhecido/procurado/inexistente</strong> → subjuntivo: <em>Busco un piso que <strong>tenga</strong> terraza. No hay nadie que <strong>sepa</strong> la respuesta.</em></li>
<li>Generalizações: <em>Los que <strong>quieran</strong> venir, que me avisen. Haz lo que <strong>quieras</strong>.</em></li>
</ul>

<h2>3. ⚠️ Erros típicos de brasileiros</h2>
<ul>
<li>✗ <em>Lo que me gusta es la playa</em> → certo! Mas ✗ <em>Me gusta el que dices</em> → ✓ <strong>lo que</strong> dices.</li>
<li>✗ <em>El chico que te hablé</em> → ✓ El chico <strong>del que</strong> te hablé (hablar DE).</li>
<li>✗ <em>Busco alguien que habla inglés</em> → ✓ Busco <strong>a</strong> alguien que <strong>hable</strong> inglés.</li>
<li>✗ <em>La ciudad que nací</em> → ✓ La ciudad <strong>donde / en la que</strong> nací.</li>
</ul>

<h2>4. Blurting</h2>
<p>Escreva a tabela de relativos e 2 pares indicativo × subjuntivo (tengo/busco; hay/no hay).</p>

${ex(
  ['Esta es la casa ______ nací.', '______ más me preocupa es el examen oral.', 'La amiga con ______ viajé vive en Granada.', 'Busco un trabajo que me ______ (permitir) estudiar.', 'Tengo un compañero que ______ (hablar) cinco idiomas.', 'No conozco a nadie que ______ (vivir) en Cádiz.', 'Puedes pedir lo que ______ (querer, tú).'],
  ['donde / en la que', 'Lo que', 'la que / quien', 'permita', 'habla', 'viva', 'quieras'],
)}

<h2>6. Produção oral</h2>
<p>Grave: descreva "el piso ideal que busco" (subjuntivo) e "el piso en el que vivo" (indicativo).</p>`,
    cards: [
      { type: 'lacuna', f: 'El restaurante ______ cenamos ayer era carísimo.', b: '{donde / en el que}\nLugar → donde.' },
      { type: 'lacuna', f: '______ más me gusta de Sevilla es la luz.', b: '{Lo que}\n"O que" sem antecedente → lo que.' },
      { type: 'lacuna', f: 'La chica con ______ comparto piso es alemana.', b: '{la que / quien}\nDepois de preposição.' },
      { type: 'lacuna', f: 'El chico ______ te hablé es mi primo. (hablar de)', b: '{del que / de quien}\nA preposição do verbo vem antes do relativo.' },
      { type: 'escolha', f: 'Busco un piso que ______ ascensor. (tiene / tenga)', b: '{tenga}\nAntecedente procurado → subjuntivo.' },
      { type: 'escolha', f: 'Vivo en un piso que ______ ascensor. (tiene / tenga)', b: '{tiene}\nAntecedente conhecido → indicativo.' },
      { type: 'escolha', f: 'No hay nadie que ______ hacerlo. (puede / pueda)', b: '{pueda}\nAntecedente inexistente → subjuntivo.' },
      { type: 'correcao', f: 'Qual o erro? "Busco alguien que habla alemán."', b: '✓ Busco {a alguien que hable} alemán.' },
      { type: 'correcao', f: 'Qual o erro? "Es la ciudad que nací."', b: '✓ Es la ciudad {donde / en la que} nací.' },
      { type: 'traducao', f: 'Fale: "Faça o que você quiser."', b: 'Haz {lo que quieras}.' },
    ],
  },
  s16: {
    short: 'Estilo indireto',
    title: 'Estilo indireto: contar o que alguém disse, perguntou ou pediu',
    cardFormats: 'Formatos: transformação (direto → indireto) + lacuna (mudança de tempos).',
    html: `
<div class="tip">Por que existe? Para contar conversas: <em>Mi jefe me dijo que <strong>tenía</strong> que trabajar el sábado.</em> Aparece em relatos e e-mails da prova ("Me ha dicho Ana que…") e nas tarefas de compreensão auditiva.</div>

<h2>1. Verbo introdutor no presente ou perfecto: os tempos não mudam</h2>
<p><em>"Estoy cansada" → Dice / Ha dicho que <strong>está</strong> cansada.</em></p>

<h2>2. Verbo introdutor no passado (dijo, explicó, contó): os tempos recuam</h2>
<table><tr><th>Direto</th><th>Indireto (dijo que…)</th></tr>
<tr><td>presente: "vivo en Sevilla"</td><td>imperfecto: <em>vivía en Sevilla</em></td></tr>
<tr><td>perfecto / indefinido: "he ido / fui"</td><td>pluscuamperfecto: <em>había ido</em> (indefinido pode ficar: <em>fue</em>)</td></tr>
<tr><td>futuro: "iré"</td><td>condicional: <em>iría</em></td></tr>
<tr><td>imperativo: "ven"</td><td>imperfecto de subjuntivo: <em>que viniera</em> (no B1, aceita-se: <em>me pidió que viniera</em>)</td></tr></table>
<p><strong>Outras mudanças:</strong> aquí → allí · hoy → aquel día · mañana → al día siguiente · ayer → el día anterior · este → ese/aquel · yo → él/ella.</p>

<h2>3. Perguntas e pedidos</h2>
<ul>
<li>Perguntas sim/não → <strong>si</strong>: <em>"¿Vienes?" → Me preguntó si iba.</em></li>
<li>Perguntas com pronome → mantém o pronome (com acento): <em>"¿Dónde vives?" → Me preguntó dónde vivía.</em></li>
<li>Ordens e pedidos → <strong>que + subjuntivo</strong>: <em>"Llámame" → Me dice que lo llame / Me dijo que lo llamara.</em></li>
</ul>

<h2>4. ⚠️ Erros típicos de brasileiros</h2>
<ul>
<li>✗ <em>Me preguntó que si venía</em> → aceito na fala, mas na escrita use <strong>Me preguntó si venía</strong>.</li>
<li>✗ <em>Me dijo que vendrá</em> (falando de algo já passado) → ✓ <strong>vendría</strong>.</li>
<li>✗ <em>Me dijo de venir</em> (calco de "me disse pra vir") → ✓ <strong>Me dijo que viniera</strong>.</li>
<li>Esquecer as mudanças de tempo/lugar: ✗ <em>Me dijo que mañana venía</em> (contando dias depois) → ✓ <strong>al día siguiente</strong>.</li>
</ul>

<h2>5. Blurting</h2>
<p>Escreva a tabela de mudanças de tempo, 5 mudanças de tempo/lugar e um exemplo de pergunta e de ordem.</p>

${ex(
  ['"Tengo hambre." → Dijo que ______ hambre.', '"He perdido el bus." → Me contó que ______ el bus.', '"Iré a la fiesta." → Dijo que ______ a la fiesta.', '"¿Tienes coche?" → Me preguntó ______ coche.', '"¿Cuándo llegas?" → Me preguntó ______.', '"Cierra la puerta." → Me pide que ______ la puerta.'],
  ['tenía', 'había perdido', 'iría', 'si tenía', 'cuándo llegaba', 'cierre'],
)}

<h2>6. Produção oral</h2>
<p>Grave: conte uma conversa recente (com o senhorio, um professor, uma amiga): "Me dijo que…, le pregunté si…, me pidió que…".</p>`,
    cards: [
      { type: 'traducao', f: 'Passe para o indireto: "Estoy cansada." → Dijo que…', b: 'Dijo que {estaba} cansada.\nPresente → imperfecto.' },
      { type: 'traducao', f: 'Passe para o indireto: "Iré mañana." → Dijo que…', b: 'Dijo que {iría al día siguiente}.\nFuturo → condicional; mañana → al día siguiente.' },
      { type: 'traducao', f: 'Passe para o indireto: "He terminado." → Me contó que…', b: 'Me contó que {había terminado}.' },
      { type: 'traducao', f: 'Passe para o indireto: "¿Vives aquí?" → Me preguntó…', b: 'Me preguntó {si vivía allí}.' },
      { type: 'traducao', f: 'Passe para o indireto: "¿Dónde trabajas?" → Me preguntó…', b: 'Me preguntó {dónde trabajaba}.' },
      { type: 'lacuna', f: '"Llámame." → Me dice que lo ______.', b: '{llame}\nOrdem → que + subjuntivo.' },
      { type: 'lacuna', f: '"Estoy en casa." → Dice que ______ en casa. (agora)', b: '{está}\nIntrodutor no presente: o tempo não muda.' },
      { type: 'correcao', f: 'Qual o erro? "Ayer Ana me dijo de ir al cine."', b: '✓ Ayer Ana me dijo {que fuéramos} al cine / me propuso ir al cine.' },
      { type: 'correcao', f: 'Qual o erro? "La semana pasada me dijo que vendrá hoy."', b: '✓ …me dijo que {vendría ese día / hoy}.\nIntrodutor no passado: futuro → condicional.' },
      { type: 'lacuna', f: 'aquí → ______ / ayer → ______', b: '{allí} / {el día anterior}' },
    ],
  },
  s17: {
    short: 'Condicionais e revisão B1',
    title: 'Orações condicionais (si + presente / si + imperfecto de subjuntivo) e revisão final do B1',
    cardFormats: 'Formatos: lacuna (as duas condicionais) + revisão mista dos temas do B1.',
    html: `
<div class="tip">Por que existe? Para falar de condições reais (<em>Si llueve, me quedo en casa</em>) e imaginárias (<em>Si <strong>tuviera</strong> dinero, <strong>viajaría</strong> por el mundo</em>). A condicional irreal é o "se eu tivesse… eu faria" e fecha o conteúdo do B1, junto com uma revisão geral.</div>

<h2>1. Condicional real (possível)</h2>
<p><strong>Si + presente</strong> → presente / futuro / imperativo: <em>Si tienes tiempo, <strong>llámame</strong>. Si estudias, <strong>aprobarás</strong>.</em> ✗ Nunca <em>si + futuro</em> ou <em>si + presente de subjuntivo</em>.</p>

<h2>2. Condicional irreal (hipotética, no presente)</h2>
<p><strong>Si + imperfecto de subjuntivo</strong> → <strong>condicional</strong>: <em>Si <strong>viviera</strong> en la playa, <strong>iría</strong> a nadar cada día.</em></p>
<p><strong>Formação do imperfecto de subjuntivo:</strong> 3ª pessoa do plural do indefinido − <em>-ron</em> + <strong>-ra, -ras, -ra, -ramos, -rais, -ran</strong>: hablaron → hablara · tuvieron → tuviera · fueron → fuera · hicieron → hiciera · pudieron → pudiera · dijeron → dijera.</p>
<div class="tip">É exatamente o "se eu tivesse / fosse / pudesse" do português: <em>si tuviera, si fuera, si pudiera</em>. Também serve depois de <strong>ojalá</strong> (desejo difícil) e de <strong>me gustaría que</strong>: <em>Me gustaría que vinieras.</em></div>

<h2>3. ⚠️ Erros típicos de brasileiros</h2>
<ul>
<li>✗ <em>Si tendría dinero…</em> → ✓ <strong>Si tuviera</strong> dinero… (nunca condicional depois de si).</li>
<li>✗ <em>Si llueverá</em> → ✓ <strong>Si llueve</strong>.</li>
<li>✗ <em>Si yo sería tú</em> → ✓ <strong>Si yo fuera tú</strong> / Yo que tú…</li>
<li>✗ <em>tuvisse, pudesse</em> (portunhol) → ✓ <strong>tuviera, pudiera</strong>.</li>
</ul>

<h2>4. Revisão final do B1 (checklist)</h2>
<ul>
<li>Passados: perfecto × indefinido × imperfecto × pluscuamperfecto (semanas 1, 2, 9).</li>
<li>Perífrases e verbos de mudança (3) · imperativo com pronomes (4, 12) · condicional de conselho (5).</li>
<li>Subjuntivo: desejos e conselhos (6), opinião negada (10), cuando/para que (13), sentimentos/aunque (14), relativos (15).</li>
<li>Futuro e hipótese (8) · ser/estar, por/para (11) · estilo indireto (16) · condicionais (17).</li>
</ul>
<p>Para cada tema que ainda parecer difícil: refaça os exercícios da aula, gere um texto na página <strong>Escrita</strong> sobre ele e veja na aba <strong>Evolução</strong> se a categoria de erro aparece.</p>

${ex(
  ['Si ______ (tener, tú) tiempo, ven a cenar.', 'Si ______ (tener, yo) más tiempo, aprendería a tocar la guitarra.', 'Si ______ (ser, yo) tú, no lo haría.', 'Si mañana ______ (hacer) sol, iremos a la playa.', '¿Qué ______ (hacer, tú) si te tocara la lotería?', 'Ojalá ______ (poder, yo) quedarme más tiempo en España.', 'Me gustaría que ______ (venir, vosotros) a Brasil.'],
  ['tienes', 'tuviera', 'fuera', 'hace', 'harías', 'pudiera', 'vinierais'],
)}

<h2>6. Produção oral</h2>
<p>Grave 3 minutos: "¿Qué harías si pudieras vivir un año en cualquier país?" e depois um balanço: "Lo que más me ha costado del B1 y cómo lo he superado".</p>`,
    cards: [
      { type: 'lacuna', f: 'Si ______ (llover) mañana, nos quedamos en casa.', b: '{llueve}\nCondição possível: si + presente.' },
      { type: 'lacuna', f: 'Si ______ (tener, yo) dinero, viajaría más.', b: '{tuviera}\nCondição irreal: si + imperfecto de subjuntivo.' },
      { type: 'lacuna', f: 'Si fuera rica, ______ (comprar, yo) una casa en la playa.', b: '{compraría}\nIrreal: condicional na consequência.' },
      { type: 'lacuna', f: 'Si yo ______ (ser) tú, hablaría con él.', b: '{fuera}\n= Yo que tú, hablaría con él.' },
      { type: 'correcao', f: 'Qual o erro? "Si tendría tiempo, iría contigo."', b: '✓ Si {tuviera} tiempo, iría contigo.\nNunca condicional depois de si.' },
      { type: 'correcao', f: 'Qual o erro? "Si lloverá, no saldremos."', b: '✓ Si {llueve}, no saldremos.' },
      { type: 'lacuna', f: 'Imperfecto de subjuntivo de poder (yo): ______', b: '{pudiera}\npudieron → pudie- + ra.' },
      { type: 'lacuna', f: 'Ojalá ______ (estar, tú) aquí. (desejo difícil)', b: '{estuvieras}' },
      { type: 'escolha', f: 'Revisão: Ayer ______ al médico. (he ido / fui)', b: '{fui}\nMarcador fechado → indefinido.' },
      { type: 'escolha', f: 'Revisão: Cuando ______ a casa, te escribo. (llego / llegue)', b: '{llegue}\nFuturo depois de cuando → subjuntivo.' },
      { type: 'escolha', f: 'Revisão: No creo que ______ verdad. (es / sea)', b: '{sea}\nOpinião negada → subjuntivo.' },
    ],
  },
}
