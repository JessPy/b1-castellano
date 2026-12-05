import { db } from '@/db/database'
import { pickLearner } from '@/lib/solo'
import type { DataBundle } from '@/lib/stats'

/** Carrega os dados estruturados da aluna (sem blobs de áudio). Perfis antigos do modo casal ficam de fora. */
export async function loadDataBundle(): Promise<DataBundle> {
  const [all, goals, activities, reviews, vocabulary, recordings, evaluations, attempts, weeklyScores, writings, writingErrors] = await Promise.all([
    db.participants.orderBy('slot').toArray(),
    db.goals.toArray(),
    db.activities.toArray(),
    db.reviews.toArray(),
    db.vocabulary.toArray(),
    db.recordings.toArray(),
    db.evaluations.toArray(),
    db.attempts.toArray(),
    db.weeklyScores.toArray(),
    db.writings.toArray(),
    db.writingErrors.toArray(),
  ])
  const me = pickLearner(all)
  const mine = <T extends { participantId: string }>(rows: T[]) => rows.filter((r) => r.participantId === me?.id)
  return {
    participants: me ? [me] : [],
    goals: mine(goals),
    activities: mine(activities),
    reviews: mine(reviews),
    vocabulary: mine(vocabulary),
    recordings: mine(recordings),
    evaluations: mine(evaluations),
    attempts: mine(attempts),
    weeklyScores: mine(weeklyScores),
    writings: mine(writings).sort((a, b) => a.createdAt.localeCompare(b.createdAt)),
    writingErrors: mine(writingErrors),
  }
}
