import { useLiveQuery } from 'dexie-react-hooks'
import { useMemo } from 'react'
import { pickLearner } from '@/lib/solo'
import { buildParticipantStats, type DataBundle, type ParticipantStats } from '@/lib/stats'
import { participantsRepo } from '@/repositories'
import { loadDataBundle } from '@/services/dataBundle'
import type { Participant } from '@/types'
import { useToday } from './useToday'

/** Hooks de leitura reativa: re-renderizam quando o IndexedDB muda. */

/** Perfis visíveis no app: só a aluna (veja `pickLearner`). */
export function useParticipants(): Participant[] | undefined {
  return useLiveQuery(async () => {
    const me = pickLearner(await participantsRepo.list())
    return me ? [me] : []
  }, [])
}

export function useDataBundle(): DataBundle | undefined {
  return useLiveQuery(() => loadDataBundle(), [])
}

export function useActiveParticipant(participants: Participant[] | undefined): Participant | undefined {
  return participants?.[0]
}

export function useAllStats(bundle: DataBundle | undefined): Record<string, ParticipantStats> | undefined {
  const today = useToday()
  return useMemo(() => {
    if (!bundle) return undefined
    return Object.fromEntries(bundle.participants.map((p) => [p.id, buildParticipantStats(bundle, p.id, today)]))
  }, [bundle, today])
}

