import { B1_PLAN, B1_WEEKS, blocksFor } from '@/data/b1/plan'
import type { PlanBlock } from '@/data/b1/types'
import { addDays } from '@/lib/dates'
import type { DateKey, StudyActivity } from '@/types'
import { blockActivity, speakingDoneElsewhere } from './shared'

/**
 * Aulas sequenciais: cada dia do cronograma vira uma "aula" (identificada pela data original do plano).
 * Se um dia for perdido, a aula não fica para trás: ela continua sendo a aula atual até ser concluída,
 * e as seguintes andam junto. O que muda é só a previsão de dar tempo até a prova / fim do plano.
 */

const LAST_END = B1_WEEKS[B1_WEEKS.length - 1].end

/** Datas do plano que têm tarefas (sem dias de descanso nem o dia da prova), em ordem. */
export const LESSON_DAYS: DateKey[] = (() => {
  const out: DateKey[] = []
  for (let d = B1_PLAN.start; d <= LAST_END; d = addDays(d, 1)) if (blocksFor(d).some((b) => b.kind !== 'rest')) out.push(d)
  return out
})()

export const lessonIndex = (lesson: DateKey) => LESSON_DAYS.indexOf(lesson)
export const isLessonDay = (d: DateKey) => lessonIndex(d) >= 0

export function isBlockDone(activities: StudyActivity[], participantId: string, lesson: DateKey, b: PlanBlock) {
  return Boolean(blockActivity(activities, participantId, lesson, b)) || (b.kind === 'speaking' && speakingDoneElsewhere(activities, participantId, lesson, b.min ?? 10))
}

export function isLessonDone(activities: StudyActivity[], participantId: string, lesson: DateKey) {
  return blocksFor(lesson)
    .filter((b) => b.kind !== 'rest')
    .every((b) => isBlockDone(activities, participantId, lesson, b))
}

/**
 * Aula atual: a primeira aula ainda não concluída cuja data original já chegou.
 * Sem pendências, é a aula de hoje (se hoje tiver aula). `undefined` quando hoje é descanso/prova
 * sem nada pendente, ou fora do plano.
 */
export function currentLesson(activities: StudyActivity[], participantId: string, today: DateKey): DateKey | undefined {
  for (const d of LESSON_DAYS) {
    if (d > today) break
    if (!isLessonDone(activities, participantId, d)) return d
  }
  return isLessonDay(today) ? today : undefined
}

export interface Pace {
  /** Aulas de dias que já passaram e ainda não foram concluídas */
  behind: number
  /** Prazo considerado: a prova escrita (fase 1) ou o fim do plano (fase 2) */
  deadline: DateKey
  deadlineLabel: string
  /** Aulas pendentes até o prazo (incluindo a de hoje e as atrasadas) */
  lessonsLeft: number
  /** Dias de estudo disponíveis de hoje até a véspera do prazo (sem os dias de descanso) */
  daysLeft: number
  /** 'ok' = dá tempo no ritmo normal; 'tight' = dá tempo fazendo 2 aulas em alguns dias; 'late' = não dá tempo de fazer tudo */
  status: 'ok' | 'tight' | 'late'
  /** Quantos dias precisam ter 2 aulas para recuperar */
  doubleDays: number
}

export function paceOf(activities: StudyActivity[], participantId: string, today: DateKey): Pace | undefined {
  if (today > LAST_END && LESSON_DAYS.every((d) => isLessonDone(activities, participantId, d))) return undefined
  const beforeExam = today < B1_PLAN.exam.date
  const deadline = beforeExam ? B1_PLAN.exam.date : addDays(LAST_END, 1)
  const deadlineLabel = beforeExam ? 'a prova escrita' : 'o fim do plano'

  const pending = LESSON_DAYS.filter((d) => d < deadline && !isLessonDone(activities, participantId, d))
  const behind = pending.filter((d) => d < today).length
  const lessonsLeft = pending.length

  let daysLeft = 0
  // Hoje conta como dia de estudo (mesmo que já tenha estudado: a conta é de capacidade).
  for (let d = today; d < deadline; d = addDays(d, 1)) if (!B1_PLAN.restDays.includes(d) && d !== B1_PLAN.exam.date) daysLeft++

  const doubleDays = Math.max(0, lessonsLeft - daysLeft)
  const status: Pace['status'] = doubleDays === 0 ? 'ok' : lessonsLeft <= daysLeft * 2 ? 'tight' : 'late'
  return { behind, deadline, deadlineLabel, lessonsLeft, daysLeft, status, doubleDays }
}
