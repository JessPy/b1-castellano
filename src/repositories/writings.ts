import { db } from '@/db/database'
import { emitDataChange } from '@/db/events'
import { todayKey } from '@/lib/dates'
import { nowIso, uid } from '@/lib/utils'
import { applyPractice } from '@/lib/writing'
import type { ErrorCategory, ErrorSeverity, WritingEntry, WritingError } from '@/types'
import { activitiesRepo } from './activities'

export interface WritingDraft {
  participantId: string
  date: string
  prompt: string
  text: string
  wordCount: number
  source: WritingEntry['source']
  sourceKey?: string
  /** Minutos gastos (para a atividade de writing de textos livres) */
  minutes?: number
}

export interface CorrectionResult {
  correctedText: string
  feedback: string
  strengths: string[]
  score: number
  estimatedLevel: string
  model: string
  errors: { original: string; correction: string; explanation: string; category: ErrorCategory; severity: ErrorSeverity; repeated: boolean }[]
}

export const writingsRepo = {
  list(participantId: string): Promise<WritingEntry[]> {
    return db.writings.where('participantId').equals(participantId).toArray()
  },
  bySourceKey(sourceKey: string) {
    return db.writings.where('sourceKey').equals(sourceKey).first()
  },
  errorsOf(writingId: string) {
    return db.writingErrors.where('writingId').equals(writingId).toArray()
  },

  /**
   * Salva o texto com a correção e arquiva os erros. Corrigir de novo o mesmo texto
   * (mesmo id, ou mesmo bloco do plano) substitui a correção anterior e os erros dela.
   * Textos livres geram uma atividade de writing (origem `writing`); os do plano já contam pelo bloco.
   */
  async saveCorrection(draft: WritingDraft, result: CorrectionResult, existingId?: string): Promise<string> {
    const now = nowIso()
    const previous = existingId ? await db.writings.get(existingId) : draft.sourceKey ? await this.bySourceKey(draft.sourceKey) : undefined
    const id = previous?.id ?? uid()
    const entry: WritingEntry = {
      id,
      participantId: draft.participantId,
      date: draft.date,
      prompt: draft.prompt.trim(),
      text: draft.text,
      wordCount: draft.wordCount,
      source: draft.source,
      ...(draft.sourceKey ? { sourceKey: draft.sourceKey } : {}),
      correctedText: result.correctedText,
      feedback: result.feedback,
      strengths: result.strengths,
      score: Math.max(0, Math.min(10, Math.round(result.score * 10) / 10)),
      estimatedLevel: result.estimatedLevel,
      correctedAt: now,
      model: result.model,
      createdAt: previous?.createdAt ?? now,
      updatedAt: now,
    }
    const errors: WritingError[] = result.errors.map((e) => ({
      id: uid(),
      participantId: draft.participantId,
      writingId: id,
      date: draft.date,
      original: e.original,
      correction: e.correction,
      explanation: e.explanation,
      category: e.category,
      severity: e.severity,
      repeated: e.repeated,
      status: 'open',
      correctStreak: 0,
      attempts: 0,
      createdAt: now,
    }))
    await db.transaction('rw', db.writings, db.writingErrors, async () => {
      await db.writingErrors.where('writingId').equals(id).delete()
      await db.writings.put(entry)
      if (errors.length) await db.writingErrors.bulkAdd(errors)
    })
    if (draft.source === 'free') {
      await activitiesRepo.upsertFromSource('writing', id, {
        participantId: draft.participantId,
        category: 'writing',
        date: draft.date,
        durationMinutes: Math.max(1, Math.round(draft.minutes ?? 25)),
        description: `Escrita corrigida: ${draft.prompt.trim().slice(0, 80) || 'texto livre'}`,
        notes: '',
        wordCount: draft.wordCount,
      })
    } else emitDataChange()
    return id
  },

  async remove(id: string) {
    await db.transaction('rw', db.writings, db.writingErrors, async () => {
      await db.writingErrors.where('writingId').equals(id).delete()
      await db.writings.delete(id)
    })
    await activitiesRepo.removeBySource(id)
  },

  async practice(errorId: string, ok: boolean) {
    const e = await db.writingErrors.get(errorId)
    if (!e) return
    await db.writingErrors.update(errorId, applyPractice(e, ok, todayKey(), nowIso()))
    emitDataChange()
  },

  async setStatus(errorId: string, status: WritingError['status']) {
    await db.writingErrors.update(errorId, status === 'fixed' ? { status, fixedAt: todayKey() } : { status, correctStreak: 0, fixedAt: undefined })
    emitDataChange()
  },

  /** Para quando a IA marcou como erro algo que estava certo. */
  async removeError(errorId: string) {
    await db.writingErrors.delete(errorId)
    emitDataChange()
  },
}
