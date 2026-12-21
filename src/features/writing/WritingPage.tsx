import { BookX, ChartLine, History, PenLine, Timer } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { LoadingState, PageHeader, PageTransition } from '@/components/shared/Page'
import { Card } from '@/components/ui/card'
import { Field, Input, NativeSelect, Textarea } from '@/components/ui/input'
import { Badge, Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/misc'
import { useDataBundle } from '@/hooks/useData'
import { useToday } from '@/hooks/useToday'
import { countWords } from '@/lib/utils'
import { EXAM_WRITING_TASKS, EXAM_WRITING_TYPES } from '@/data/b1/exam'
import { B1_WEEKS, weekOf } from '@/data/b1/plan'
import type { DataBundle } from '@/lib/stats'
import type { DateKey, Participant } from '@/types'
import { CorrectionExchange } from './CorrectionExchange'
import { CorrectionView } from './CorrectionView'
import { ErrorsTab } from './ErrorsTab'
import { HistoryTab } from './HistoryTab'
import { ProgressTab } from './ProgressTab'

export interface WritingTabProps {
  me: Participant
  bundle: DataBundle
  today: DateKey
}

/** Escrita: escrever, corrigir com a ajuda de outra IA, arquivar os erros e acompanhar se eles deixam de aparecer. */
export default function WritingPage() {
  const bundle = useDataBundle()
  const today = useToday()
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') ?? 'escrever'
  if (!bundle) return <LoadingState />
  const me = bundle.participants[0]
  const props: WritingTabProps = { me, bundle, today }
  const open = bundle.writingErrors.filter((e) => e.status === 'open').length
  return (
    <PageTransition>
      <PageHeader
        title="Escrita"
        icon={PenLine}
        description="Escreva no formato da prova, peça a correção à sua IA preferida e treine os seus erros até eles sumirem dos textos."
      />
      <Tabs value={tab} onValueChange={(t) => setParams({ tab: t }, { replace: true })}>
        <TabsList className="max-w-full overflow-x-auto">
          <TabsTrigger value="escrever">
            <PenLine className="size-4" /> Escrever
          </TabsTrigger>
          <TabsTrigger value="erros">
            <BookX className="size-4" /> Meus erros {open > 0 && <Badge variant="warning">{open}</Badge>}
          </TabsTrigger>
          <TabsTrigger value="evolucao">
            <ChartLine className="size-4" /> Evolução
          </TabsTrigger>
          <TabsTrigger value="historico">
            <History className="size-4" /> Textos
          </TabsTrigger>
        </TabsList>
        <TabsContent value="escrever">
          <WriteTab {...props} />
        </TabsContent>
        <TabsContent value="erros">
          <ErrorsTab {...props} />
        </TabsContent>
        <TabsContent value="evolucao">
          <ProgressTab {...props} />
        </TabsContent>
        <TabsContent value="historico">
          <HistoryTab {...props} />
        </TabsContent>
      </Tabs>
    </PageTransition>
  )
}

const DRAFT_KEY = 'mi-espanol-b1:writing-draft'

interface Draft {
  task: string
  custom: string
  text: string
  minutes: string
}

function loadDraft(): Draft {
  try {
    return { task: 'week:writing', custom: '', text: '', minutes: '25', ...JSON.parse(localStorage.getItem(DRAFT_KEY) ?? '{}') }
  } catch {
    return { task: 'week:writing', custom: '', text: '', minutes: '25' }
  }
}

function WriteTab({ me, bundle, today }: WritingTabProps) {
  const [draft, setDraft] = useState<Draft>(loadDraft)
  const [savedId, setSavedId] = useState<string>()
  const [startedAt, setStartedAt] = useState<number>()
  const [elapsed, setElapsed] = useState(0)
  const week = weekOf(today) ?? (today > B1_WEEKS[B1_WEEKS.length - 1].end ? B1_WEEKS[B1_WEEKS.length - 1] : B1_WEEKS[0])
  const set = (changes: Partial<Draft>) => setDraft((d) => ({ ...d, ...changes }))

  useEffect(() => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
  }, [draft])
  useEffect(() => {
    if (!startedAt) return
    const t = window.setInterval(() => setElapsed(Math.floor((Date.now() - startedAt) / 1000)), 1000)
    return () => window.clearInterval(t)
  }, [startedAt])

  const prompt = useMemo(() => {
    if (draft.task === 'free') return draft.custom
    if (draft.task.startsWith('week:')) {
      const k = draft.task.slice(5) as 'writing' | 'diary' | 'message'
      return week[k]
    }
    if (draft.task.startsWith('plan:')) return B1_WEEKS.find((w) => w.id === draft.task.slice(5))?.writing ?? ''
    return EXAM_WRITING_TASKS.find((t) => t.id === draft.task)?.prompt ?? ''
  }, [draft.task, draft.custom, week])

  const words = countWords(draft.text)
  const saved = savedId ? bundle.writings.find((w) => w.id === savedId) : undefined
  const savedErrors = saved ? bundle.writingErrors.filter((e) => e.writingId === saved.id) : []

  const minutes = startedAt ? Math.max(1, Math.round(elapsed / 60)) : Number(draft.minutes) || 25

  // O tempo gasto na outra IA não é tempo de escrita: o cronômetro para ao copiar o prompt.
  const stopTimer = () => {
    if (!startedAt) return
    set({ minutes: String(minutes) })
    setStartedAt(undefined)
    setElapsed(0)
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="flex flex-col gap-4 p-5">
        <Field label="Tarefa" htmlFor="w-task">
          <NativeSelect
            id="w-task"
            value={draft.task}
            onChange={(e) => {
              set({ task: e.target.value })
              setSavedId(undefined)
            }}
          >
            <optgroup label={`Semana ${week.n} do plano`}>
              <option value="week:writing">Tarefa do exame da semana</option>
              <option value="week:diary">Diário da semana</option>
              <option value="week:message">Mensagem da semana</option>
            </optgroup>
            <optgroup label="Tarefas de prova (extras)">
              {EXAM_WRITING_TASKS.map((t) => (
                <option key={t.id} value={t.id}>
                  {EXAM_WRITING_TYPES[t.type]}: {t.title}
                </option>
              ))}
            </optgroup>
            <optgroup label="Tarefas do exame de outras semanas">
              {B1_WEEKS.filter((w) => w.id !== week.id).map((w) => (
                <option key={w.id} value={`plan:${w.id}`}>
                  Semana {w.n}: {w.topic.slice(0, 60)}
                </option>
              ))}
            </optgroup>
            <option value="free">Tema livre</option>
          </NativeSelect>
        </Field>
        {draft.task === 'free' ? (
          <Field label="Tema" htmlFor="w-custom">
            <Input id="w-custom" value={draft.custom} onChange={(e) => set({ custom: e.target.value })} placeholder="Sobre o que você vai escrever?" />
          </Field>
        ) : (
          <p className="rounded-lg bg-muted/60 p-3 text-sm">{prompt}</p>
        )}
        <Textarea
          value={draft.text}
          onChange={(e) => {
            set({ text: e.target.value })
            if (!startedAt && !draft.text) setStartedAt(Date.now())
          }}
          rows={12}
          placeholder="Escriba aquí… (o rascunho fica salvo neste navegador)"
          aria-label="Texto"
        />
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className={words >= 100 ? 'font-medium text-success tabular' : 'text-muted-foreground tabular'}>{words} palavras</span>
          <span className="text-muted-foreground">· prova: ≈120 por tarefa</span>
          {startedAt ? (
            <span className="flex items-center gap-1 text-muted-foreground tabular">
              <Timer className="size-4" /> {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, '0')}
            </span>
          ) : (
            <label className="flex items-center gap-1 text-muted-foreground">
              <Input type="number" min={1} max={240} value={draft.minutes} onChange={(e) => set({ minutes: e.target.value })} className="h-8 w-16" aria-label="Minutos" /> min
            </label>
          )}
        </div>
        <CorrectionExchange
          draft={{ participantId: me.id, date: today, prompt, text: draft.text, wordCount: words, source: 'free', minutes }}
          allErrors={bundle.writingErrors}
          existingId={savedId}
          disabled={words < 10}
          onCopy={stopTimer}
          onSaved={(id) => {
            setSavedId(id)
            stopTimer()
          }}
        />
        {saved && (
          <button
            className="self-start text-sm underline"
            onClick={() => {
              set({ text: '' })
              setSavedId(undefined)
            }}
          >
            Começar outro texto
          </button>
        )}
        <p className="text-xs text-muted-foreground">Textos livres corrigidos contam na meta de writing da semana (se tiverem o mínimo de palavras da sua meta). Os textos dos blocos do Plano B1 também podem ser corrigidos direto no bloco.</p>
      </Card>

      <div>
        {saved ? (
          <Card className="p-5">
            <h2 className="mb-3 font-semibold">Correção</h2>
            <CorrectionView writing={saved} errors={savedErrors} />
          </Card>
        ) : (
          <Card className="p-5 text-sm text-muted-foreground">
            <h2 className="mb-2 font-semibold text-foreground">Como funciona</h2>
            <ol className="list-decimal space-y-1 pl-5">
              <li>Escolha a tarefa e escreva em até 25 minutos, como na prova (o cronômetro começa quando você digita).</li>
              <li>Clique em <strong>Copiar prompt de correção</strong> e cole na IA que você usa. O cronômetro para aí.</li>
              <li>Copie a resposta dela (um JSON), cole em <strong>Cole aqui a correção</strong> e salve. Aparecem os erros explicados, uma nota estimada e o texto corrigido.</li>
              <li>Os erros vão para <strong>Meus erros</strong>, separados por categoria. A IA avisa quando um erro repete um anterior.</li>
              <li>Em <strong>Meus erros → Treinar</strong> você reescreve cada trecho até acertar 2 vezes seguidas.</li>
              <li>Em <strong>Evolução</strong> você vê, por categoria, se o erro está persistente, melhorando ou superado (3 textos seguidos sem ele).</li>
            </ol>
          </Card>
        )}
      </div>
    </div>
  )
}
