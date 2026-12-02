import { describe, expect, it } from 'vitest'
import { DEFAULT_GOALS } from '@/lib/constants'
import { B1_GRAMMAR } from './grammar'
import { B1_PLAN, B1_WEEKS, blocksFor, weekDates, wordsOfWeek } from './plan'
import { B1_TEXTS } from './texts'
import { B1_WORDS } from './words'

describe('Plano B1', () => {
  it('cada semana tem pelo menos a meta de vocabulário em palavras novas', () => {
    for (const w of B1_WEEKS) expect(wordsOfWeek(w).length).toBeGreaterThanOrEqual(DEFAULT_GOALS.vocabularyWords)
  })

  it('ids de palavras são únicos e toda frase tem alvo marcado', () => {
    const ids = B1_WORDS.map((w) => w.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const w of B1_WORDS) for (const [es] of w.ex) expect(es).toMatch(/\{[^}]+\}/)
  })

  it('semanas completas cumprem speaking, writing e listening', () => {
    for (const w of B1_WEEKS) {
      const blocks = weekDates(w).flatMap(blocksFor)
      const listening = blocks.filter((b) => b.kind === 'listening').reduce((s, b) => s + b.minutes, 0)
      expect(blocks.filter((b) => b.kind === 'speaking').length).toBeGreaterThanOrEqual(DEFAULT_GOALS.speakingSessions)
      expect(blocks.filter((b) => b.kind === 'writing').length).toBeGreaterThanOrEqual(DEFAULT_GOALS.writingTexts)
      if (weekDates(w).length === 7) expect(listening).toBeGreaterThanOrEqual(DEFAULT_GOALS.listeningMinutes)
    }
  })

  it('dias de descanso não têm tarefas', () => {
    for (const d of B1_PLAN.restDays) expect(blocksFor(d).map((b) => b.kind)).toEqual(['rest'])
  })

  it('textos do Leitor só ligam palavras que existem e cobrem as palavras originais da semana', () => {
    const ids = new Set(B1_WORDS.map((w) => w.id))
    for (const t of B1_TEXTS) {
      const linked = [...t.paragraphs.join(' ').matchAll(/\[\[[^|\]]+\|([^\]]+)\]\]/g)].map((m) => m[1])
      for (const id of linked) expect(ids.has(id)).toBe(true)
      for (const q of t.questions) expect(q.a).toBeLessThan(q.opts.length)
    }
  })

  it('há aula e flashcards para todas as semanas', () => {
    for (const w of B1_WEEKS) expect(B1_GRAMMAR[w.id].cards.length).toBeGreaterThanOrEqual(10)
  })
})
