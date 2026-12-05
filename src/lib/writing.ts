import type { DateKey, ErrorCategory, WritingEntry, WritingError } from '@/types'

/**
 * Regras puras da escrita corrigida: categorias de erro, evolução por categoria e treino de erros.
 */

export const ERROR_CATEGORIES: Record<ErrorCategory, { label: string; hint: string }> = {
  pasados: { label: 'Tempos do passado', hint: 'perfecto × indefinido × imperfecto' },
  subjuntivo: { label: 'Subjuntivo', hint: 'quando usar e formas' },
  conjugacion: { label: 'Conjugação verbal', hint: 'irregulares, futuro, condicional, imperativo' },
  ser_estar: { label: 'Ser / estar / haber', hint: 'inclui hay × está' },
  por_para: { label: 'Por / para', hint: '' },
  preposiciones: { label: 'Preposições', hint: 'a + pessoa, en × a, de…' },
  pronombres: { label: 'Pronomes', hint: 'lo/le/se lo, posição, reflexivos' },
  gustar: { label: 'Verbos tipo gustar', hint: 'me gusta(n), me encanta(n)…' },
  concordancia: { label: 'Concordância', hint: 'gênero e número' },
  articulos: { label: 'Artigos', hint: 'el/lo, uso e omissão' },
  vocabulario: { label: 'Vocabulário e portunhol', hint: 'falsos amigos, palavras inventadas' },
  ortografia: { label: 'Ortografia e acentos', hint: '' },
  puntuacion: { label: 'Pontuação', hint: '¿ ¡, vírgulas' },
  conectores: { label: 'Conectores e coesão', hint: 'sin embargo, además, por eso…' },
  estructura: { label: 'Estrutura da frase', hint: 'ordem, frases incompletas' },
  otros: { label: 'Outros', hint: '' },
}

export const ERROR_CATEGORY_KEYS = Object.keys(ERROR_CATEGORIES) as ErrorCategory[]

/** Quantos textos seguidos sem a categoria para considerá-la superada. */
export const CLEAN_TEXTS_TO_OVERCOME = 3
/** Acertos seguidos no treino para um erro sair da lista de pendentes. */
export const PRACTICE_STREAK_TO_FIX = 2

export function correctedWritings(writings: WritingEntry[]): WritingEntry[] {
  return writings.filter((w) => w.correctedAt).sort((a, b) => (a.date === b.date ? a.createdAt.localeCompare(b.createdAt) : a.date.localeCompare(b.date)))
}

export function per100(errors: number, words: number): number {
  return words > 0 ? Math.round((errors / words) * 1000) / 10 : 0
}

export interface WritingPoint {
  id: string
  date: DateKey
  words: number
  errors: number
  grave: number
  per100: number
  score?: number
}

/** Série por texto corrigido, do mais antigo para o mais recente. */
export function writingSeries(writings: WritingEntry[], errors: WritingError[]): WritingPoint[] {
  return correctedWritings(writings).map((w) => {
    const errs = errors.filter((e) => e.writingId === w.id)
    return { id: w.id, date: w.date, words: w.wordCount, errors: errs.length, grave: errs.filter((e) => e.severity === 'grave').length, per100: per100(errs.length, w.wordCount), score: w.score }
  })
}

export type CategoryStatus = 'persistente' | 'atencao' | 'melhorando' | 'superado'

export const CATEGORY_STATUS: Record<CategoryStatus, { label: string; variant: 'destructive' | 'warning' | 'brand' | 'success' }> = {
  persistente: { label: 'Persistente', variant: 'destructive' },
  atencao: { label: 'Atenção', variant: 'warning' },
  melhorando: { label: 'Melhorando', variant: 'brand' },
  superado: { label: 'Superado', variant: 'success' },
}

export interface CategoryProgress {
  category: ErrorCategory
  total: number
  open: number
  fixed: number
  /** Erros por 100 palavras nos últimos 3 textos */
  recentRate: number
  /** Erros por 100 palavras nos 3 textos anteriores a esses */
  previousRate: number
  /** Em quantos dos últimos 3 textos a categoria apareceu */
  recentTexts: number
  /** Textos corrigidos depois da última ocorrência */
  textsSinceLast: number
  lastSeen?: DateKey
  status: CategoryStatus
}

/**
 * Evolução por categoria. Uma categoria está:
 * - superada: sem erros nos últimos 3 textos corrigidos (depois de já ter aparecido);
 * - persistente: apareceu em 2 ou 3 dos últimos 3 textos e não caiu em relação aos 3 anteriores;
 * - melhorando: a taxa por 100 palavras caiu em relação aos 3 textos anteriores;
 * - atenção: apareceu recentemente, sem tendência clara ainda.
 */
export function categoryProgress(writings: WritingEntry[], errors: WritingError[]): CategoryProgress[] {
  const texts = correctedWritings(writings)
  const idx = new Map(texts.map((w, i) => [w.id, i]))
  const recent = texts.slice(-3)
  const previous = texts.slice(-6, -3)
  const words = (ws: WritingEntry[]) => ws.reduce((s, w) => s + w.wordCount, 0)
  const out: CategoryProgress[] = []
  for (const category of ERROR_CATEGORY_KEYS) {
    const errs = errors.filter((e) => e.category === category && idx.has(e.writingId))
    if (!errs.length) continue
    const inSet = (ws: WritingEntry[]) => errs.filter((e) => ws.some((w) => w.id === e.writingId))
    const recentRate = per100(inSet(recent).length, words(recent))
    const previousRate = per100(inSet(previous).length, words(previous))
    const recentTexts = recent.filter((w) => errs.some((e) => e.writingId === w.id)).length
    const lastIdx = Math.max(...errs.map((e) => idx.get(e.writingId)!))
    const textsSinceLast = texts.length - 1 - lastIdx
    let status: CategoryStatus
    if (textsSinceLast >= CLEAN_TEXTS_TO_OVERCOME) status = 'superado'
    else if (previous.length > 0 && recentRate < previousRate) status = 'melhorando'
    else if (recentTexts >= 2) status = 'persistente'
    else status = 'atencao'
    out.push({
      category,
      total: errs.length,
      open: errs.filter((e) => e.status === 'open').length,
      fixed: errs.filter((e) => e.status === 'fixed').length,
      recentRate,
      previousRate,
      recentTexts,
      textsSinceLast,
      lastSeen: texts[lastIdx]?.date,
      status,
    })
  }
  const order: CategoryStatus[] = ['persistente', 'atencao', 'melhorando', 'superado']
  return out.sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status) || b.total - a.total)
}

/** Erros pendentes para treinar: primeiro as categorias mais frequentes, depois os menos treinados. */
export function pickPracticeErrors(errors: WritingError[], n = 10): WritingError[] {
  const open = errors.filter((e) => e.status === 'open')
  const freq = new Map<ErrorCategory, number>()
  for (const e of open) freq.set(e.category, (freq.get(e.category) ?? 0) + 1)
  return [...open]
    .sort((a, b) => (freq.get(b.category)! - freq.get(a.category)!) || (a.lastPracticedAt ?? '').localeCompare(b.lastPracticedAt ?? '') || a.createdAt.localeCompare(b.createdAt))
    .slice(0, n)
}

/** Normaliza para comparar a resposta do treino: ignora maiúsculas, espaços extras e ponto final, mas não acentos. */
export function normalizeAnswer(s: string): string {
  return s
    .normalize('NFC')
    .toLowerCase()
    .replace(/[“”"«»]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.…!]+$/u, '')
    .trim()
}

export function isCorrectAnswer(answer: string, correction: string): boolean {
  return normalizeAnswer(answer) === normalizeAnswer(correction)
}

/** Novo estado de um erro depois de uma tentativa no treino. */
export function applyPractice(e: WritingError, ok: boolean, today: DateKey, now: string): Partial<WritingError> {
  const correctStreak = ok ? e.correctStreak + 1 : 0
  const fixed = correctStreak >= PRACTICE_STREAK_TO_FIX
  return {
    correctStreak,
    attempts: e.attempts + 1,
    lastPracticedAt: now,
    status: fixed ? 'fixed' : 'open',
    fixedAt: fixed ? (e.fixedAt ?? today) : undefined,
  }
}

export interface Segment {
  text: string
  error?: WritingError
}

/** Divide o texto original destacando os trechos com erro (primeira ocorrência de cada um, sem sobreposição). */
export function highlightSegments(text: string, errors: WritingError[]): Segment[] {
  const ranges: { start: number; end: number; error: WritingError }[] = []
  for (const e of errors) {
    if (!e.original.trim()) continue
    let from = 0
    while (from <= text.length) {
      const start = text.indexOf(e.original, from)
      if (start < 0) break
      const end = start + e.original.length
      if (!ranges.some((r) => start < r.end && end > r.start)) {
        ranges.push({ start, end, error: e })
        break
      }
      from = start + 1
    }
  }
  ranges.sort((a, b) => a.start - b.start)
  const out: Segment[] = []
  let pos = 0
  for (const r of ranges) {
    if (r.start > pos) out.push({ text: text.slice(pos, r.start) })
    out.push({ text: text.slice(r.start, r.end), error: r.error })
    pos = r.end
  }
  if (pos < text.length) out.push({ text: text.slice(pos) })
  return out
}
