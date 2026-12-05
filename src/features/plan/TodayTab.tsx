import { BookOpenText, Brain, CalendarCheck, CheckCircle2, ChevronLeft, ChevronRight, Coffee, Headphones, Layers, Mic, PenLine, RotateCcw, Sparkles } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input, Textarea } from '@/components/ui/input'
import { Badge, Progress } from '@/components/ui/misc'
import { useAction } from '@/hooks/useAsync'
import { SCORE_CATEGORIES } from '@/lib/constants'
import { addDays, formatLong, startOfWeek } from '@/lib/dates'
import { countWords } from '@/lib/utils'
import type { DataBundle } from '@/lib/stats'
import { B1_PLAN, B1_WEEKS, blocksFor, daysToExam, maintenanceBlocks, stripAccents, weekOf, wordsOn } from '@/data/b1/plan'
import type { BlockKind, PlanBlock, PlanWord } from '@/data/b1/types'
import type { DateKey, Participant } from '@/types'
import { CorrectButton, CorrectionView, NoKeyHint, useCorrection } from '@/features/writing/CorrectionView'
import { hasApiKey } from '@/services/aiCorrection'
import { CreateCardDialog, Highlight, LevelButtons, SpeakButton, blockActivity, registerBlock, speakingDoneElsewhere, useOwnCards, wordForCard } from './shared'
import { levelOf, type PlanState } from './usePlanState'

const BLOCK_ICON: Record<BlockKind, typeof Brain> = {
  grammar: Brain,
  reading: BookOpenText,
  review: RotateCcw,
  words: Layers,
  listening: Headphones,
  speaking: Mic,
  writing: PenLine,
  rest: Coffee,
}

export interface PlanTabProps {
  participant: Participant
  bundle: DataBundle
  state: PlanState
  update: (fn: (s: PlanState) => PlanState) => Promise<void>
  today: DateKey
  goTo: (tab: string, week?: string) => void
}

export function TodayTab(props: PlanTabProps) {
  const { participant, bundle, today, goTo } = props
  const first = B1_WEEKS[0].start
  const [day, setDay] = useState<DateKey>(today < first ? first : today)
  const week = weekOf(day)
  const blocks = blocksFor(day)
  const words = wordsOn(day)
  const reviewWords = [1, 3, 7].flatMap((n) => wordsOn(addDays(day, -n)))
  const toExam = daysToExam(today)

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon-sm" aria-label="Dia anterior" onClick={() => setDay(addDays(day, -1))}>
            <ChevronLeft />
          </Button>
          <Button variant="outline" size="icon-sm" aria-label="Próximo dia" onClick={() => setDay(addDays(day, 1))}>
            <ChevronRight />
          </Button>
          {day !== today && (
            <Button variant="ghost" size="sm" onClick={() => setDay(today)}>
              Hoje
            </Button>
          )}
          <span className="ml-2 text-sm font-medium">{day === today ? 'Hoje · ' : ''}{formatLong(day)}</span>
        </div>
        <Badge variant={toExam <= 7 ? 'warning' : 'brand'}>{toExam > 0 ? `Faltam ${toExam} dias para a prova escrita (18/01)` : toExam === 0 ? 'Hoje é a prova escrita!' : 'Prova escrita feita'}</Badge>
      </div>

      {day === B1_PLAN.exam.date ? (
        <Card className="p-6">
          <h2 className="text-lg font-semibold">¡Hoy es el examen escrito! 🍀</h2>
          <p className="mt-2 text-sm text-muted-foreground">Leia primeiro as perguntas, depois o texto. Planeje 2 minutos cada redação, use conectores e guarde 5 minutos para revisar acentos. Não deixe nenhuma parte em branco: precisa de 50% em cada destreza.</p>
        </Card>
      ) : !week ? (
        <>
          <AfterPlan day={day} />
          {day > B1_WEEKS[B1_WEEKS.length - 1].end && (
            <section className="flex flex-col gap-3" aria-label="Blocos de revisão">
              {maintenanceBlocks(day).map((b) => (
                <BlockCard key={b.key} block={b} day={day} {...props} />
              ))}
            </section>
          )}
        </>
      ) : (
        <>
          <div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Semana {week.n} · gramática</p>
            <h2 className="text-xl font-semibold">{week.topic}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{week.why}</p>
          </div>

          <WeekGoals bundle={bundle} participant={participant} day={day} />

          <section className="flex flex-col gap-3" aria-label="Blocos do dia">
            {blocks.map((b) => (
              <BlockCard key={b.key} block={b} day={day} {...props} />
            ))}
          </section>

          {words.length > 0 && (
            <section className="flex flex-col gap-3" id="palavras">
              <div>
                <h3 className="text-lg font-semibold">Palabras del día <Badge>{words.length}</Badge></h3>
                <p className="text-sm text-muted-foreground">Leia o uso e as frases em voz alta, faça a recuperação ativa e crie você mesma os cartões. Os cartões que você cria entram nas revisões e contam na meta de vocabulário quando forem aprendidos (3 acertos seguidos).</p>
              </div>
              {words.map((w) => (
                <WordCard key={w.id} word={w} {...props} />
              ))}
              <ClozeList title="Recuperação ativa" hint="Sem olhar os cartões acima: complete as frases." words={words} seed={0} />
            </section>
          )}

          {reviewWords.length > 0 && <ClozeList title="Revisão espaçada" hint="Palavras de 1, 3 e 7 dias atrás. Se errar, volte o nível delas para 1 ou 2." words={reviewWords} seed={1} />}

          <p className="text-xs text-muted-foreground">
            Dica: as aulas e os flashcards de gramática estão em{' '}
            <button className="underline" onClick={() => goTo('gramatica', week.id)}>
              Gramática
            </button>
            ; o texto da semana está no{' '}
            <button className="underline" onClick={() => goTo('leitor', week.id)}>
              Leitor
            </button>
            .
          </p>
        </>
      )}
    </div>
  )
}

function AfterPlan({ day }: { day: DateKey }) {
  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold">{day < B1_WEEKS[0].start ? 'O plano começa em 2 de dezembro' : 'Plano concluído: revisão contínua'}</h2>
      {day > B1_WEEKS[0].start && (
        <>
          <p className="mt-2 text-sm text-muted-foreground">{B1_PLAN.after.title}:</p>
          <ul className="mt-2 list-disc pl-5 text-sm">
            {B1_PLAN.after.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </>
      )}
    </Card>
  )
}

function WeekGoals({ bundle, participant, day }: { bundle: DataBundle; participant: Participant; day: DateKey }) {
  const score = bundle.weeklyScores.find((s) => s.participantId === participant.id && s.weekStart === startOfWeek(day))
  if (!score) return null
  return (
    <Card className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-5">
      {score.breakdown.map((c) => (
        <div key={c.category} className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">{SCORE_CATEGORIES[c.category].label}</span>
          <span className="text-sm font-medium tabular">
            {c.achieved}/{c.target} {SCORE_CATEGORIES[c.category].unit}
          </span>
          <Progress value={c.ratio * 100} />
        </div>
      ))}
      <p className="col-span-full text-xs text-muted-foreground">Suas metas da semana (as mesmas do Dashboard). Os blocos abaixo foram montados para cumprir todas.</p>
    </Card>
  )
}

function BlockCard({ block, day, participant, bundle, state, update, today, goTo }: PlanTabProps & { block: PlanBlock; day: DateKey }) {
  const Icon = BLOCK_ICON[block.kind]
  const act = blockActivity(bundle.activities, participant.id, day, block)
  const elsewhere = block.kind === 'speaking' && speakingDoneElsewhere(bundle.activities, participant.id, day, block.min ?? 10)
  const done = Boolean(act) || elsewhere
  const [minutes, setMinutes] = useState(String(block.minutes))
  const draftKey = `${day}:${block.key}`
  const [text, setText] = useState(state.drafts[draftKey] ?? act?.notes ?? '')
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => setText(state.drafts[draftKey] ?? act?.notes ?? ''), [draftKey])
  const words = countWords(text)
  const future = day > today
  const save = useAction((mins: number, extra?: { wordCount?: number; notes?: string }) => registerBlock(participant, day, block, mins, extra), 'Registrado nas atividades. A pontuação da semana foi atualizada.')
  const saveDraft = () => update((s) => ({ ...s, drafts: { ...s.drafts, [draftKey]: text } }))
  const correction = useCorrection(bundle.writingErrors)
  const corrected = block.kind === 'writing' ? bundle.writings.find((w) => w.sourceKey === draftKey && w.correctedAt) : undefined
  const correctedErrors = corrected ? bundle.writingErrors.filter((e) => e.writingId === corrected.id) : []

  let actions: ReactNode = null
  if (block.kind === 'rest') actions = null
  else if (block.kind === 'writing') {
    actions = (
      <div className="flex flex-col gap-2">
        <Textarea value={text} onChange={(e) => setText(e.target.value)} onBlur={saveDraft} rows={6} placeholder="Escreva aqui (fica salvo como rascunho)…" />
        <div className="flex flex-wrap items-center gap-2">
          <span className={words >= (block.min ?? 100) ? 'text-sm font-medium text-success tabular' : 'text-sm text-muted-foreground tabular'}>
            {words} / {block.min} palavras
          </span>
          <Button size="sm" disabled={future || words < (block.min ?? 100) || save.pending} onClick={() => save.run(Number(minutes) || block.minutes, { wordCount: words, notes: text })}>
            {act ? 'Atualizar texto' : 'Registrar texto'}
          </Button>
          <CorrectButton
            pending={correction.pending}
            disabled={future || words < 20}
            label={corrected ? 'Corrigir de novo' : 'Corrigir com IA'}
            onClick={async () => {
              await saveDraft()
              await correction.run({ participantId: participant.id, date: day, prompt: `${block.title}: ${block.task}`, text, wordCount: words, source: 'plan', sourceKey: draftKey }, corrected?.id)
            }}
          />
        </div>
        {!hasApiKey() && <NoKeyHint />}
        {corrected && corrected.text !== text && <p className="text-xs text-muted-foreground">O texto mudou desde a última correção. Corrija de novo para atualizar o arquivo de erros.</p>}
        {corrected && <CorrectionView writing={corrected} errors={correctedErrors} compact />}
      </div>
    )
  } else {
    const link =
      block.kind === 'speaking' ? (
        <Button asChild size="sm" variant="outline">
          <Link to={block.title.includes('shadowing') ? '/speaking?tab=shadowing' : `/speaking?tab=record&topic=${encodeURIComponent(block.task.slice(0, 120))}`}>Abrir Speaking Studio</Link>
        </Button>
      ) : block.kind === 'listening' ? (
        <Button size="sm" variant="outline" onClick={() => goTo('escuta')}>
          Ver podcasts
        </Button>
      ) : block.kind === 'reading' ? (
        <Button size="sm" variant="outline" onClick={() => goTo('leitor', weekOf(day)?.id)}>
          Abrir Leitor
        </Button>
      ) : block.key === 'errors' ? (
        <Button asChild size="sm" variant="outline">
          <Link to="/escrita?tab=erros">Abrir meus erros</Link>
        </Button>
      ) : block.key === 'review' && !weekOf(day) ? (
        <Button asChild size="sm" variant="outline">
          <Link to="/vocabulario">Abrir revisões</Link>
        </Button>
      ) : block.kind === 'grammar' || block.kind === 'review' ? (
        <Button size="sm" variant="outline" onClick={() => goTo('gramatica', weekOf(day)?.id)}>
          Abrir aula
        </Button>
      ) : null
    actions = (
      <div className="flex flex-wrap items-center gap-2">
        {link}
        {!(block.kind === 'speaking' && elsewhere) && (
          <>
            <Input type="number" min={1} max={240} value={minutes} onChange={(e) => setMinutes(e.target.value)} className="h-8 w-20" aria-label="Minutos" />
            <span className="text-xs text-muted-foreground">min</span>
            <Button size="sm" disabled={future || save.pending || !(Number(minutes) >= 1) || (block.kind === 'speaking' && Number(minutes) < (block.min ?? 10))} onClick={() => save.run(Number(minutes))}>
              {act ? 'Atualizar' : block.kind === 'speaking' ? 'Registrar sessão' : 'Concluir'}
            </Button>
          </>
        )}
      </div>
    )
  }

  return (
    <Card className={done ? 'border-success/40 p-4' : 'p-4'}>
      <div className="flex items-start gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
          <Icon className="size-4.5" aria-hidden />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium">{block.title}</span>
            {block.minutes > 0 && <span className="text-xs text-muted-foreground">≈ {block.minutes} min</span>}
            {block.goal && <Badge variant="outline">meta: {SCORE_CATEGORIES[block.goal].label}</Badge>}
            {done && (
              <Badge variant="success">
                <CheckCircle2 className="size-3" /> {elsewhere && !act ? 'feito no Speaking Studio' : 'feito'}
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{block.task}</p>
          {block.kind === 'words' && (
            <a href="#palavras" className="text-sm underline" onClick={(e) => {
              e.preventDefault()
              document.getElementById('palavras')?.scrollIntoView({ behavior: 'smooth' })
            }}>
              Ir para as palavras ↓
            </a>
          )}
          {actions}
          {block.kind === 'speaking' && !done && <p className="text-xs text-muted-foreground">Uma gravação ≥ {block.min} min salva no Speaking Studio (ou uma sessão de Shadowing) já conta sozinha. Use “Registrar sessão” só para prática feita fora do app (aula, intercâmbio).</p>}
          {future && block.kind !== 'rest' && <p className="text-xs text-muted-foreground"><CalendarCheck className="mr-1 inline size-3" />Dia futuro: dá para ler e preparar, mas o registro só abre no dia.</p>}
        </div>
      </div>
    </Card>
  )
}

function WordCard({ word, participant, bundle, state, update }: PlanTabProps & { word: PlanWord }) {
  const key = `v:${word.id}`
  const level = levelOf(state, key)
  const owned = useOwnCards(bundle.vocabulary, participant.id).has(word.w.trim().toLowerCase())
  const [open, setOpen] = useState(false)
  const [cardOpen, setCardOpen] = useState(false)
  const [mnem, setMnem] = useState(state.mnem[word.id] ?? '')
  return (
    <Card className="p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-1 text-lg font-semibold">
            {word.w} <SpeakButton text={word.w} />
          </p>
          <p className="text-sm text-muted-foreground">
            {word.ipa && <span className="font-serif">{word.ipa} · </span>}<Badge>{word.cat}</Badge>
          </p>
        </div>
        <LevelButtons value={level} onChange={(v) => update((s) => ({ ...s, lv: { ...s.lv, [key]: v } }))} />
      </div>
      <p className="mt-2 font-medium">{word.pt}</p>
      <button className="mt-2 text-sm font-medium text-brand" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? '▾' : '▸'} Uso, colocações e frases
      </button>
      {open && (
        <div className="mt-2 flex flex-col gap-3 text-sm">
          {word.gram && <p><strong>Gramática:</strong> {word.gram}</p>}
          <p><strong>Uso:</strong> {word.uso}</p>
          {word.alerta && <p className="rounded-lg border-l-4 border-warning bg-warning/10 p-3">⚠️ {word.alerta.replace(/^⚠️\s*/, '')}</p>}
          {word.reg && <p><strong>Conotação e registro:</strong> {word.reg}</p>}
          {word.col && word.col.length > 0 && (
            <div>
              <strong>Colocações frequentes</strong>
              <ul className="mt-1 list-disc pl-5">
                {word.col.map(([es, pt]) => (
                  <li key={es}>
                    <span className="font-medium">{es}</span> <span className="text-muted-foreground">· {pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <strong>Frases em contexto</strong>
            <ul className="mt-1 flex flex-col gap-2">
              {word.ex.map(([es, pt]) => (
                <li key={es}>
                  <span className="flex items-center gap-1">
                    <span><Highlight text={es} /></span>
                    <SpeakButton text={es} />
                  </span>
                  <span className="text-xs text-muted-foreground">{pt}</span>
                </li>
              ))}
            </ul>
          </div>
          {word.rel && <p><strong>Relacionadas</strong> (não estude no mesmo bloco): {word.rel}</p>}
          <label className="flex flex-col gap-1">
            <span className="font-medium">Minha mnemônica (se a palavra foi difícil)</span>
            <Input value={mnem} onChange={(e) => setMnem(e.target.value)} onBlur={() => update((s) => ({ ...s, mnem: { ...s.mnem, [word.id]: mnem } }))} placeholder="Uma associação visual ou engraçada…" />
          </label>
        </div>
      )}
      <div className="mt-3 flex items-center gap-2">
        {owned ? (
          <Badge variant="success"><Sparkles className="size-3" /> Já está nos seus flashcards</Badge>
        ) : (
          <Button size="sm" variant="outline" onClick={() => setCardOpen(true)}>
            Criar meu cartão
          </Button>
        )}
      </div>
      <CreateCardDialog word={wordForCard(word)} participant={participant} open={cardOpen} onOpenChange={setCardOpen} />
    </Card>
  )
}

function ClozeList({ title, hint, words, seed }: { title: string; hint: string; words: PlanWord[]; seed: number }) {
  return (
    <Card className="p-4">
      <h3 className="font-semibold">{title}</h3>
      <p className="mb-3 text-sm text-muted-foreground">{hint}</p>
      <ol className="flex flex-col gap-3">
        {words.map((w, i) => (
          <ClozeItem key={w.id + seed} word={w} pick={(i + seed) % w.ex.length} />
        ))}
      </ol>
    </Card>
  )
}

function ClozeItem({ word, pick }: { word: PlanWord; pick: number }) {
  const [es, pt] = word.ex[pick]
  const answer = es.match(/\{([^}]+)\}/)?.[1] ?? word.w
  const question = es.replace(/\{[^}]+\}/, '_____').replace(/\{([^}]+)\}/g, '$1')
  const [value, setValue] = useState('')
  const [result, setResult] = useState<'ok' | 'bad'>()
  const check = () => setResult(stripAccents(value) === stripAccents(answer) ? 'ok' : 'bad')
  return (
    <li className="flex flex-col gap-1 text-sm">
      <span>{question}</span>
      <span className="text-xs text-muted-foreground">{pt}</span>
      <div className="flex flex-wrap items-center gap-2">
        <Input className="h-8 max-w-56" value={value} onChange={(e) => { setValue(e.target.value); setResult(undefined) }} onKeyDown={(e) => e.key === 'Enter' && check()} aria-label="Resposta" />
        <Button size="sm" variant="outline" onClick={check}>Conferir</Button>
        {result === 'ok' && <span className="font-medium text-success">✓ {answer}</span>}
        {result === 'bad' && <span className="text-destructive">✗ Resposta: <strong>{answer}</strong></span>}
      </div>
    </li>
  )
}
