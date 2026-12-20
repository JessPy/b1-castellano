import type { Participant } from '@/types'

/**
 * O app acompanha uma única pessoa estudando espanhol.
 * Se o banco tiver mais de um perfil, o app mostra só o principal:
 * o primeiro perfil de espanhol, ou o primeiro perfil se nenhum estudar espanhol.
 */
export function pickLearner(participants: Participant[]): Participant | undefined {
  const sorted = [...participants].sort((a, b) => a.slot - b.slot)
  return sorted.find((p) => p.language === 'es') ?? sorted[0]
}
