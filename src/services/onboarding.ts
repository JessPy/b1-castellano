import { db } from '@/db/database'
import { emitDataChange } from '@/db/events'
import { startOfWeek, todayKey } from '@/lib/dates'
import type { GoalTargets } from '@/lib/scoring'
import { nowIso, uid } from '@/lib/utils'
import type { Participant } from '@/types'
import { META_KEYS } from '@/repositories/meta'

export type ProfileDraft = Pick<Participant, 'name' | 'avatar' | 'currentLevel' | 'targetLevel' | 'dailyGoalMinutes' | 'weeklyGoalMinutes' | 'color'>

export interface OnboardingData {
  profile: ProfileDraft
  goals: GoalTargets
}

/** Cria o perfil de espanhol e as metas numa transação. */
export async function createProfile(data: OnboardingData): Promise<string> {
  const today = todayKey()
  const now = nowIso()
  const id = uid()
  await db.transaction('rw', [db.participants, db.goals, db.meta], async () => {
    await db.participants.add({
      ...data.profile,
      name: data.profile.name.trim(),
      language: 'es',
      id,
      slot: 1,
      startDate: today,
      createdAt: now,
      updatedAt: now,
    })
    await db.goals.add({ id: uid(), participantId: id, effectiveFrom: startOfWeek(today), ...data.goals, createdAt: now })
    await db.meta.put({ key: META_KEYS.onboarded, value: now })
  })
  emitDataChange()
  return id
}
