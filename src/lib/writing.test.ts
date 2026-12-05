import { describe, expect, it } from 'vitest'
import type { WritingEntry, WritingError } from '@/types'
import { categoryProgress, highlightSegments, isCorrectAnswer, pickPracticeErrors, writingSeries } from './writing'

const w = (id: string, date: string, words = 100): WritingEntry => ({
  id, participantId: 'p', date, prompt: '', text: '', wordCount: words, source: 'free', correctedAt: `${date}T10:00:00Z`, createdAt: `${date}T09:00:00Z`, updatedAt: '',
})
const e = (id: string, writingId: string, category: WritingError['category'], extra: Partial<WritingError> = {}): WritingError => ({
  id, participantId: 'p', writingId, date: '', original: 'x', correction: 'y', explanation: '', category, severity: 'grave', repeated: false, status: 'open', correctStreak: 0, attempts: 0, createdAt: id, ...extra,
})

describe('evolução dos erros de escrita', () => {
  it('categoria some por 3 textos seguidos → superada', () => {
    const texts = [w('a', '2026-12-01'), w('b', '2026-12-02'), w('c', '2026-12-03'), w('d', '2026-12-04')]
    const [p] = categoryProgress(texts, [e('1', 'a', 'ser_estar')])
    expect(p.status).toBe('superado')
    expect(p.textsSinceLast).toBe(3)
  })

  it('aparece em 2 dos 3 últimos textos sem melhora → persistente', () => {
    const texts = [w('a', '2026-12-01'), w('b', '2026-12-02'), w('c', '2026-12-03')]
    const [p] = categoryProgress(texts, [e('1', 'b', 'pasados'), e('2', 'c', 'pasados')])
    expect(p.status).toBe('persistente')
  })

  it('taxa por 100 palavras cai em relação aos 3 textos anteriores → melhorando', () => {
    const texts = ['01', '02', '03', '04', '05', '06'].map((d, i) => w(String(i), `2026-12-${d}`))
    const errs = [e('1', '0', 'pasados'), e('2', '1', 'pasados'), e('3', '2', 'pasados'), e('4', '5', 'pasados')]
    const [p] = categoryProgress(texts, errs)
    expect(p.previousRate).toBe(3 / 3)
    expect(p.recentRate).toBeCloseTo(1 / 3, 1)
    expect(p.status).toBe('melhorando')
  })

  it('série calcula erros por 100 palavras e ignora textos não corrigidos', () => {
    const texts = [w('a', '2026-12-01', 200), { ...w('b', '2026-12-02'), correctedAt: undefined }]
    expect(writingSeries(texts, [e('1', 'a', 'otros'), e('2', 'a', 'otros')])).toEqual([expect.objectContaining({ id: 'a', errors: 2, per100: 1 })])
  })

  it('treino prioriza a categoria mais frequente e ignora os já superados', () => {
    const errs = [e('1', 'a', 'otros'), e('2', 'a', 'pasados'), e('3', 'a', 'pasados'), e('4', 'a', 'pasados', { status: 'fixed' })]
    expect(pickPracticeErrors(errs).map((x) => x.id)).toEqual(['2', '3', '1'])
  })

  it('compara a resposta sem ligar para maiúsculas e ponto final, mas exige acentos', () => {
    expect(isCorrectAnswer('  Ayer  fui al cine. ', 'ayer fui al cine')).toBe(true)
    expect(isCorrectAnswer('Ayer fue', 'Ayer fué')).toBe(false)
  })

  it('destaca os trechos com erro sem sobrepor', () => {
    const segs = highlightSegments('Hoy fui y ayer he ido.', [e('1', 'a', 'pasados', { original: 'Hoy fui' }), e('2', 'a', 'pasados', { original: 'he ido' })])
    expect(segs.map((s) => [s.text, Boolean(s.error)])).toEqual([['Hoy fui', true], [' y ayer ', false], ['he ido', true], ['.', false]])
  })
})
