import { addDays, diffDays, fromDateKey } from '@/lib/dates'
import type { DateKey } from '@/types'
import { B1_WORDS } from './words'
import type { PlanBlock, PlanWeek, PlanWord, Podcast, WeekId } from './types'

/**
 * Plano Español B1 (Método CAIZ) para a prova escrita do Instituto de Idiomas da US (18/01/2027, manhã).
 * Fonte das datas: "B1-Presentación 2026-27".
 *
 * A semana foi desenhada para cumprir as metas padrão do casal:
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
  after: {
    title: 'Depois da prova escrita (prova oral de 4–10/02 e 2º quadrimestre)',
    items: [
      'Futuro simple e expressões de hipótese (quizá, a lo mejor, seguramente)',
      'Pretérito pluscuamperfecto (había hecho) para narrar',
      'Subjuntivo em orações temporais (cuando + subjuntivo) e finais (para que)',
      'Orações de relativo (que, donde, lo que)',
      'Estilo indireto (dice que…, me dijo que…)',
      'Prova oral: descrever fotos (T2) e conversar sobre o tema (T3): 1 foto por dia no Speaking Studio',
    ],
  },
}

export const B1_WEEKS: PlanWeek[] = [
  {
    id: 's1', n: 1, start: '2026-12-02', end: '2026-12-06',
    topic: 'Pretérito perfecto vs. pretérito indefinido',
    why: 'Base de toda narração no passado; aparece na compreensão e nas duas redações.',
    writing: 'E-mail a um amigo contando o que você fez este mês em Sevilha e o que fez nas últimas férias (≈120 palavras). Use pelo menos 3 marcadores de cada tempo.',
    diary: 'Diário: o que você fez hoje e esta semana (perfecto) e o que fez no último fim de semana (indefinido).',
    message: 'Mensagem a uma amiga no Brasil: o que você já fez e o que ainda não fez em Sevilha (ya, todavía no, alguna vez).',
    monologue: "Monólogo: 'Una experiencia que ha merecido la pena': onde, quando, o que aconteceu e o que você aprendeu.",
  },
  {
    id: 's2', n: 2, start: '2026-12-07', end: '2026-12-13',
    topic: 'Pretérito imperfecto y contraste de pasados (+ estaba + gerundio)',
    why: 'Descrever cenário, idade, clima e sentimentos vs. ações concluídas: o ponto mais cobrado no B1.',
    writing: 'Conte uma anedota: algo inesperado que aconteceu com você numa viagem. Cenário no imperfecto, ações no indefinido (≈120 palavras).',
    diary: 'Diário: descreva sua casa e seu bairro de infância (imperfecto) e um dia concreto em que aconteceu algo (indefinido).',
    message: 'Mensagem a um amigo: conte uma anedota divertida da sua infância.',
    monologue: "Monólogo: 'Cómo era mi vida a los diez años': casa, escola, amigos, hábitos + um acontecimento marcante.",
  },
  {
    id: 's3', n: 3, start: '2026-12-14', end: '2026-12-20',
    topic: 'Perífrasis y verbos de cambio (dejar de, volver a, seguir + gerundio, llevar + gerundio; hacerse, ponerse, volverse, quedarse)',
    why: "Tema 'cambios en la vida' do livro; muito comum em textos de compreensão e na prova oral.",
    writing: 'Escreva sobre a mudança mais importante da sua vida: o que deixou de fazer, o que continua fazendo e como você mudou (≈120 palavras).',
    diary: 'Diário: o que você deixou de fazer, voltou a fazer e continua fazendo desde que chegou à Espanha.',
    message: 'E-mail a um amigo que pensa em mudar de carreira: conte como você mudou e dê sua opinião.',
    monologue: "Monólogo: 'Un cambio importante en mi vida' com llevar + gerundio, desde hace e verbos de mudança.",
  },
  {
    id: 's4', n: 4, start: '2026-12-21', end: '2026-12-27',
    topic: 'Imperativo afirmativo y negativo con pronombres',
    why: 'Dar instruções e conselhos; é o tema atual da aula (Consejos 1).',
    writing: 'Um amigo vai passar o Natal em Sevilha pela primeira vez. Mensagem com conselhos: o que fazer e o que não fazer (≈120 palavras).',
    diary: 'Diário: a receita de um prato brasileiro para um colega de apartamento (imperativo de tú).',
    message: 'Bilhete para os colegas de apartamento com as normas da casa durante as festas (imperativo afirmativo e negativo com pronomes).',
    monologue: "Monólogo: 'Cómo llegar de mi casa al centro' (tú) + 'Consejos para un turista en Sevilla' (usted).",
  },
  {
    id: 's5', n: 5, start: '2026-12-28', end: '2027-01-03',
    topic: 'Condicional: consejos, deseos y cortesía',
    why: "Consejos 2 do curso: 'deberías', 'yo que tú', pedidos educados e desejos.",
    writing: 'Responda a um fórum: uma pessoa quer reduzir o consumo de plástico em casa. Dê conselhos com o condicional (≈120 palavras).',
    diary: 'Diário: seus propósitos para 2027 e o que você faria se tivesse mais tempo.',
    message: 'Mensagem educada ao senhorio: explique um problema no apartamento e faça dois pedidos (¿podría…?, ¿le importaría…?).',
    monologue: "Monólogo: 'Mi vida ideal dentro de diez años' (me gustaría, me encantaría, preferiría).",
  },
  {
    id: 's6', n: 6, start: '2027-01-04', end: '2027-01-10',
    topic: 'Presente de subjuntivo: formas y usos para recomendar, desear y opinar',
    why: 'Consejos 3 do curso; é o tema que marca o salto de A2 para B1.',
    writing: 'Escreva a um amigo que vai estudar na Universidade de Sevilha: recomende (te recomiendo que…, es importante que…) e deseje sorte (ojalá…) (≈120 palavras).',
    diary: 'Diário: seus desejos para o semestre (espero que, ojalá) e sua opinião sobre a vida universitária (creo que / no creo que).',
    message: 'Mensagem de boa sorte para uma amiga que começa um trabalho novo (ojalá, espero que, te recomiendo que).',
    monologue: "Monólogo: 'Consejos para un estudiante extranjero en Sevilla' (te recomiendo que, es importante que, no creo que).",
  },
  {
    id: 's7', n: 7, start: '2027-01-11', end: '2027-01-17',
    topic: 'Repaso final + hábitos y normas (soler, cuantificadores, se puede / está prohibido)',
    why: 'Fechar lacunas e simular a prova escrita de 18/01.',
    writing: 'Simulado: duas tarefas de 120 palavras em 50 minutos (uma narração no passado + uma mensagem com conselhos).',
    diary: 'Diário: hábitos dos espanhóis que você observou vs. os do Brasil (soler, la mayoría de, casi nunca).',
    message: 'Reescreva uma das tarefas do simulado com as correções (≥ 100 palavras).',
    monologue: 'Simulado da prova oral: descreva uma foto por 2–3 min (T2) e depois converse sobre hábitos (T3).',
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
 * Blocos do dia. Cada bloco com `goal` alimenta uma meta semanal do casal quando é registrado.
 * Semana 1 começa numa quarta, então quinta/sábado/domingo concentram speaking e writing.
 */
export function blocksFor(date: DateKey): PlanBlock[] {
  const week = weekOf(date)
  if (!week) return []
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
          : 'Produção oral da semana (seção 8 da aula de gramática). Grave no Speaking Studio.'
    blocks.push({ key: 'speaking', kind: 'speaking', title: sp === 'shadowing' ? 'Speaking: shadowing' : 'Speaking', task, minutes: 10, min: 10, goal: 'speaking' })
  }
  const wr = writingPlan[wd]
  if (wr) {
    const task = wr === 'exam' ? week.writing : wr === 'diary' ? week.diary : week.message
    blocks.push({ key: 'writing', kind: 'writing', title: wr === 'exam' ? 'Writing: formato do exame' : 'Writing', task, minutes: 25, min: 100, goal: 'writing' })
  }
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
