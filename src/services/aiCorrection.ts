import Anthropic from '@anthropic-ai/sdk'
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod'
import { z } from 'zod'
import { ERROR_CATEGORIES, ERROR_CATEGORY_KEYS } from '@/lib/writing'
import type { CorrectionResult } from '@/repositories/writings'
import type { ErrorCategory, WritingError } from '@/types'

/**
 * Correção de textos com a API do Claude, chamada direto do navegador.
 *
 * A chave da API fica só no localStorage deste navegador (não vai para o IndexedDB nem para o backup)
 * e é enviada apenas para api.anthropic.com. Como o site é estático e pessoal, não há servidor no meio.
 */

export const AI_MODEL = 'claude-opus-5-5'
const KEY_STORAGE = 'mi-espanol-b1:anthropic-api-key'

export function getApiKey(): string {
  try {
    return localStorage.getItem(KEY_STORAGE) ?? ''
  } catch {
    return ''
  }
}

export function setApiKey(key: string) {
  if (key.trim()) localStorage.setItem(KEY_STORAGE, key.trim())
  else localStorage.removeItem(KEY_STORAGE)
}

export const hasApiKey = () => getApiKey().length > 0

const CorrectionSchema = z.object({
  corrected_text: z.string(),
  errors: z.array(
    z.object({
      original: z.string(),
      correction: z.string(),
      explanation: z.string(),
      category: z.enum(ERROR_CATEGORY_KEYS as [ErrorCategory, ...ErrorCategory[]]),
      severity: z.enum(['grave', 'leve']),
      repeats_previous: z.boolean(),
    }),
  ),
  feedback: z.string(),
  strengths: z.array(z.string()),
  score: z.number(),
  estimated_level: z.enum(['A2', 'A2+', 'B1', 'B1+', 'B2']),
})

// Só o esquema, sem o `parse` do SDK: ele leria o JSON antes de podermos checar o stop_reason,
// e uma resposta cortada viraria um erro de sintaxe em vez de uma mensagem clara.
const { type: formatType, schema: formatSchema } = betaZodOutputFormat(CorrectionSchema)
const OUTPUT_FORMAT = { type: formatType, schema: formatSchema }

/** O limite inclui o raciocínio do modelo, não só o JSON; por isso a folga (e o streaming, para não dar timeout). */
const MAX_TOKENS = 64000

function parseCorrection(json: string) {
  try {
    return CorrectionSchema.parse(JSON.parse(json))
  } catch {
    throw new AiCorrectionError('Não foi possível ler a correção. Tente de novo.')
  }
}

const CATEGORY_GUIDE = ERROR_CATEGORY_KEYS.map((k) => `- ${k}: ${ERROR_CATEGORIES[k].label}${ERROR_CATEGORIES[k].hint ? ` (${ERROR_CATEGORIES[k].hint})` : ''}`).join('\n')

const SYSTEM_PROMPT = `Você é professor(a) de espanhol e corrige textos de uma aluna brasileira que mora em Sevilha e se prepara para a prova escrita de Español B1 do Instituto de Idiomas da Universidad de Sevilla (2 tarefas de ~120 palavras: e-mails, mensagens, relatos, opinião).

Corrija segundo a norma do espanhol da Espanha (por exemplo: pretérito perfecto com "hoy / este año / ya", "vosotros", vocabulário peninsular).

Como corrigir:
- Aponte todos os erros reais de gramática, vocabulário, ortografia/acentuação e pontuação. Não marque como erro escolhas corretas só porque você escreveria diferente; uma frase gramatical mas pouco natural pode entrar como erro "leve" de vocabulário ou estrutura.
- Em cada erro, "original" é o trecho copiado EXATAMENTE como está no texto da aluna (mesmas letras, acentos e pontuação), o menor trecho que mostra o erro com um pouco de contexto (normalmente de 2 a 8 palavras). "correction" é esse mesmo trecho corrigido, para ela poder reescrevê-lo no treino.
- Um erro por item. Se o mesmo erro aparece várias vezes, registre cada ocorrência com o seu próprio trecho.
- "explanation": em português do Brasil, 1 ou 2 frases, com a regra e, quando ajudar, a comparação com o português (por que um brasileiro erra isso).
- "category": use uma destas chaves:
${CATEGORY_GUIDE}
- "severity": "grave" quando atrapalha a compreensão ou é um ponto de gramática que a prova B1 cobra (tempos do passado, subjuntivo, ser/estar, concordância, conjugação); "leve" para acentos, pontuação e escolhas pouco naturais.
- "repeats_previous": true quando for o mesmo tipo de erro de algum da lista de erros anteriores da aluna (mesma regra, não só a mesma categoria ampla).
- "corrected_text": o texto inteiro corrigido, mantendo as ideias, o tom e a estrutura dela. Não reescreva o que está certo.
- "feedback": em português do Brasil, de 3 a 5 frases: adequação à tarefa e ao número de palavras, coerência e conectores, riqueza de vocabulário e o que ela deve priorizar no próximo texto.
- "strengths": de 1 a 3 pontos fortes concretos, em português.
- "score": nota de 0 a 10 como numa tarefa escrita do B1 (adequação, coerência, correção e alcance). 5 é o mínimo para aprovar a destreza.
- "estimated_level": o nível que o texto demonstra.
Se o texto não tiver erros, devolva a lista "errors" vazia.`

export interface CorrectionInput {
  prompt: string
  text: string
  /** Erros anteriores da aluna, para identificar repetições */
  previous: Pick<WritingError, 'original' | 'correction' | 'category'>[]
}

export class AiCorrectionError extends Error {}

export async function correctWriting(input: CorrectionInput): Promise<CorrectionResult> {
  const apiKey = getApiKey()
  if (!apiKey) throw new AiCorrectionError('Configure a sua chave da API do Claude em Configurações → Correção com IA.')
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true })

  const previous = input.previous.length
    ? input.previous.map((e) => `- [${e.category}] "${e.original}" → "${e.correction}"`).join('\n')
    : '(nenhum ainda)'
  const userMessage = `<tarefa>\n${input.prompt.trim() || 'Texto livre.'}\n</tarefa>\n\n<erros_anteriores>\n${previous}\n</erros_anteriores>\n\n<texto_da_aluna>\n${input.text}\n</texto_da_aluna>`

  let response
  try {
    response = await client.beta.messages.stream({
      model: AI_MODEL,
      max_tokens: MAX_TOKENS,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'medium', format: OUTPUT_FORMAT },
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userMessage }],
    }).finalMessage()
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError) throw new AiCorrectionError('A chave da API foi recusada. Confira a chave em Configurações → Correção com IA.')
    if (err instanceof Anthropic.PermissionDeniedError) throw new AiCorrectionError('A chave não tem permissão para usar este modelo.')
    if (err instanceof Anthropic.RateLimitError) throw new AiCorrectionError('Limite de uso da API atingido. Tente de novo em alguns minutos.')
    if (err instanceof Anthropic.BadRequestError) throw new AiCorrectionError(`A API recusou o pedido: ${err.message}`)
    if (err instanceof Anthropic.APIConnectionError) throw new AiCorrectionError('Sem conexão com a API do Claude. Verifique a internet.')
    if (err instanceof Anthropic.APIError) throw new AiCorrectionError(`Erro da API (${err.status ?? '?'}): ${err.message}`)
    throw err
  }

  if (response.stop_reason === 'refusal') throw new AiCorrectionError('O modelo não quis corrigir este texto. Revise o conteúdo e tente de novo.')
  if (response.stop_reason === 'max_tokens') throw new AiCorrectionError('A correção ficou longa demais e foi cortada. Tente com um texto menor.')
  const out = parseCorrection(response.content.map((block) => (block.type === 'text' ? block.text : '')).join(''))

  return {
    correctedText: out.corrected_text,
    feedback: out.feedback,
    strengths: out.strengths,
    score: out.score,
    estimatedLevel: out.estimated_level,
    model: response.model,
    errors: out.errors.map((e) => ({
      original: e.original,
      correction: e.correction,
      explanation: e.explanation,
      category: e.category,
      severity: e.severity,
      repeated: e.repeats_previous,
    })),
  }
}

/** Erros recentes para mandar como contexto (os mais novos primeiro, no máximo 25). */
export function previousErrorsContext(errors: WritingError[], excludeWritingId?: string) {
  return [...errors]
    .filter((e) => e.writingId !== excludeWritingId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 25)
    .map((e) => ({ original: e.original, correction: e.correction, category: e.category }))
}
