import { BookX, CheckCircle2, Dumbbell, Repeat, RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { EmptyState } from '@/components/shared/Page'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input, NativeSelect } from '@/components/ui/input'
import { Badge, Progress, Segmented } from '@/components/ui/misc'
import { formatShort } from '@/lib/dates'
import { ERROR_CATEGORIES, ERROR_CATEGORY_KEYS, PRACTICE_STREAK_TO_FIX, isCorrectAnswer, pickPracticeErrors } from '@/lib/writing'
import { writingsRepo } from '@/repositories'
import type { ErrorCategory, WritingError } from '@/types'
import { CategoryBadge } from './CorrectionView'
import type { WritingTabProps } from './WritingPage'

type StatusFilter = 'open' | 'fixed' | 'all'

/** Arquivo de erros: filtrar, treinar e marcar como superado. */
export function ErrorsTab({ bundle }: WritingTabProps) {
  const [status, setStatus] = useState<StatusFilter>('open')
  const [category, setCategory] = useState<ErrorCategory | 'all'>('all')
  const [practice, setPractice] = useState<WritingError[]>()
  const errors = bundle.writingErrors
  const writingById = useMemo(() => new Map(bundle.writings.map((w) => [w.id, w])), [bundle.writings])
  const list = errors
    .filter((e) => (status === 'all' || e.status === status) && (category === 'all' || e.category === category))
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt))
  const open = errors.filter((e) => e.status === 'open')
  const startPractice = (cat?: ErrorCategory) => setPractice(pickPracticeErrors(cat ? open.filter((e) => e.category === cat) : open, 10))

  if (!errors.length)
    return <EmptyState icon={BookX} title="Nenhum erro arquivado ainda" description="Corrija um texto na aba Escrever: cada erro encontrado aparece aqui para você treinar." />

  return (
    <div className="flex flex-col gap-4">
      <Card className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium">
            {open.length} {open.length === 1 ? 'erro pendente' : 'erros pendentes'} · {errors.length - open.length} superados no treino
          </p>
          <p className="text-sm text-muted-foreground">Reescreva o trecho certo {PRACTICE_STREAK_TO_FIX} vezes seguidas para o erro sair dos pendentes.</p>
        </div>
        <Button onClick={() => startPractice(category === 'all' ? undefined : category)} disabled={!open.length}>
          <Dumbbell /> Treinar {category === 'all' ? '10 erros' : ERROR_CATEGORIES[category].label.toLowerCase()}
        </Button>
      </Card>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <Segmented
          label="Situação"
          value={status}
          onChange={setStatus}
          options={[
            { value: 'open', label: 'Pendentes' },
            { value: 'fixed', label: 'Superados' },
            { value: 'all', label: 'Todos' },
          ]}
        />
        <NativeSelect value={category} onChange={(e) => setCategory(e.target.value as ErrorCategory | 'all')} aria-label="Categoria" className="sm:w-64">
          <option value="all">Todas as categorias</option>
          {ERROR_CATEGORY_KEYS.filter((k) => errors.some((e) => e.category === k)).map((k) => (
            <option key={k} value={k}>
              {ERROR_CATEGORIES[k].label} ({errors.filter((e) => e.category === k && (status === 'all' || e.status === status)).length})
            </option>
          ))}
        </NativeSelect>
      </div>

      {list.length === 0 ? (
        <p className="text-sm text-muted-foreground">Nada aqui com esses filtros.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {list.map((e) => (
            <li key={e.id}>
              <Card className="p-3 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-destructive line-through">{e.original}</span>
                  <span aria-hidden>→</span>
                  <span className="font-medium text-success">{e.correction}</span>
                </div>
                <p className="mt-1 text-muted-foreground">{e.explanation}</p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                  <CategoryBadge category={e.category} />
                  <Badge variant={e.severity === 'grave' ? 'destructive' : 'default'}>{e.severity}</Badge>
                  {e.repeated && (
                    <Badge variant="destructive">
                      <Repeat className="size-3" /> repetido
                    </Badge>
                  )}
                  <span>
                    {formatShort(e.date)} · {writingById.get(e.writingId)?.prompt.slice(0, 50) || 'texto livre'}
                  </span>
                  {e.attempts > 0 && <span>· {e.attempts} tentativas</span>}
                  <span className="ml-auto flex gap-1">
                    {e.status === 'open' ? (
                      <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => writingsRepo.setStatus(e.id, 'fixed')}>
                        <CheckCircle2 className="size-3.5" /> Já domino
                      </Button>
                    ) : (
                      <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => writingsRepo.setStatus(e.id, 'open')}>
                        <RotateCcw className="size-3.5" /> Voltar para pendentes
                      </Button>
                    )}
                  </span>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <PracticeDialog items={practice} onClose={() => setPractice(undefined)} />
    </div>
  )
}

/** Treino: mostra o trecho com erro e pede a versão correta. */
function PracticeDialog({ items, onClose }: { items?: WritingError[]; onClose: () => void }) {
  const [i, setI] = useState(0)
  const [answer, setAnswer] = useState('')
  const [result, setResult] = useState<'ok' | 'bad'>()
  const [score, setScore] = useState(0)
  const reset = () => {
    setI(0)
    setAnswer('')
    setResult(undefined)
    setScore(0)
  }
  const item = items?.[i]
  const done = items && i >= items.length

  const check = async () => {
    if (!item || result) return
    const ok = isCorrectAnswer(answer, item.correction)
    setResult(ok ? 'ok' : 'bad')
    if (ok) setScore((s) => s + 1)
    await writingsRepo.practice(item.id, ok)
  }
  const next = () => {
    setI((x) => x + 1)
    setAnswer('')
    setResult(undefined)
  }

  return (
    <Dialog
      open={Boolean(items)}
      onOpenChange={(o) => {
        if (!o) {
          reset()
          onClose()
        }
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Treinar meus erros</DialogTitle>
          <DialogDescription>Reescreva o trecho sem o erro. Acentos contam; maiúsculas e ponto final, não.</DialogDescription>
        </DialogHeader>
        {items && items.length > 0 && <Progress value={(Math.min(i, items.length) / items.length) * 100} className="h-1.5" />}
        {done ? (
          <div className="flex flex-col gap-3 text-sm">
            <p className="text-lg font-semibold">
              {score} de {items.length} certos
            </p>
            <p className="text-muted-foreground">Os que você errou continuam pendentes e voltam no próximo treino.</p>
            <Button onClick={reset}>Treinar de novo</Button>
          </div>
        ) : item ? (
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-center gap-2">
              <CategoryBadge category={item.category} />
              <span className="text-xs text-muted-foreground">
                {i + 1} de {items!.length} · sequência {item.correctStreak}/{PRACTICE_STREAK_TO_FIX}
              </span>
            </div>
            <p className="rounded-lg bg-muted/60 p-3 text-base">“{item.original}”</p>
            <Input
              autoFocus
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') void (result ? next() : check())
              }}
              placeholder="Escreva o trecho corrigido"
              aria-label="Trecho corrigido"
              disabled={Boolean(result)}
            />
            {result === 'ok' && <p className="font-medium text-success">✓ ¡Muy bien! {item.correction}</p>}
            {result === 'bad' && (
              <div>
                <p className="text-destructive">
                  ✗ Correto: <strong>{item.correction}</strong>
                </p>
                <p className="mt-1 text-muted-foreground">{item.explanation}</p>
              </div>
            )}
            <div className="flex justify-end gap-2">
              {!result ? (
                <Button onClick={check} disabled={!answer.trim()}>
                  Conferir
                </Button>
              ) : (
                <Button onClick={next}>Próximo</Button>
              )}
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Nenhum erro pendente para treinar. 🎉</p>
        )}
      </DialogContent>
    </Dialog>
  )
}
