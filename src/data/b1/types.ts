import type { DateKey } from '@/types'

export type WeekId = 's1' | 's2' | 's3' | 's4' | 's5' | 's6' | 's7' | 's8' | 's9' | 's10' | 's11' | 's12' | 's13' | 's14' | 's15' | 's16' | 's17'

/** Palavra guiada no formato do Método CAIZ. Em `ex`, {texto} marca a palavra-alvo. */
export interface PlanWord {
  id: string
  /** Dia em que a palavra é apresentada */
  d: DateKey
  w: string
  /** Campos completos do formato CAIZ (fase 1); as palavras da fase 2 usam o formato enxuto. */
  ipa?: string
  cat: string
  pt: string
  gram?: string
  uso: string
  alerta?: string
  reg?: string
  col?: string[][]
  ex: string[][]
  rel?: string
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

/** Um bloco do dia. `goal` indica qual meta semanal o bloco alimenta. */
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
  /** 1 = até a prova escrita; 2 = depois dela, até fechar o conteúdo do B1 */
  phase: 1 | 2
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
