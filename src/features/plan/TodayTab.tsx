import { BookOpenText, Brain, CalendarCheck, Check, ChevronDown, ChevronLeft, ChevronRight, Clock, Coffee, Headphones, Layers, ListChecks, Mic, PartyPopper, PenLine, RotateCcw, Sparkles, Target } from 'lucide-react'
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { ProgressRing } from '@/components/shared/ProgressRing'
import { Card } from '@/components/ui/card'
import { Input, Textarea } from '@/components/ui/input'
import { Badge, Progress } from '@/components/ui/misc'
import { useAction } from '@/hooks/useAsync'
import { SCORE_CATEGORIES } from '@/lib/constants'
import { addDays, formatLong, startOfWeek } from '@/lib/dates'
import { cn, countWords } from '@/lib/utils'
import type { DataBundle } from '@/lib/stats'
import { B1_PLAN, B1_WEEKS, blocksFor, daysToExam, maintenanceBlocks, stripAccents, weekOf, wordsOn } from '@/data/b1/plan'
import type { BlockKind, PlanBlock, PlanWord } from '@/data/b1/types'
import type { DateKey, Participant } from '@/types'
import { CorrectButton, CorrectionView, NoKeyHint, useCorrection } from '@/features/writing/CorrectionView'
import { hasApiKey } from '@/services/aiCorrection'
import { CreateCardDialog, Highlight, LevelButtons, SpeakButton, blockActivity, registerBlock, speakingDoneElsewhere, useOwnCards, wordForCard } from './shared'
import { LESSON_DAYS, currentLesson, isBlockDone, isLessonDay, lessonIndex, paceOf, type Pace } from './sequence'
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

const KIND_LABEL: Record<BlockKind, string> = {
  grammar: 'Gramática',
  reading: 'Leitura',
  review: 'Revisão',
  words: 'Vocabulário',
  listening: 'Escuta',
  speaking: 'Fala',
  writing: 'Escrita',
  rest: 'Descanso',
}

const kindVar = (kind: BlockKind) => ({ '--k': `var(--k-${kind})` }) as CSSProperties

/** Título de seção com ícone colorido. */
function SectionHeading({ icon: Icon, kind, title, hint, right }: { icon: typeof Brain; kind: BlockKind; title: ReactNode; hint?: string; right?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-3" style={kindVar(kind)}>
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[color-mix(in_oklab,var(--k)_14%,transparent)] text-[var(--k)]">
          <Icon className="size-4.5" aria-hidden />
        </span>
        <div>
          <h3 className="text-base font-semibold tracking-tight">{title}</h3>
          {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
        </div>
      </div>
      {right}
    </div>
  )
}

export function TodayTab(props: PlanTabProps) {
  const { participant, bundle, today, goTo } = props
  const first = B1_WEEKS[0].start
  const lastEnd = B1_WEEKS[B1_WEEKS.length - 1].end
  // Aulas sequenciais: a aba mostra a primeira aula pendente, mesmo que a data original já tenha passado.
  const current = currentLesson(bundle.activities, participant.id, today)
  const home = current ?? (today < first ? first : today)
  const [picked, setPicked] = useState<DateKey | null>(null)
  const day = picked ?? home
  const [open, setOpen] = useState<Record<string, boolean>>({})
  const setDay = (d: DateKey) => {
    setOpen({})
    setPicked(d === home ? null : d)
  }
  const idx = lessonIndex(day)
  const lessonMode = idx >= 0
  const step = (delta: number) => {
    if (lessonMode) {
      const target = LESSON_DAYS[idx + delta]
      if (target) return setDay(target)
      if (delta > 0) return setDay(addDays(day, 1))
      return
    }
    // Fora da lista de aulas (descanso, prova, revisão contínua): volta para a aula mais próxima
    const near = delta < 0 ? [...LESSON_DAYS].reverse().find((d) => d < day) : LESSON_DAYS.find((d) => d > day)
    setDay(near ?? addDays(day, delta))
  }
  const pace = paceOf(bundle.activities, participant.id, today)
  // Hoje é descanso ou prova, mas ainda há aula pendente para recuperar
  const todayOff = (B1_PLAN.restDays.includes(today) || today === B1_PLAN.exam.date) && day !== today
  const week = weekOf(day)
  const isExam = day === B1_PLAN.exam.date
  const all = week ? blocksFor(day) : day > lastEnd ? maintenanceBlocks(day) : []
  const restBlock = !isExam ? all.find((b) => b.kind === 'rest') : undefined
  const blocks = all.filter((b) => b.kind !== 'rest')
  const words = week ? wordsOn(day) : []
  const reviewWords = week ? [1, 3, 7].flatMap((n) => wordsOn(addDays(day, -n))) : []
  const toExam = daysToExam(today)

  const done = Object.fromEntries(blocks.map((b) => [b.key, isBlockDone(bundle.activities, participant.id, day, b)]))
  const doneCount = blocks.filter((b) => done[b.key]).length
  const allDone = blocks.length > 0 && doneCount === blocks.length
  const leftMin = blocks.filter((b) => !done[b.key]).reduce((x, b) => x + b.minutes, 0)
  // Pode registrar qualquer aula do plano (adiantar é permitido); dias fora do plano só até hoje.
  const canDo = lessonMode || day <= today
  const next = canDo ? blocks.find((b) => !done[b.key]) : undefined
  const isCurrent = day === current
  const nextLesson = lessonMode ? LESSON_DAYS[idx + 1] : undefined
  const isOpen = (k: string) => open[k] ?? k === next?.key

  const headline = isExam
    ? '¡Hoy es el examen escrito! 🍀'
    : restBlock
      ? 'Dia de descanso ☕'
      : !week && day < first
        ? 'O plano ainda não começou'
        : isCurrent && day < today
          ? 'Continue de onde parou'
          : isCurrent || (day === today && !lessonMode)
            ? 'Seu plano de hoje'
            : lessonMode && current && day < current
              ? 'Aula anterior'
              : lessonMode
                ? 'Próxima aula'
                : day < today
                  ? 'Plano deste dia'
                  : 'Prévia do dia'

  return (
    <div className="flex flex-col gap-6">
      {/* Cabeçalho do dia */}
      <Card className="relative overflow-hidden p-5 sm:p-6">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/14 via-brand/4 to-transparent" />
        <div className="relative flex items-start justify-between gap-4 sm:items-center">
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <Button variant="outline" size="icon-sm" aria-label="Aula anterior" onClick={() => step(-1)}>
                <ChevronLeft />
              </Button>
              <Button variant="outline" size="icon-sm" aria-label="Próxima aula" onClick={() => step(1)}>
                <ChevronRight />
              </Button>
              {day !== home && (
                <Button variant="ghost" size="sm" onClick={() => setDay(home)}>
                  Voltar para a aula atual
                </Button>
              )}
            </div>
            <p className="mt-4 text-sm font-medium text-muted-foreground first-letter:uppercase">
              {lessonMode ? (
                <>
                  Aula {idx + 1} de {LESSON_DAYS.length}
                  <span className="font-normal"> · {day === today ? 'prevista para hoje' : `prevista para ${formatLong(day)}`}</span>
                </>
              ) : (
                formatLong(day)
              )}
            </p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-[1.7rem]">{headline}</h2>
            {week && (
              <p className="mt-1 text-sm text-muted-foreground">
                Semana {week.n} · {week.topic}
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge variant={toExam <= 7 && toExam >= 0 ? 'warning' : 'brand'}>
                {toExam > 0 ? `Faltam ${toExam} dias para a prova escrita` : toExam === 0 ? 'Prova escrita hoje' : week ? `Fase ${week.phase} · ${week.phase === 1 ? 'até a prova' : 'completar o B1'}` : 'Revisão contínua'}
              </Badge>
              {blocks.length > 0 && (
                <Badge variant="outline">
                  <Clock className="size-3" /> ≈ {blocks.reduce((x, b) => x + b.minutes, 0)} min no total
                </Badge>
              )}
            </div>
          </div>
          {blocks.length > 0 && (
            <ProgressRing value={doneCount / blocks.length} size={typeof window !== 'undefined' && window.innerWidth < 640 ? 76 : 108} stroke={typeof window !== 'undefined' && window.innerWidth < 640 ? 8 : 10} color={allDone ? 'var(--success)' : 'var(--brand)'} label={`${doneCount} de ${blocks.length} tarefas feitas`}>
              <span className="tabular text-2xl font-semibold tracking-tight">
                {doneCount}/{blocks.length}
              </span>
              <span className="text-[11px] text-muted-foreground">tarefas</span>
            </ProgressRing>
          )}
        </div>
        {pace && <PaceNote pace={pace} />}
        {blocks.length > 0 && canDo && (
          <div className={cn('relative mt-5 flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm', allDone ? 'bg-success/12 text-success' : 'bg-card/80 ring-1 ring-border')}>
            {allDone ? (
              <>
                <PartyPopper className="size-4 shrink-0" />
                <span className="font-medium">{isCurrent || day === today ? '¡Aula completada! Tudo feito por hoje.' : 'Aula completada.'}</span>
                {nextLesson && (isCurrent || day === today) && (
                  <Button size="sm" variant="ghost" className="ml-auto text-success" onClick={() => setDay(nextLesson)}>
                    Adiantar a próxima <ChevronRight />
                  </Button>
                )}
              </>
            ) : (
              <>
                <Sparkles className="size-4 shrink-0 text-brand" />
                <span>
                  Próxima: <strong>{next?.title}</strong> <span className="text-muted-foreground">· faltam ≈ {leftMin} min nesta aula</span>
                </span>
              </>
            )}
          </div>
        )}
      </Card>

      {todayOff && (
        <Card className="flex items-center gap-3 p-5" style={kindVar('rest')}>
          <Coffee className="size-5 shrink-0 text-[var(--k)]" />
          <p className="text-sm">{today === B1_PLAN.exam.date ? 'Hoje é a prova escrita: nada de estudo novo. A aula pendente espera por você amanhã.' : 'Hoje é dia de descanso. Se quiser, aproveite para recuperar a aula pendente abaixo.'}</p>
        </Card>
      )}
      {isExam && (
        <Card className="p-5">
          <p className="text-sm leading-relaxed">Leia primeiro as perguntas, depois o texto. Planeje 2 minutos cada redação, use conectores e guarde 5 minutos para revisar acentos. Não deixe nenhuma parte em branco: precisa de 50% em cada destreza. A fase 2 começa amanhã.</p>
        </Card>
      )}
      {restBlock && (
        <Card className="flex items-center gap-3 p-5" style={kindVar('rest')}>
          <Coffee className="size-5 text-[var(--k)]" />
          <p className="text-sm">{restBlock.task}</p>
        </Card>
      )}
      {!week && !isExam && <AfterPlan day={day} />}

      {/* Tarefas do dia */}
      {blocks.length > 0 && (
        <section aria-label="Tarefas da aula" className="flex flex-col gap-3">
          <SectionHeading icon={ListChecks} kind="grammar" title="Tarefas da aula" hint="Na ordem sugerida. Toque numa tarefa para ver o que fazer e registrar." />
          <ol className="flex flex-col gap-2.5">
            {blocks.map((b, i) => (
              <li key={b.key}>
                <BlockCard block={b} day={day} index={i + 1} isNext={next?.key === b.key} open={isOpen(b.key)} onToggle={() => setOpen((o) => ({ ...o, [b.key]: !isOpen(b.key) }))} {...props} />
              </li>
            ))}
          </ol>
        </section>
      )}

      {words.length > 0 && (
        <section className="flex flex-col gap-3" id="palavras">
          <SectionHeading
            icon={Layers}
            kind="words"
            title={
              <>
                Palabras del día <Badge className="ml-1">{words.length}</Badge>
              </>
            }
            hint="Leia o uso e as frases em voz alta, depois crie você mesma os cartões."
          />
          <div className="grid gap-3 lg:grid-cols-2">
            {words.map((w) => (
              <WordCard key={w.id} word={w} {...props} />
            ))}
          </div>
          <ClozeList title="Recuperação ativa" hint="Sem olhar os cartões acima: complete as frases." words={words} seed={0} />
        </section>
      )}

      {reviewWords.length > 0 && (
        <section className="flex flex-col gap-3">
          <SectionHeading icon={RotateCcw} kind="review" title="Revisão espaçada" hint="Palavras de 1, 3 e 7 dias atrás. Se errar, volte o nível delas para 1 ou 2." />
          <ClozeList title="Complete as frases" hint="Escreva a palavra que falta." words={reviewWords} seed={1} collapsible />
        </section>
      )}

      {week && (
        <section className="flex flex-col gap-3">
          <SectionHeading icon={Target} kind="reading" title="Metas da semana" hint="As mesmas do Dashboard. As tarefas acima foram montadas para cumprir todas." />
          <WeekGoals bundle={bundle} participant={participant} day={day} />
          <p className="text-xs text-muted-foreground">
            Aulas e flashcards de gramática em{' '}
            <button className="underline" onClick={() => goTo('gramatica', week.id)}>
              Gramática
            </button>
            ; o texto da semana no{' '}
            <button className="underline" onClick={() => goTo('leitor', week.id)}>
              Leitor
            </button>
            .
          </p>
        </section>
      )}
    </div>
  )
}

function PaceNote({ pace }: { pace: Pace }) {
  const { behind, lessonsLeft, daysLeft, deadlineLabel, status, doubleDays } = pace
  const late = behind > 0 ? `${behind} ${behind === 1 ? 'aula atrasada' : 'aulas atrasadas'}` : 'Em dia'
  const text =
    daysLeft === 0
      ? `O cronograma terminou. Faltam ${lessonsLeft} ${lessonsLeft === 1 ? 'aula' : 'aulas'}: siga na ordem até concluir.`
      : status === 'ok'
        ? behind > 0
          ? `Dá tempo de terminar até ${deadlineLabel}: ${lessonsLeft} aulas para ${daysLeft} dias de estudo.`
          : `Dá tempo de terminar até ${deadlineLabel} no ritmo normal.`
        : status === 'tight'
          ? `Ainda dá tempo até ${deadlineLabel}, mas só fazendo 2 aulas em ${doubleDays} dos ${daysLeft} dias que restam (ou usando os dias de descanso).`
          : `Não dá tempo de fazer todas as ${lessonsLeft} aulas até ${deadlineLabel} (${daysLeft} dias). Priorize gramática, treino de prova e writing; o resto segue depois.`
  const tone = daysLeft === 0 || status === 'tight' ? 'warning' : status === 'late' ? 'destructive' : 'success'
  return (
    <div
      className={cn(
        'relative mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl px-3 py-2.5 text-sm',
        tone === 'success' && 'bg-success/10',
        tone === 'warning' && 'bg-warning/12',
        tone === 'destructive' && 'bg-destructive/10',
      )}
    >
      <CalendarCheck className={cn('size-4 shrink-0', tone === 'success' ? 'text-success' : tone === 'warning' ? 'text-warning' : 'text-destructive')} />
      <strong className="font-medium">{late}</strong>
      <span className="text-muted-foreground">· {text}</span>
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
    </Card>
  )
}

function BlockCard({ block, day, index, isNext, open, onToggle, participant, bundle, state, update, today, goTo }: PlanTabProps & { block: PlanBlock; day: DateKey; index: number; isNext: boolean; open: boolean; onToggle: () => void }) {
  const Icon = BLOCK_ICON[block.kind]
  const act = blockActivity(bundle.activities, participant.id, day, block)
  const elsewhere = block.kind === 'speaking' && speakingDoneElsewhere(bundle.activities, participant.id, day, block.min ?? 10)
  // Aula feita hoje conta nas metas de hoje; ao atualizar, mantém a data em que foi registrada.
  const doneOn = act?.date ?? (day < today || isLessonDay(day) ? today : day)
  const done = Boolean(act) || elsewhere
  const [minutes, setMinutes] = useState(String(block.minutes))
  const draftKey = `${day}:${block.key}`
  const [text, setText] = useState(state.drafts[draftKey] ?? act?.notes ?? '')
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => setText(state.drafts[draftKey] ?? act?.notes ?? ''), [draftKey])
  const words = countWords(text)
  const future = day > today && !isLessonDay(day)
  const save = useAction((mins: number, extra?: { wordCount?: number; notes?: string }) => registerBlock(participant, day, block, mins, extra, doneOn), 'Registrado nas atividades. A pontuação da semana foi atualizada.')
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
              await correction.run({ participantId: participant.id, date: doneOn, prompt: `${block.title}: ${block.task}`, text, wordCount: words, source: 'plan', sourceKey: draftKey }, corrected?.id)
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
    <Card
      style={kindVar(block.kind)}
      className={cn('overflow-hidden border-l-4 border-l-[var(--k)] transition-shadow', isNext && 'shadow-md ring-2 ring-[color-mix(in_oklab,var(--k)_35%,transparent)]', done && 'border-l-success bg-muted/25')}
    >
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-center gap-3 p-3.5 text-left transition-colors hover:bg-muted/40 sm:p-4">
        <span className="relative flex size-11 shrink-0 items-center justify-center rounded-xl bg-[color-mix(in_oklab,var(--k)_14%,transparent)] text-[var(--k)]">
          <Icon className="size-5" aria-hidden />
          {done && (
            <span className="absolute -right-1.5 -bottom-1.5 flex size-5 items-center justify-center rounded-full bg-success text-white ring-2 ring-card">
              <Check className="size-3" strokeWidth={3} />
            </span>
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="text-[11px] font-semibold tracking-wide text-[var(--k)] uppercase">
              {index}. {KIND_LABEL[block.kind]}
            </span>
            {isNext && <Badge variant="brand">Próxima</Badge>}
            {done && <Badge variant="success">{elsewhere && !act ? 'feito no Speaking Studio' : 'feito'}</Badge>}
          </span>
          <span className={cn('block font-medium', done && 'text-muted-foreground line-through decoration-1')}>{block.title}</span>
        </span>
        {block.minutes > 0 && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground tabular">
            <Clock className="size-3" /> {block.minutes} min
          </span>
        )}
        <ChevronDown className={cn('size-4 shrink-0 text-muted-foreground transition-transform', open && 'rotate-180')} aria-hidden />
      </button>
      {open && (
        <div className="flex flex-col gap-3 border-t px-4 pt-3 pb-4 sm:pl-[4.5rem]">
          <p className="text-sm leading-relaxed">{block.task}</p>
          {block.goal && (
            <span className="text-xs text-muted-foreground">
              Conta na meta de <strong>{SCORE_CATEGORIES[block.goal].label.toLowerCase()}</strong>
            </span>
          )}
          {block.kind === 'words' && (
            <a
              href="#palavras"
              className="text-sm font-medium text-[var(--k)] underline-offset-4 hover:underline"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('palavras')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Ir para as palavras ↓
            </a>
          )}
          {actions}
          {block.kind === 'speaking' && !done && <p className="text-xs text-muted-foreground">Uma gravação ≥ {block.min} min salva no Speaking Studio (ou uma sessão de Shadowing) já conta sozinha. Use “Registrar sessão” só para prática feita fora do app (aula, intercâmbio).</p>}
          {future && (
            <p className="text-xs text-muted-foreground">
              <CalendarCheck className="mr-1 inline size-3" />
              Dia futuro: dá para ler e preparar, mas o registro só abre no dia.
            </p>
          )}
        </div>
      )}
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

function ClozeList({ title, hint, words, seed, collapsible }: { title: string; hint: string; words: PlanWord[]; seed: number; collapsible?: boolean }) {
  const [shown, setShown] = useState(!collapsible)
  return (
    <Card className="p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{hint}</p>
        </div>
        {collapsible && (
          <Button size="sm" variant="outline" onClick={() => setShown((v) => !v)} aria-expanded={shown}>
            {shown ? 'Esconder' : `Começar (${words.length} frases)`}
          </Button>
        )}
      </div>
      {shown && (
        <ol className="mt-4 grid gap-x-6 gap-y-4 lg:grid-cols-2">
          {words.map((w, i) => (
            <ClozeItem key={w.id + seed} word={w} pick={(i + seed) % w.ex.length} n={i + 1} />
          ))}
        </ol>
      )}
    </Card>
  )
}

function ClozeItem({ word, pick, n }: { word: PlanWord; pick: number; n: number }) {
  const [es, pt] = word.ex[pick]
  const answer = es.match(/\{([^}]+)\}/)?.[1] ?? word.w
  const question = es.replace(/\{[^}]+\}/, '_____').replace(/\{([^}]+)\}/g, '$1')
  const [value, setValue] = useState('')
  const [result, setResult] = useState<'ok' | 'bad'>()
  const check = () => setResult(stripAccents(value) === stripAccents(answer) ? 'ok' : 'bad')
  return (
    <li className={cn('flex flex-col gap-1 rounded-lg p-2.5 text-sm ring-1 ring-border', result === 'ok' && 'bg-success/8 ring-success/40', result === 'bad' && 'bg-destructive/6 ring-destructive/30')}>
      <span>
        <span className="mr-1.5 text-xs font-semibold text-muted-foreground tabular">{n}.</span>
        {question}
      </span>
      <span className="text-xs text-muted-foreground">{pt}</span>
      <div className="flex flex-wrap items-center gap-2">
        <Input className="h-8 min-w-0 flex-1 sm:max-w-56" value={value} onChange={(e) => { setValue(e.target.value); setResult(undefined) }} onKeyDown={(e) => e.key === 'Enter' && check()} aria-label="Resposta" />
        <Button size="sm" variant="outline" onClick={check}>Conferir</Button>
        {result === 'ok' && <span className="font-medium text-success">✓ {answer}</span>}
        {result === 'bad' && <span className="text-destructive">✗ Resposta: <strong>{answer}</strong></span>}
      </div>
    </li>
  )
}
