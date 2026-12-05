import { addDays } from '@/lib/dates'
import type { DataBundle } from '@/lib/stats'
import { categoryProgress, correctedWritings } from '@/lib/writing'
import { B1_GRAMMAR } from '@/data/b1/grammar'
import { B1_PLAN, B1_WEEKS, blocksFor } from '@/data/b1/plan'
import { B1_TEXTS } from '@/data/b1/texts'
import { B1_WORDS } from '@/data/b1/words'
import type { DateKey } from '@/types'
import { blockActivity, speakingDoneElsewhere } from './shared'
import { levelOf, type PlanState } from './usePlanState'

export interface B1Progress {
  phase: 1 | 2 | 'revisao' | 'antes'
  grammar: { done: number; hard: number; total: number }
  words: { known: number; learning: number; introduced: number; total: number }
  ownCardsLearned: number
  texts: { answered: number; total: number }
  blocks: { done: number; due: number }
  writing: { corrected: number; overcome: number; categories: number; openErrors: number }
  /** Fração do conteúdo do B1 concluída (gramática + vocabulário + textos) */
  content: number
}

/**
 * Progresso no conteúdo do B1 até fechar o nível:
 * - gramática: aulas marcadas como "Estudei e domino" (17 temas);
 * - vocabulário: palavras guiadas no nível ✓ (ou "ignorar", quando você já sabia);
 * - textos: textos do Leitor com todas as perguntas respondidas.
 * O conteúdo total pesa 40% gramática, 45% vocabulário e 15% textos.
 */
export function b1Progress(bundle: DataBundle, state: PlanState, today: DateKey): B1Progress {
  const me = bundle.participants[0]
  const last = B1_WEEKS[B1_WEEKS.length - 1]
  const lessons = Object.keys(B1_GRAMMAR)
  const grammar = {
    done: lessons.filter((id) => state.lessons[id]?.status === 'done').length,
    hard: lessons.filter((id) => state.lessons[id]?.status === 'hard').length,
    total: lessons.length,
  }
  const levels = B1_WORDS.map((w) => levelOf(state, `v:${w.id}`))
  const words = {
    known: levels.filter((l) => l >= 5).length,
    learning: levels.filter((l) => l >= 1 && l <= 4).length,
    introduced: B1_WORDS.filter((w) => w.d <= today).length,
    total: B1_WORDS.length,
  }
  const texts = {
    answered: B1_TEXTS.filter((t) => Object.keys(state.quiz[t.id] ?? {}).length >= t.questions.length).length,
    total: B1_TEXTS.length,
  }

  let done = 0
  let due = 0
  if (me) {
    const end = today < last.end ? today : last.end
    for (let d = B1_PLAN.start; d <= end; d = addDays(d, 1)) {
      for (const b of blocksFor(d)) {
        if (b.kind === 'rest') continue
        due++
        if (blockActivity(bundle.activities, me.id, d, b) || (b.kind === 'speaking' && speakingDoneElsewhere(bundle.activities, me.id, d, b.min ?? 10))) done++
      }
    }
  }

  const cats = categoryProgress(bundle.writings, bundle.writingErrors)
  const content = 0.4 * (grammar.done / grammar.total) + 0.45 * (words.known / words.total) + 0.15 * (texts.answered / Math.max(1, texts.total))
  const week = B1_WEEKS.find((w) => today >= w.start && today <= w.end)
  return {
    phase: today < B1_PLAN.start ? 'antes' : today > last.end ? 'revisao' : (week?.phase ?? 1),
    grammar,
    words,
    ownCardsLearned: bundle.vocabulary.filter((v) => v.firstLearnedAt).length,
    texts,
    blocks: { done, due },
    writing: {
      corrected: correctedWritings(bundle.writings).length,
      overcome: cats.filter((c) => c.status === 'superado').length,
      categories: cats.length,
      openErrors: bundle.writingErrors.filter((e) => e.status === 'open').length,
    },
    content,
  }
}
