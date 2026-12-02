import type { DateKey } from '@/types'

export type WeekId = 's1' | 's2' | 's3' | 's4' | 's5' | 's6' | 's7'

/** Palavra guiada no formato do Método CAIZ. Em `ex`, {texto} marca a palavra-alvo. */
export interface PlanWord {
  id: string
  /** Dia em que a palavra é apresentada */
  d: DateKey
  w: string
  ipa: string
  cat: string
  pt: string
  gram: string
  uso: string
  alerta?: string
  reg: string
  col: string[][]
  ex: string[][]
  rel: string
}

export interface GrammarCard {
  /** Formato CAIZ: escolha, correcao, lacuna, traducao, situacao */
  type: string
  f: string
  b: string
}

export interface GrammarLesson {
  short: string
  title: string
  cardFormats: string
  /** HTML próprio (conteúdo fixo do app) */
  html: string
  cards: GrammarCard[]
}

export interface ReaderQuestion {
  q: string
  opts: string[]
  a: number
  why: string
}

export interface ReaderText {
  id: string
  week: string
  title: string
  intro: string
  paragraphs: string[]
  questions: ReaderQuestion[]
}

export type BlockKind = 'grammar' | 'words' | 'listening' | 'speaking' | 'writing' | 'reading' | 'review' | 'rest'

/** Um bloco do dia. `goal` indica qual meta semanal do casal o bloco alimenta. */
export interface PlanBlock {
  key: string
  kind: BlockKind
  title: string
  task: string
  minutes: number
  /** Para writing: mínimo de palavras; para speaking: minutos mínimos */
  min?: number
  goal?: 'vocabulary' | 'speaking' | 'listening' | 'writing'
}

export interface PlanWeek {
  id: WeekId
  n: number
  start: DateKey
  end: DateKey
  topic: string
  why: string
  /** Tarefa escrita no formato do exame (≈120 palavras) */
  writing: string
  /** Diário curto (terça) */
  diary: string
  /** Mensagem/e-mail (sábado) */
  message: string
  /** Monólogo oral (quinta) */
  monologue: string
}

export interface Podcast {
  name: string
  level: string
  accent: string
  format: string
  why: string
  url: string
  /** Status não confirmado na pesquisa: conferir se ainda publica */
  unverified?: boolean
}
