import { describe, expect, it } from 'vitest'
import { ERROR_CATEGORY_KEYS } from '@/lib/writing'
import { EXAMPLE_REPLY, EXAMPLE_TEXT, buildCorrectionPrompt, parseCorrectionReply } from './aiCorrection'

const json = JSON.stringify(EXAMPLE_REPLY, null, 2)
const withError = (changes: object) => JSON.stringify({ ...EXAMPLE_REPLY, errors: [{ ...EXAMPLE_REPLY.errors[0], ...changes }] })

describe('prompt de correção', () => {
  const prompt = buildCorrectionPrompt({
    prompt: 'Cuenta tu fin de semana',
    text: 'El sábado fui a la playa.',
    previous: [{ original: 'la gente son', correction: 'la gente es', category: 'concordancia' }],
  })

  it('leva a tarefa, o texto, os erros anteriores e o formato completo', () => {
    expect(prompt).toContain('Cuenta tu fin de semana')
    expect(prompt).toContain('El sábado fui a la playa.')
    expect(prompt).toContain('[concordancia] "la gente son" → "la gente es"')
    for (const key of ERROR_CATEGORY_KEYS) expect(prompt).toContain(`- "${key}":`)
    for (const field of [...Object.keys(EXAMPLE_REPLY), ...Object.keys(EXAMPLE_REPLY.errors[0])]) expect(prompt).toContain(`"${field}" (`)
  })

  it('mostra os escapes do JSON literalmente', () => {
    expect(prompt).toContain('quebras de linha como \\n.')
    expect(prompt).toContain('aspas duplas como \\"')
  })
})

describe('leitura da correção colada', () => {
  it('lê o próprio exemplo do prompt', () => {
    const r = parseCorrectionReply(json, EXAMPLE_TEXT)
    expect(r.errors).toHaveLength(2)
    expect(r.errors[0]).toMatchObject({ category: 'pasados', severity: 'grave', repeated: false })
    expect(r.errors[0]).not.toHaveProperty('repeats_previous')
    expect(r).toMatchObject({ score: 5.5, estimatedLevel: 'A2+' })
  })

  it('aceita bloco de código e frases em volta', () => {
    expect(parseCorrectionReply(`Claro! Aqui está:\n\`\`\`json\n${json}\n\`\`\`\nBons estudos!`, EXAMPLE_TEXT).errors).toHaveLength(2)
  })

  it('aceita quebras de linha reais dentro dos textos', () => {
    const reply = json.replace('mi amiga. La', 'mi amiga.\nLa')
    expect(parseCorrectionReply(reply, EXAMPLE_TEXT).correctedText).toContain('mi amiga.\nLa')
  })

  it('tolera pequenos desvios', () => {
    const r = parseCorrectionReply(withError({ category: 'verbos', severity: 'média', repeats_previous: undefined }), EXAMPLE_TEXT)
    expect(r.errors[0]).toMatchObject({ category: 'otros', severity: 'leve', repeated: false })
    expect(parseCorrectionReply(JSON.stringify({ ...EXAMPLE_REPLY, score: '7,5/10' }), EXAMPLE_TEXT).score).toBe(7.5)
  })

  it('aceita texto sem erros', () => {
    expect(parseCorrectionReply(JSON.stringify({ ...EXAMPLE_REPLY, errors: [] }), 'Todo bien.').errors).toEqual([])
  })

  it('recusa resposta vazia, sem JSON, cortada ou incompleta', () => {
    expect(() => parseCorrectionReply('  ', EXAMPLE_TEXT)).toThrow('Cole a resposta')
    expect(() => parseCorrectionReply('Não posso ajudar.', EXAMPLE_TEXT)).toThrow('Não encontrei o JSON')
    expect(() => parseCorrectionReply(json.slice(0, -80), EXAMPLE_TEXT)).toThrow('incompleto')
    expect(() => parseCorrectionReply(withError({ correction: undefined }), EXAMPLE_TEXT)).toThrow('errors.0.correction')
  })

  it('recusa a correção de outro texto', () => {
    expect(() => parseCorrectionReply(json, 'Hoy hace sol en Sevilla.')).toThrow('outro texto')
  })
})
