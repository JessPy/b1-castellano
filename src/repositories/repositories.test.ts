import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '@/db/database'
import { activitiesRepo, vocabularyRepo } from '@/repositories'
import { syncGameState } from '@/services/gameEngine'
import { createProfile } from '@/services/onboarding'
import { DEFAULT_GOALS } from '@/lib/constants'
import { todayKey, startOfWeek } from '@/lib/dates'

async function setup() {
  const id = await createProfile({
    profile: { name: 'Ana', avatar: '🦊', currentLevel: 'A2', targetLevel: 'B1', dailyGoalMinutes: 20, weeklyGoalMinutes: 150, color: 'blue' },
    goals: DEFAULT_GOALS,
  })
  return [id]
}

describe('repositories + motor de jogo', () => {
  beforeEach(async () => {
    await Promise.all(db.tables.map((t) => t.clear()))
  })

  it('recalcula pontos ao adicionar, editar e excluir atividades', async () => {
    const [a] = await setup()
    const id = await activitiesRepo.add({ participantId: a, category: 'listening', date: todayKey(), durationMinutes: 50, description: '', notes: '' })
    await syncGameState()
    const key = `${a}_${startOfWeek(todayKey())}`
    expect((await db.weeklyScores.get(key))?.total).toBe(10)

    await activitiesRepo.update(id, { participantId: a, category: 'listening', date: todayKey(), durationMinutes: 100, description: '', notes: '' })
    await syncGameState()
    expect((await db.weeklyScores.get(key))?.total).toBe(20)

    await activitiesRepo.remove(id)
    await syncGameState()
    expect((await db.weeklyScores.get(key))?.total).toBe(0)
  })

  it('rejeita atividades inválidas', async () => {
    const [a] = await setup()
    await expect(activitiesRepo.add({ participantId: a, category: 'speaking', date: todayKey(), durationMinutes: 0, description: '', notes: '' })).rejects.toThrow()
  })

  it('uma origem gera no máximo uma atividade', async () => {
    const [a] = await setup()
    const input = { participantId: a, category: 'speaking' as const, date: todayKey(), durationMinutes: 12, description: '', notes: '' }
    await activitiesRepo.upsertFromSource('recording', 'rec1', input)
    await activitiesRepo.upsertFromSource('recording', 'rec1', { ...input, durationMinutes: 15 })
    const all = await db.activities.toArray()
    expect(all).toHaveLength(1)
    expect(all[0].durationMinutes).toBe(15)
  })

  it('revisa flashcards registrando histórico e não duplica palavras', async () => {
    const [a] = await setup()
    await vocabularyRepo.add({ participantId: a, term: 'casa', translation: 'casa', example: '', language: 'es', category: '' })
    await expect(vocabularyRepo.add({ participantId: a, term: ' Casa ', translation: 'x', example: '', language: 'es', category: '' })).rejects.toThrow()
    const [card] = await vocabularyRepo.due(a)
    await vocabularyRepo.review(card.id, 'good')
    expect((await db.vocabulary.get(card.id))?.state).toBe('learning')
    expect(await db.reviews.count()).toBe(1)
    expect(await vocabularyRepo.due(a)).toHaveLength(0)
  })

  it('desbloqueia a conquista de primeira atividade uma única vez', async () => {
    const [a] = await setup()
    await activitiesRepo.add({ participantId: a, category: 'reading', date: todayKey(), durationMinutes: 20, description: '', notes: '' })
    const first = await syncGameState()
    const second = await syncGameState()
    expect(first.newAchievements.map((x) => x.key)).toContain('first_activity')
    expect(second.newAchievements).toHaveLength(0)
  })
})

describe('consultas dos repositories', () => {
  it('listam sem depender de índices inexistentes', async () => {
    const { scoresRepo, recordingsRepo, attemptsRepo } = await import('@/repositories')
    await Promise.all(db.tables.map((t) => t.clear()))
    await setup()
    await expect(scoresRepo.list()).resolves.toBeDefined()
    await expect(recordingsRepo.list()).resolves.toEqual([])
    await expect(attemptsRepo.list()).resolves.toEqual([])
  })
})

describe('edição de gravações', () => {
  it('mudar o dia move a sessão de speaking vinculada e rejeita datas futuras', async () => {
    const { recordingsRepo, activitiesRepo } = await import('@/repositories')
    const { addDays } = await import('@/lib/dates')
    await Promise.all(db.tables.map((t) => t.clear()))
    const [a] = await setup()
    const rec = {
      id: 'rec1', participantId: a, language: 'es' as const, date: todayKey(), createdAt: new Date().toISOString(),
      durationSeconds: 720, title: 'Teste', topic: '', mimeType: 'audio/mp4', size: 10, notes: '',
    }
    await db.recordings.add(rec)
    await recordingsRepo.registerActivity(rec)
    const earlier = addDays(todayKey(), -10)
    await recordingsRepo.update('rec1', { date: earlier, title: 'Dia 1' })
    expect((await db.recordings.get('rec1'))?.date).toBe(earlier)
    const act = await activitiesRepo.findBySource('rec1')
    expect(act?.date).toBe(earlier)
    expect(act?.description).toBe('Gravação: Dia 1')
    expect(await db.activities.count()).toBe(1)
    await expect(recordingsRepo.update('rec1', { date: addDays(todayKey(), 1) })).rejects.toThrow('futuro')
  })
})

describe('escrita corrigida', () => {
  const result = {
    correctedText: 'Ayer fui al cine.',
    feedback: 'Bien.',
    strengths: ['Claro'],
    score: 7,
    estimatedLevel: 'B1',
    model: 'claude-opus-5-5',
    errors: [{ original: 'Ayer he ido', correction: 'Ayer fui', explanation: 'ayer pede indefinido', category: 'pasados' as const, severity: 'grave' as const, repeated: false }],
  }

  it('salva a correção, arquiva os erros e conta a atividade de writing uma vez só', async () => {
    const { writingsRepo } = await import('@/repositories')
    await Promise.all(db.tables.map((t) => t.clear()))
    const [a] = await setup()
    const draft = { participantId: a, date: todayKey(), prompt: 'Cuenta tu fin de semana', text: 'Ayer he ido al cine.', wordCount: 120, source: 'free' as const }
    const id = await writingsRepo.saveCorrection(draft, result)
    expect(await db.writingErrors.where('writingId').equals(id).count()).toBe(1)
    // Corrigir de novo substitui a correção e não duplica a atividade
    await writingsRepo.saveCorrection(draft, { ...result, errors: [...result.errors, { ...result.errors[0], original: 'al cine' }] }, id)
    expect(await db.writings.count()).toBe(1)
    expect(await db.writingErrors.count()).toBe(2)
    expect(await db.activities.where('sourceId').equals(id).count()).toBe(1)

    await writingsRepo.remove(id)
    expect(await db.writingErrors.count()).toBe(0)
    expect(await db.activities.count()).toBe(0)
  })

  it('texto do plano não gera atividade própria e é encontrado pelo bloco', async () => {
    const { writingsRepo } = await import('@/repositories')
    await Promise.all(db.tables.map((t) => t.clear()))
    const [a] = await setup()
    const draft = { participantId: a, date: todayKey(), prompt: 'Diário', text: 'Ayer he ido al cine.', wordCount: 110, source: 'plan' as const, sourceKey: `${todayKey()}:writing` }
    const id = await writingsRepo.saveCorrection(draft, result)
    const again = await writingsRepo.saveCorrection(draft, result)
    expect(again).toBe(id)
    expect(await db.activities.count()).toBe(0)
  })

  it('erro sai dos pendentes depois de 2 acertos seguidos no treino', async () => {
    const { writingsRepo } = await import('@/repositories')
    await Promise.all(db.tables.map((t) => t.clear()))
    const [a] = await setup()
    const id = await writingsRepo.saveCorrection({ participantId: a, date: todayKey(), prompt: '', text: 'Ayer he ido al cine.', wordCount: 5, source: 'free' }, result)
    const [err] = await writingsRepo.errorsOf(id)
    await writingsRepo.practice(err.id, true)
    await writingsRepo.practice(err.id, false)
    await writingsRepo.practice(err.id, true)
    expect((await db.writingErrors.get(err.id))?.status).toBe('open')
    await writingsRepo.practice(err.id, true)
    expect((await db.writingErrors.get(err.id))?.status).toBe('fixed')
  })
})
