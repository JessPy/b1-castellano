import { db } from '@/db/database'
import { todayKey, weekStartsBetween } from '@/lib/dates'
import { unlockedAchievements } from '@/lib/gamification'
import { computeWeeklyScore, dedupeActivities, goalForWeek } from '@/lib/scoring'
import { buildParticipantStats } from '@/lib/stats'
import { nowIso } from '@/lib/utils'
import type { Achievement, WeeklyScore } from '@/types'
import { loadDataBundle } from './dataBundle'

export interface SyncResult {
  newAchievements: Achievement[]
}

const sameScore = (a: WeeklyScore, b: WeeklyScore) =>
  a.total === b.total &&
  a.studyMinutes === b.studyMinutes &&
  a.studyDays === b.studyDays &&
  JSON.stringify(a.breakdown) === JSON.stringify(b.breakdown)

/**
 * Recalcula o que é derivado dos registros: pontuação semanal (histórico completo) e conquistas.
 * É idempotente: pode rodar quantas vezes for preciso sem duplicar nada.
 */
export async function syncGameState(today = todayKey()): Promise<SyncResult> {
  const bundle = await loadDataBundle()
  if (bundle.participants.length === 0) return { newAchievements: [] }
  const now = nowIso()

  // 1. Pontuação semanal de todas as semanas desde o início
  const scores: WeeklyScore[] = []
  for (const p of bundle.participants) {
    const acts = dedupeActivities(bundle.activities.filter((a) => a.participantId === p.id))
    const reviews = bundle.reviews.filter((r) => r.participantId === p.id)
    const learnedDates = bundle.vocabulary.filter((v) => v.participantId === p.id && v.firstLearnedAt).map((v) => v.firstLearnedAt!)
    const goals = bundle.goals.filter((g) => g.participantId === p.id)
    const firstDate = [p.startDate, ...acts.map((a) => a.date), ...reviews.map((r) => r.date)].sort()[0]
    for (const w of weekStartsBetween(firstDate, today)) {
      scores.push(computeWeeklyScore(p.id, w, { activities: acts, reviews, learnedDates, goal: goalForWeek(goals, w) }, now))
    }
  }
  const previous = new Map(bundle.weeklyScores.map((s) => [s.id, s]))
  const changed = scores.filter((s) => {
    const old = previous.get(s.id)
    return !old || !sameScore(old, s)
  })
  const validIds = new Set(scores.map((s) => s.id))
  const stale = bundle.weeklyScores.filter((s) => !validIds.has(s.id)).map((s) => s.id)
  if (changed.length || stale.length) {
    await db.transaction('rw', db.weeklyScores, async () => {
      if (stale.length) await db.weeklyScores.bulkDelete(stale)
      if (changed.length) await db.weeklyScores.bulkPut(changed)
    })
  }

  // 2. Conquistas (permanecem desbloqueadas mesmo se registros forem excluídos depois)
  const fullBundle = { ...bundle, weeklyScores: scores }
  const unlockedIds = new Set(await db.achievements.toCollection().primaryKeys())
  const newAchievements: Achievement[] = []
  for (const p of bundle.participants) {
    const stats = buildParticipantStats(fullBundle, p.id, today)
    for (const key of unlockedAchievements(stats.achievementStats)) {
      const id = `${p.id}_${key}`
      if (!unlockedIds.has(id)) newAchievements.push({ id, participantId: p.id, key, unlockedAt: now })
    }
  }
  if (newAchievements.length) await db.achievements.bulkAdd(newAchievements)

  return { newAchievements }
}

/** Quanto falta para a meia-noite local (para recalcular na virada do dia/semana). */
export function msUntilMidnight(now = new Date()): number {
  const next = new Date(now)
  next.setHours(24, 0, 5, 0)
  return next.getTime() - now.getTime()
}
