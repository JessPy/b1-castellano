import { addDays, diffDays, fromDateKey } from '@/lib/dates'
import type { DateKey } from '@/types'
import { B1_WORDS } from './words'
import { EXAM_DRILLS, EXAM_WRITING_TASKS } from './exam'
import type { PlanBlock, PlanWeek, PlanWord, Podcast, WeekId } from './types'

/**
 * Plano Español B1 (Método CAIZ).
 * Fase 1 (02/12/2026 a 17/01/2027): preparação intensiva para a prova escrita do Instituto de Idiomas da US (18/01/2027, manhã),
 * com treino de prova diário. Fase 2 (18/01 a 28/03/2027): os temas e o vocabulário que completam o B1, incluindo a prova oral.
 * Depois disso, modo de revisão contínua. Fonte das datas: "B1-Presentación 2026-27".
 *
 * A semana foi desenhada para cumprir as metas semanais padrão:
 *   vocabulário 25 palavras · speaking 3 sessões ≥ 10 min · listening 100 min · writing 3 textos ≥ 100 palavras · retenção 80%.
 *   → 5 palavras por dia (seg–sáb), escuta todos os dias (15 min; domingo 30), speaking e writing ter/qui/sáb.
 */

export const B1_PLAN = {
  start: '2026-12-02',
  exam: { date: '2027-01-18', label: 'Examen oficial escrito (mañana)' },
  otherDates: [
    { date: '2027-01-14', label: 'Último día de clase' },
    { date: '2027-01-15', label: 'Examen escrito de incidencias' },
    { date: '2027-01-22', label: 'Prueba oral de incidencias' },
    { date: '2027-02-04', label: 'Prueba oral: 4, 5, 8, 9 y 10 de febrero (orden alfabético)' },
  ],
  examFormat: [
    'Comprensión lectora: 3 tareas, 20 preguntas (25%)',
    'Comprensión auditiva: 3 tareas, 20 preguntas (25%)',
    'Expresión e interacción escritas: 2 tareas de unas 120 palabras (25%)',
    'Para pasar a la prueba oral hay que tener al menos el 50% en cada destreza.',
  ],
  restDays: ['2026-12-25', '2027-01-01', '2027-01-17'] as DateKey[],
  /** Treino de prova diário (leitura, escuta, 2ª tarefa escrita, revisão de erros) nesta janela */
  drillsFrom: '2026-12-07' as DateKey,
  drillsUntil: '2027-01-16' as DateKey,
  after: {
    title: 'Depois da semana 17: revisão contínua até dominar o B1',
    items: [
      'Todo dia: revisões dos seus flashcards (Vocabulário) e 15 min de escuta.',
      'Ter/qui/sáb: uma tarefa escrita no formato do exame, corrigida com IA; os erros vão para o arquivo.',
      'Sábado: treinar os erros pendentes e conferir em Escrita → Evolução quais categorias ainda são persistentes.',
      'Palavras guiadas que não chegaram ao nível ✓ no Vocabulário do plano voltam para a revisão.',
      'Aulas marcadas como "ainda difícil" na Gramática: refazer exercícios e blurting.',
    ],
  },
}

export const B1_WEEKS: PlanWeek[] = [
  {
    id: 's1', n: 1, phase: 1, start: '2026-12-02', end: '2026-12-06',
    topic: 'Pretérito perfecto vs. pretérito indefinido',
    why: 'Base de toda narração no passado; aparece na compreensão e nas duas redações.',
    writing: 'E-mail a um amigo contando o que você fez este mês em Sevilha e o que fez nas últimas férias (≈120 palavras). Use pelo menos 3 marcadores de cada tempo.',
    diary: 'Diário: o que você fez hoje e esta semana (perfecto) e o que fez no último fim de semana (indefinido).',
    message: 'Mensagem a uma amiga no Brasil: o que você já fez e o que ainda não fez em Sevilha (ya, todavía no, alguna vez).',
    monologue: "Monólogo: 'Una experiencia que ha merecido la pena': onde, quando, o que aconteceu e o que você aprendeu.",
  },
  {
    id: 's2', n: 2, phase: 1, start: '2026-12-07', end: '2026-12-13',
    topic: 'Pretérito imperfecto y contraste de pasados (+ estaba + gerundio)',
    why: 'Descrever cenário, idade, clima e sentimentos vs. ações concluídas: o ponto mais cobrado no B1.',
    writing: 'Conte uma anedota: algo inesperado que aconteceu com você numa viagem. Cenário no imperfecto, ações no indefinido (≈120 palavras).',
    diary: 'Diário: descreva sua casa e seu bairro de infância (imperfecto) e um dia concreto em que aconteceu algo (indefinido).',
    message: 'Mensagem a um amigo: conte uma anedota divertida da sua infância.',
    monologue: "Monólogo: 'Cómo era mi vida a los diez años': casa, escola, amigos, hábitos + um acontecimento marcante.",
  },
  {
    id: 's3', n: 3, phase: 1, start: '2026-12-14', end: '2026-12-20',
    topic: 'Perífrasis y verbos de cambio (dejar de, volver a, seguir + gerundio, llevar + gerundio; hacerse, ponerse, volverse, quedarse)',
    why: "Tema 'cambios en la vida' do livro; muito comum em textos de compreensão e na prova oral.",
    writing: 'Escreva sobre a mudança mais importante da sua vida: o que deixou de fazer, o que continua fazendo e como você mudou (≈120 palavras).',
    diary: 'Diário: o que você deixou de fazer, voltou a fazer e continua fazendo desde que chegou à Espanha.',
    message: 'E-mail a um amigo que pensa em mudar de carreira: conte como você mudou e dê sua opinião.',
    monologue: "Monólogo: 'Un cambio importante en mi vida' com llevar + gerundio, desde hace e verbos de mudança.",
  },
  {
    id: 's4', n: 4, phase: 1, start: '2026-12-21', end: '2026-12-27',
    topic: 'Imperativo afirmativo y negativo con pronombres',
    why: 'Dar instruções e conselhos; é o tema atual da aula (Consejos 1).',
    writing: 'Um amigo vai passar o Natal em Sevilha pela primeira vez. Mensagem com conselhos: o que fazer e o que não fazer (≈120 palavras).',
    diary: 'Diário: a receita de um prato brasileiro para um colega de apartamento (imperativo de tú).',
    message: 'Bilhete para os colegas de apartamento com as normas da casa durante as festas (imperativo afirmativo e negativo com pronomes).',
    monologue: "Monólogo: 'Cómo llegar de mi casa al centro' (tú) + 'Consejos para un turista en Sevilla' (usted).",
  },
  {
    id: 's5', n: 5, phase: 1, start: '2026-12-28', end: '2027-01-03',
    topic: 'Condicional: consejos, deseos y cortesía',
    why: "Consejos 2 do curso: 'deberías', 'yo que tú', pedidos educados e desejos.",
    writing: 'Responda a um fórum: uma pessoa quer reduzir o consumo de plástico em casa. Dê conselhos com o condicional (≈120 palavras).',
    diary: 'Diário: seus propósitos para 2027 e o que você faria se tivesse mais tempo.',
    message: 'Mensagem educada ao senhorio: explique um problema no apartamento e faça dois pedidos (¿podría…?, ¿le importaría…?).',
    monologue: "Monólogo: 'Mi vida ideal dentro de diez años' (me gustaría, me encantaría, preferiría).",
  },
  {
    id: 's6', n: 6, phase: 1, start: '2027-01-04', end: '2027-01-10',
    topic: 'Presente de subjuntivo: formas y usos para recomendar, desear y opinar',
    why: 'Consejos 3 do curso; é o tema que marca o salto de A2 para B1.',
    writing: 'Escreva a um amigo que vai estudar na Universidade de Sevilha: recomende (te recomiendo que…, es importante que…) e deseje sorte (ojalá…) (≈120 palavras).',
    diary: 'Diário: seus desejos para o semestre (espero que, ojalá) e sua opinião sobre a vida universitária (creo que / no creo que).',
    message: 'Mensagem de boa sorte para uma amiga que começa um trabalho novo (ojalá, espero que, te recomiendo que).',
    monologue: "Monólogo: 'Consejos para un estudiante extranjero en Sevilla' (te recomiendo que, es importante que, no creo que).",
  },
  {
    id: 's7', n: 7, phase: 1, start: '2027-01-11', end: '2027-01-17',
    topic: 'Repaso final + hábitos y normas (soler, cuantificadores, se puede / está prohibido)',
    why: 'Fechar lacunas e simular a prova escrita de 18/01.',
    writing: 'Simulado: duas tarefas de 120 palavras em 50 minutos (uma narração no passado + uma mensagem com conselhos).',
    diary: 'Diário: hábitos dos espanhóis que você observou vs. os do Brasil (soler, la mayoría de, casi nunca).',
    message: 'Reescreva uma das tarefas do simulado com as correções (≥ 100 palavras).',
    monologue: 'Simulado da prova oral: descreva uma foto por 2–3 min (T2) e depois converse sobre hábitos (T3).',
  },
  {
    id: 's8', n: 8, phase: 2, start: '2027-01-18', end: '2027-01-24',
    topic: 'Futuro simple y expresiones de hipótesis (quizá, a lo mejor, seguramente, puede que)',
    why: 'Fase 2 começa no dia da prova escrita. Futuro e hipótese servem para planos e para fazer suposições na descrição de fotos da prova oral.',
    writing: 'E-mail a um amigo: como será a sua vida daqui a cinco anos (trabalho, cidade, família) e duas coisas que talvez mudem (≈120 palavras).',
    diary: 'Diário: como foi a prova escrita (passados) e o que você vai fazer agora que ela passou (futuro, ir a).',
    message: 'Mensagem a uma colega que vai fazer a prova oral: o que provavelmente vão perguntar e como você acha que será (seguramente, a lo mejor).',
    monologue: "Monólogo: 'Mis planes para este año' + 4 suposições sobre uma foto (serán…, estarán…, a lo mejor…).",
  },
  {
    id: 's9', n: 9, phase: 2, start: '2027-01-25', end: '2027-01-31',
    topic: 'Pretérito pluscuamperfecto y el relato (los cuatro pasados)',
    why: 'Fecha os passados do B1 e prepara a conversa da prova oral sobre experiências.',
    writing: "Relato: 'Un viaje en el que todo salió mal' com os quatro passados e pelo menos dois pluscuamperfectos (≈120 palavras).",
    diary: 'Diário: algo que você fez pela primeira vez na Espanha (nunca antes había…).',
    message: 'Mensagem contando a um amigo um imprevisto num transporte (retraso, perder el tren, de repente…).',
    monologue: "Monólogo: 'Un día inolvidable' (cenário, ações, o que já tinha acontecido antes).",
  },
  {
    id: 's10', n: 10, phase: 2, start: '2027-02-01', end: '2027-02-07',
    topic: 'Prueba oral: describir fotos, comparar y opinar (acuerdo y desacuerdo)',
    why: 'Semana da prova oral (4, 5, 8, 9 e 10/02, por ordem alfabética). Frases-ferramenta para a descrição (T2) e a conversa (T3).',
    writing: "Fórum: '¿Es mejor vivir en una ciudad grande o en un pueblo?'. Opinião com comparações e conectores (≈120 palavras).",
    diary: 'Diário: descreva por escrito uma foto do seu celular (primer plano, al fondo, parece que…).',
    message: 'Responda a um amigo que acha que estudar fora não vale a pena: concorde em parte e discorde com educação.',
    monologue: 'Simulado da prova oral: 1 foto por dia (2–3 min de descrição + 2 min de opinião sobre o tema).',
  },
  {
    id: 's11', n: 11, phase: 2, start: '2027-02-08', end: '2027-02-14',
    topic: 'Ser / estar / hay y por / para',
    why: 'Os erros mais frequentes de brasileiros nas redações: revisão sistemática depois das provas.',
    writing: 'Descreva a sua melhor amiga ou amigo: como é (ser), como está agora (estar), o que fazem juntas e por que é importante para você (≈120 palavras).',
    diary: 'Diário: seu bairro em Sevilha (hay, está, es) e por onde você passeia.',
    message: 'Mensagem de agradecimento a alguém que te ajudou (gracias por…, para mí…).',
    monologue: "Monólogo: 'Mi carácter y el de mi familia' (adjetivos com ser e estar).",
  },
  {
    id: 's12', n: 12, phase: 2, start: '2027-02-15', end: '2027-02-21',
    topic: 'Pronombres de objeto directo e indirecto (se lo, posición)',
    why: 'Deixam os textos naturais e sem repetições; muito cobrados na compreensão escrita.',
    writing: 'E-mail formal a uma loja: você quer devolver um produto. Explique o que aconteceu e o que quer que façam (pronomes, usted) (≈120 palavras).',
    diary: 'Diário: o que você comprou e deu de presente recentemente, e para quem (se lo, le…).',
    message: 'Mensagem ao senhorio sobre o recibo da luz e a fianza (pronomes).',
    monologue: "Monólogo: 'Cómo hacer un trámite en España' (pedir cita, rellenarlo, entregarlo…).",
  },
  {
    id: 's13', n: 13, phase: 2, start: '2027-02-22', end: '2027-02-28',
    topic: 'Subjuntivo en oraciones temporales (cuando, en cuanto, hasta que) y finales (para que)',
    why: 'Fecha o "cuando + subjuntivo", o erro mais típico de brasileiros (cuando tendré).',
    writing: 'E-mail a um amigo doente: deseje melhoras e dê conselhos (cuando te sientas mejor…, para que te recuperes…) (≈120 palavras).',
    diary: 'Diário: o que você fará quando terminar o curso e quando voltar ao Brasil.',
    message: 'Mensagem para o colega de apartamento com instruções para quando você estiver viajando (en cuanto, hasta que, para que).',
    monologue: "Monólogo: 'Cuando sea mayor…' / 'Cuando vuelva a Brasil…'.",
  },
  {
    id: 's14', n: 14, phase: 2, start: '2027-03-01', end: '2027-03-07',
    topic: 'Subjuntivo con sentimientos y valoraciones (me alegra que, es normal que) y aunque',
    why: 'Reações e opiniões com subjuntivo: o que diferencia um texto A2 de um B1.',
    writing: "Fórum sobre meio ambiente: o que te preocupa, o que é uma pena e o que te parece bom que a cidade faça (≈120 palavras).",
    diary: 'Diário: coisas da Espanha que te encantam, te incomodam e te surpreendem (me encanta que, me molesta que…).',
    message: 'Responda a uma amiga com três notícias: uma boa, uma ruim e uma surpreendente (¡qué bien que…!, ¡qué pena que…!).',
    monologue: "Monólogo: 'Problemas de mi ciudad' (aunque, a pesar de, me preocupa que).",
  },
  {
    id: 's15', n: 15, phase: 2, start: '2027-03-08', end: '2027-03-14',
    topic: 'Oraciones de relativo (que, quien, donde, lo que) con indicativo y subjuntivo',
    why: 'Coesão nas redações e o contraste "tengo un piso que tiene / busco un piso que tenga".',
    writing: 'Anúncio + e-mail: você procura um apartamento. Descreva o que procura (subjuntivo) e onde mora agora (indicativo) (≈120 palavras).',
    diary: 'Diário: as tarefas de casa e como vocês as dividem; o que mais você gosta e menos gosta do apartamento (lo que…).',
    message: 'Mensagem pedindo ajuda para a mudança: o que precisa, quando e onde (relativos).',
    monologue: "Monólogo: 'La casa donde crecí' e 'La casa en la que me gustaría vivir'.",
  },
  {
    id: 's16', n: 16, phase: 2, start: '2027-03-15', end: '2027-03-21',
    topic: 'Estilo indirecto (decir, preguntar, pedir que)',
    why: 'Contar conversas e notícias: aparece em relatos e na compreensão auditiva.',
    writing: 'Conte a um amigo uma conversa importante que você teve (com um professor, o senhorio, uma amiga): o que disseram, perguntaram e pediram (≈120 palavras).',
    diary: 'Diário: uma notícia que você leu ou viu esta semana (según, al parecer, dijo que…).',
    message: 'Mensagem passando um recado: "Te ha llamado tu madre y me ha dicho que…".',
    monologue: "Monólogo: 'Una noticia que me ha llamado la atención' (estilo indireto + opinião).",
  },
  {
    id: 's17', n: 17, phase: 2, start: '2027-03-22', end: '2027-03-28',
    topic: 'Oraciones condicionales (si + presente / si + imperfecto de subjuntivo) y repaso final del B1',
    why: 'Último tema do B1 e revisão geral: depois desta semana o plano passa para revisão contínua.',
    writing: "Fórum: '¿Qué harías si pudieras cambiar una cosa de tu ciudad?' (si tuviera…, cambiaría…) (≈120 palavras).",
    diary: 'Diário: balanço do B1: o que você aprendeu, o que ainda é difícil e o que faria diferente.',
    message: 'Mensagem de conselhos a alguém que vai começar o B1 (yo que tú…, si fuera tú…).',
    monologue: "Monólogo: 'Si pudiera vivir en cualquier lugar del mundo…' + balanço do curso.",
  },
]

/** Tarefa de gramática do dia (4P: Teoria → Memorização → Produção → Revisão). */
const ROUTINE: Record<number, { p: string; t: string }> = {
  1: { p: 'Teoria', t: 'Ler a aula da semana com postura ativa. Depois fechar e fazer blurting: explicar a regra de memória no caderno e corrigir.' },
  2: { p: 'Teoria', t: 'Elaboração e autoquestionamento (perguntas da aula) + exercícios da aula.' },
  3: { p: 'Memorização', t: 'Importar os flashcards de gramática da semana no Anki e fazer a primeira revisão (efeito teste).' },
  4: { p: 'Produção', t: 'Tarefa escrita da semana no formato do exame.' },
  5: { p: 'Produção', t: 'Leitor: texto da semana, marcar os níveis das palavras e responder às perguntas tipo exame.' },
  6: { p: 'Produção', t: 'Produção oral da semana (seção 8 da aula). Anki.' },
  7: { p: 'Revisão', t: 'Revisão semanal: reteste das palavras da semana, refazer o blurting da aula sem olhar, Anki.' },
}

const OVERRIDES: Record<DateKey, { p: string; t: string }> = {
  '2026-12-02': { p: 'Teoria', t: 'Ler a aula (perfecto vs. indefinido) + blurting.' },
  '2026-12-03': { p: 'Teoria + Memorização', t: 'Elaboração + exercícios da aula. Importar os flashcards no Anki.' },
  '2026-12-04': { p: 'Produção', t: 'Leitor: texto da semana + perguntas.' },
  '2026-12-05': { p: 'Produção', t: "Produção oral: 'o que fiz este ano'. Anki." },
  '2026-12-06': { p: 'Revisão', t: 'Revisão da semana curta + blurting sem olhar.' },
  '2027-01-11': { p: 'Teoria', t: 'Aula curta: hábitos e normas (soler, cuantificadores, se puede / está prohibido) + blurting.' },
  '2027-01-12': { p: 'Memorização', t: 'Flashcards de hábitos no Anki + repasso das aulas 1 e 2 (passados).' },
  '2027-01-13': { p: 'Produção', t: 'Simulado de compreensão lectora (pasta EJEMPLOS EXAMEN do Drive) + Leitor.' },
  '2027-01-14': { p: 'Produção', t: 'Simulado de expressão escrita: 2 × 120 palavras em 50 min. Repasso das aulas 4 a 6 (conselhos).' },
  '2027-01-15': { p: 'Revisão', t: 'Compreensão auditiva com os áudios do Drive (EJEMPLOS EXAMEN). Revisar os erros do simulado.' },
  '2027-01-16': { p: 'Revisão', t: 'Revisão leve: palavras de nível 1–2 no Vocabulário + Anki. Nada novo.' },
  '2027-01-19': { p: 'Teoria', t: 'Ler a aula (futuro e hipótese) com postura ativa + blurting.' },
  '2027-01-20': { p: 'Teoria + Memorização', t: 'Elaboração + exercícios da aula. Flashcards da semana no Anki.' },
  '2027-02-04': { p: 'Produção', t: 'Prova oral: revise as frases-ferramenta da aula e grave uma descrição de foto completa.' },
  '2027-03-27': { p: 'Revisão', t: 'Revisão final do B1: refaça o checklist da aula 17 e marque na Gramática as aulas que ainda estão difíceis.' },
}

export const B1_PODCASTS: Podcast[] = [
  {
    name: 'Unlimited Spanish (Òscar Pellus)',
    level: 'A2–B1',
    accent: 'Espanha (Barcelona)',
    format: 'Histórias com perguntas e respostas (TPRS), fala lenta e clara, transcrições no site',
    why: 'O mais indicado para começar: pronúncia peninsular muito clara e episódios que repetem as estruturas.',
    url: 'https://unlimitedspanish.com',
  },
  {
    name: 'Notes in Spanish (Ben e Marina): Intermediate',
    level: 'B1',
    accent: 'Espanha (Madri)',
    format: 'Conversas naturais sobre a vida na Espanha, separadas por nível',
    why: 'Conversa real entre duas pessoas: treina o ouvido para o ritmo do diálogo da prova auditiva.',
    url: 'https://www.notesinspanish.com',
  },
  {
    name: 'Español con Juan',
    level: 'B1+–B2',
    accent: 'Espanha',
    format: 'Monólogos 100% em espanhol sobre temas do dia a dia e anedotas',
    why: 'Para quando o Unlimited Spanish ficar fácil: vocabulário em contexto e humor.',
    url: 'https://podcasts.apple.com/us/podcast/id976549237',
  },
  {
    name: 'Hoy Hablamos',
    level: 'B1–B2',
    accent: 'Espanha',
    format: 'Episódios curtos e frequentes sobre cultura, atualidade e expressões',
    why: 'Muito recomendado em fóruns de estudantes; bom para a escuta diária de 15 min.',
    url: 'https://www.hoyhablamos.com',
    unverified: true,
  },
  {
    name: 'Easy Spanish (episódios de Madri)',
    level: 'B1',
    accent: 'Espanha (entrevistas na rua)',
    format: 'Vídeos/podcast com legendas em espanhol e inglês',
    why: 'Pessoas reais falando em velocidade normal: perto da parte de diálogos da prova.',
    url: 'https://www.youtube.com/@EasySpanish',
  },
  {
    name: 'Dreaming Spanish (filtrar guias da Espanha)',
    level: 'A2–B2 (filtro por nível)',
    accent: 'Vários; dá para filtrar por guias espanhóis',
    format: 'Input compreensível em vídeo/áudio, com filtro de nível',
    why: 'Bom para somar minutos de escuta sem cansar; use o filtro Intermediate.',
    url: 'https://www.dreamingspanish.com',
  },
]

// ---------------------------------------------------------------------------

export function weekOf(date: DateKey): PlanWeek | undefined {
  return B1_WEEKS.find((w) => date >= w.start && date <= w.end)
}

export function wordsOn(date: DateKey): PlanWord[] {
  return B1_WORDS.filter((w) => w.d === date)
}

export function wordsOfWeek(week: PlanWeek): PlanWord[] {
  return B1_WORDS.filter((w) => w.d >= week.start && w.d <= week.end)
}

export function wordsUntil(date: DateKey): PlanWord[] {
  return B1_WORDS.filter((w) => w.d <= date)
}

/** 1 = segunda … 7 = domingo */
export function isoWeekday(date: DateKey): number {
  const d = fromDateKey(date).getDay()
  return d === 0 ? 7 : d
}

export function daysToExam(today: DateKey): number {
  return diffDays(today, B1_PLAN.exam.date)
}

export function grammarTask(date: DateKey) {
  return OVERRIDES[date] ?? ROUTINE[isoWeekday(date)]
}

/**
 * Blocos do dia. Cada bloco com `goal` alimenta uma meta semanal quando é registrado.
 * Semana 1 começa numa quarta, então quinta/sábado/domingo concentram speaking e writing.
 */
export function blocksFor(date: DateKey): PlanBlock[] {
  const week = weekOf(date)
  if (!week) return date > B1_WEEKS[B1_WEEKS.length - 1].end ? maintenanceBlocks(date) : []
  if (date === B1_PLAN.exam.date)
    return [{ key: 'rest', kind: 'rest', title: 'Prova escrita', task: 'Hoje é a prova escrita. Nada de estudo novo: confie no que você treinou. A fase 2 começa amanhã.', minutes: 0 }]
  if (B1_PLAN.restDays.includes(date))
    return [{ key: 'rest', kind: 'rest', title: 'Descanso', task: date === '2027-01-17' ? 'Véspera da prova: revisão muito leve e dormir cedo.' : 'Feriado: sem conteúdo novo. Se quiser, só o Anki.', minutes: 0 }]

  const wd = isoWeekday(date)
  const g = grammarTask(date)
  const blocks: PlanBlock[] = []
  const hasWords = wordsOn(date).length > 0

  if (wd !== 7 || date === '2026-12-06') blocks.push({ key: 'grammar', kind: g.t.includes('Leitor') ? 'reading' : 'grammar', title: g.p, task: g.t, minutes: 30 })
  else blocks.push({ key: 'review', kind: 'review', title: 'Revisão', task: g.t, minutes: 30 })

  if (hasWords) blocks.push({ key: 'words', kind: 'words', title: 'Palavras do dia', task: 'Leia uso e frases em voz alta, faça a recuperação ativa e crie você mesma os cartões (CAIZ).', minutes: 20, goal: 'vocabulary' })

  blocks.push({ key: 'listening', kind: 'listening', title: 'Escuta', task: wd === 7 ? 'Um episódio mais longo de um dos podcasts recomendados (30 min). Anote 3 expressões novas.' : wd === 6 ? '25 min: um episódio inteiro da lista (aba Escuta), primeiro sem pausa e depois com a transcrição.' : '15 min de podcast da lista (aba Escuta). Ouça uma vez sem pausa e outra com a transcrição.', minutes: wd === 7 ? 30 : wd === 6 ? 25 : 15, goal: 'listening' })

  const firstWeek = week.id === 's1'
  const speakingPlan: Record<number, 'shadowing' | 'monologue' | 'oral'> = firstWeek ? { 4: 'monologue', 6: 'oral', 7: 'shadowing' } : { 2: 'shadowing', 4: 'monologue', 6: 'oral' }
  const writingPlan: Record<number, 'diary' | 'exam' | 'message'> = firstWeek ? { 4: 'diary', 5: 'exam', 6: 'message' } : { 2: 'diary', 4: 'exam', 6: 'message' }

  const sp = speakingPlan[wd]
  if (sp) {
    const task =
      sp === 'shadowing'
        ? 'Shadowing (≥ 10 min): ouça o modelo das frases da semana, grave a sua versão e compare os áudios (Speaking Studio → Shadowing).'
        : sp === 'monologue'
          ? week.monologue
          : 'Produção oral da semana (última seção da aula de gramática). Grave no Speaking Studio.'
    blocks.push({ key: 'speaking', kind: 'speaking', title: sp === 'shadowing' ? 'Speaking: shadowing' : 'Speaking', task, minutes: 10, min: 10, goal: 'speaking' })
  }
  const wr = writingPlan[wd]
  if (wr) {
    const task = wr === 'exam' ? week.writing : wr === 'diary' ? week.diary : week.message
    blocks.push({ key: 'writing', kind: 'writing', title: wr === 'exam' ? 'Writing: formato do exame' : 'Writing', task, minutes: 25, min: 100, goal: 'writing' })
  }

  // Fase 1: treino de prova diário (maximiza a preparação até 18/01)
  const drill = date >= B1_PLAN.drillsFrom && date <= B1_PLAN.drillsUntil ? EXAM_DRILLS[wd] : undefined
  if (drill)
    blocks.push({
      key: 'exam',
      kind: drill.kind,
      title: drill.title,
      task: drill.task,
      minutes: drill.minutes,
      ...(drill.kind === 'writing' ? { min: 100, goal: 'writing' as const } : drill.kind === 'listening' ? { goal: 'listening' as const } : {}),
    })
  // Fase 2: sábado de revisão dos erros de escrita arquivados
  if (week.phase === 2 && wd === 6) blocks.push(ERRORS_BLOCK)
  return blocks
}

const ERRORS_BLOCK: PlanBlock = {
  key: 'errors',
  kind: 'review',
  title: 'Revisar meus erros',
  task: 'Escrita → Meus erros → Treinar: reescreva os trechos com erro até acertar. Depois veja em Evolução quais categorias ainda são persistentes.',
  minutes: 15,
}

/** Tarefa extra de prova para um dia (rotação pela lista de tarefas). */
export function examTaskFor(date: DateKey) {
  return EXAM_WRITING_TASKS[Math.abs(diffDays(B1_PLAN.start, date)) % EXAM_WRITING_TASKS.length]
}

/** Depois da semana 17: revisão contínua, para manter e consolidar o B1. */
export function maintenanceBlocks(date: DateKey): PlanBlock[] {
  const wd = isoWeekday(date)
  const blocks: PlanBlock[] = [
    { key: 'review', kind: 'review', title: 'Revisão do vocabulário', task: 'Revise os seus flashcards (Vocabulário) e as palavras guiadas que ainda não estão no nível ✓ (Plano B1 → Vocabulário).', minutes: 20 },
    { key: 'listening', kind: 'listening', title: 'Escuta', task: wd === 7 ? 'Um episódio longo de podcast (30 min). Anote 3 expressões novas.' : '15 min de podcast da lista. Uma vez sem pausa e outra com a transcrição.', minutes: wd === 7 ? 30 : 15, goal: 'listening' },
  ]
  if (wd === 2 || wd === 4 || wd === 6) {
    const t = examTaskFor(date)
    blocks.push({ key: 'writing', kind: 'writing', title: `Writing: ${t.title}`, task: t.prompt, minutes: 25, min: 100, goal: 'writing' })
    blocks.push({ key: 'speaking', kind: 'speaking', title: 'Speaking', task: 'Fale 10 minutos sobre o tema do texto de hoje ou descreva uma foto (Speaking Studio).', minutes: 10, min: 10, goal: 'speaking' })
  }
  if (wd === 6) blocks.push(ERRORS_BLOCK)
  if (wd === 1 || wd === 3 || wd === 5) blocks.push({ key: 'reading', kind: 'reading', title: 'Leitura', task: 'Releia um texto do Leitor ou um artigo curto em espanhol e marque as palavras novas.', minutes: 20 })
  return blocks
}

export function weekDates(week: PlanWeek): DateKey[] {
  const out: DateKey[] = []
  for (let d = week.start; d <= week.end; d = addDays(d, 1)) out.push(d)
  return out
}

export function weekById(id: string): PlanWeek | undefined {
  return B1_WEEKS.find((w) => w.id === (id as WeekId))
}

/** "{alvo}" → partes para destacar a palavra-alvo. */
export function splitTargets(text: string): { text: string; target: boolean }[] {
  return text.split(/(\{[^}]+\})/).filter(Boolean).map((p) => (p.startsWith('{') ? { text: p.slice(1, -1), target: true } : { text: p, target: false }))
}

export const stripAccents = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
