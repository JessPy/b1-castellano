import type { Participant } from '@/types'

/**
 * O app acompanha uma única pessoa estudando espanhol.
 * Dados antigos do modo casal continuam no banco (e no backup), mas o app mostra só a aluna:
 * o primeiro perfil de espanhol, ou o primeiro perfil se nenhum estudar espanhol.
 */
export function pickLearner(participants: Participant[]): Participant | undefined {
  const sorted = [...participants].sort((a, b) => a.slot - b.slot)
  return sorted.find((p) => p.language === 'es') ?? sorted[0]
}
