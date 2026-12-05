import { db } from '@/db/database'

export const scoresRepo = {
  list(participantId?: string) {
    return participantId
      ? db.weeklyScores.where('participantId').equals(participantId).sortBy('weekStart')
      : db.weeklyScores.orderBy('weekStart').toArray()
  },
}

export const achievementsRepo = {
  list() {
    return db.achievements.toArray()
  },
}
