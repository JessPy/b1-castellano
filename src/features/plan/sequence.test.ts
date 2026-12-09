import { describe, expect, it } from 'vitest'
import { B1_PLAN, blocksFor } from '@/data/b1/plan'
import type { DateKey, StudyActivity } from '@/types'
import { LESSON_DAYS, currentLesson, paceOf } from './sequence'
import { blockSourceId } from './shared'

const P = 'p1'

/** Atividades que concluem todas as aulas da lista. */
function doneLessons(lessons: DateKey[], on?: DateKey): StudyActivity[] {
  return lessons.flatMap((d) =>
    blocksFor(d)
      .filter((b) => b.kind !== 'rest')
      .map(
        (b) =>
          ({
            id: `${d}:${b.key}`,
            participantId: P,
            category: 'grammar',
            date: on ?? d,
            durationMinutes: b.minutes,
            description: '',
            notes: '',
            source: 'plan',
            sourceId: blockSourceId(P, d, b.key),
            createdAt: '',
            updatedAt: '',
          }) as StudyActivity,
      ),
  )
}

describe('aulas sequenciais', () => {
  it('a lista de aulas não tem dias de descanso nem o dia da prova', () => {
    for (const d of B1_PLAN.restDays) expect(LESSON_DAYS).not.toContain(d)
    expect(LESSON_DAYS).not.toContain(B1_PLAN.exam.date)
    expect(LESSON_DAYS[0]).toBe(B1_PLAN.start)
  })

  it('aula perdida continua sendo a aula atual no dia seguinte', () => {
    const [d1, d2, d3] = LESSON_DAYS
    expect(currentLesson(doneLessons([d1]), P, d3)).toBe(d2)
    expect(paceOf(doneLessons([d1]), P, d3)?.behind).toBe(1)
  })

  it('sem atraso, a aula atual é a de hoje', () => {
    const [d1, d2, d3] = LESSON_DAYS
    expect(currentLesson(doneLessons([d1, d2]), P, d3)).toBe(d3)
    expect(currentLesson(doneLessons([d1, d2, d3]), P, d3)).toBe(d3)
    expect(paceOf(doneLessons([d1, d2]), P, d3)).toMatchObject({ behind: 0, status: 'ok' })
  })

  it('aula atrasada feita depois conta como concluída', () => {
    const [d1, d2, d3] = LESSON_DAYS
    expect(currentLesson(doneLessons([d1, d2], d3), P, d3)).toBe(d3)
  })

  it('atraso grande antes da prova deixa de dar tempo', () => {
    const lastBeforeExam = LESSON_DAYS.filter((d) => d < B1_PLAN.exam.date).at(-1)!
    expect(paceOf([], P, lastBeforeExam)?.status).toBe('late')
  })
})
