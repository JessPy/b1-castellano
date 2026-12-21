import { Repeat, Sparkles, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/misc'
import { ERROR_CATEGORIES, highlightSegments } from '@/lib/writing'
import { cn } from '@/lib/utils'
import { writingsRepo } from '@/repositories'
import type { WritingEntry, WritingError } from '@/types'

export function CategoryBadge({ category }: { category: WritingError['category'] }) {
  return <Badge variant="outline">{ERROR_CATEGORIES[category]?.label ?? category}</Badge>
}

/** Resultado da correção: texto com os erros destacados, lista explicada, texto corrigido e comentário. */
export function CorrectionView({ writing, errors, compact }: { writing: WritingEntry; errors: WritingError[]; compact?: boolean }) {
  const [selected, setSelected] = useState<string>()
  const [showCorrected, setShowCorrected] = useState(false)
  const segments = highlightSegments(writing.text, errors)
  const ordered = [...errors].sort((a, b) => writing.text.indexOf(a.original) - writing.text.indexOf(b.original))
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {writing.score != null && <Badge variant={writing.score >= 5 ? 'success' : 'warning'}>Nota estimada {writing.score}/10</Badge>}
        {writing.estimatedLevel && <Badge variant="brand">Nível {writing.estimatedLevel}</Badge>}
        <Badge>{writing.wordCount} palavras</Badge>
        <Badge variant={errors.length ? 'warning' : 'success'}>
          {errors.length} {errors.length === 1 ? 'erro' : 'erros'} · {errors.filter((e) => e.severity === 'grave').length} graves
        </Badge>
        {errors.some((e) => e.repeated) && (
          <Badge variant="destructive">
            <Repeat className="size-3" /> {errors.filter((e) => e.repeated).length} repetidos
          </Badge>
        )}
      </div>

      <div className="rounded-lg border p-3 text-sm leading-7 whitespace-pre-wrap">
        {showCorrected
          ? writing.correctedText
          : segments.map((s, i) =>
              s.error ? (
                <button
                  key={i}
                  onClick={() => setSelected(s.error!.id)}
                  title={`${s.error.correction} — ${s.error.explanation}`}
                  className={cn(
                    'rounded px-0.5 underline decoration-2 underline-offset-4',
                    s.error.severity === 'grave' ? 'bg-destructive/10 decoration-destructive' : 'bg-warning/10 decoration-warning',
                    selected === s.error.id && 'ring-2 ring-foreground',
                  )}
                >
                  {s.text}
                </button>
              ) : (
                <span key={i}>{s.text}</span>
              ),
            )}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => setShowCorrected((v) => !v)}>
          {showCorrected ? 'Ver meu texto com os erros' : 'Ver texto corrigido'}
        </Button>
      </div>

      {ordered.length > 0 && (
        <ol className="flex flex-col gap-2">
          {ordered.map((e) => (
            <li key={e.id} id={`err-${e.id}`} className={cn('rounded-lg border p-3 text-sm', selected === e.id && 'border-foreground/40 bg-muted/50')} onClick={() => setSelected(e.id)}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-destructive line-through">{e.original}</span>
                <span aria-hidden>→</span>
                <span className="font-medium text-success">{e.correction}</span>
              </div>
              <p className="mt-1 text-muted-foreground">{e.explanation}</p>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <CategoryBadge category={e.category} />
                <Badge variant={e.severity === 'grave' ? 'destructive' : 'default'}>{e.severity}</Badge>
                {e.repeated && (
                  <Badge variant="destructive">
                    <Repeat className="size-3" /> repete um erro anterior
                  </Badge>
                )}
                {e.status === 'fixed' && <Badge variant="success">superado no treino</Badge>}
                {!compact && (
                  <Button
                    size="sm"
                    variant="ghost"
                    className="ml-auto h-7 text-xs text-muted-foreground"
                    title="Remover do arquivo (a IA marcou algo que estava certo)"
                    onClick={(ev) => {
                      ev.stopPropagation()
                      void writingsRepo.removeError(e.id).then(() => toast.success('Removido do arquivo de erros.'))
                    }}
                  >
                    <Trash2 className="size-3.5" /> Não era erro
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}

      {(writing.feedback || writing.strengths?.length) && (
        <Card className="bg-muted/40 p-4 text-sm">
          {writing.strengths && writing.strengths.length > 0 && (
            <div className="mb-2">
              <p className="flex items-center gap-1 font-medium">
                <Sparkles className="size-4" /> Pontos fortes
              </p>
              <ul className="mt-1 list-disc pl-5">
                {writing.strengths.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          )}
          {writing.feedback && (
            <p>
              <strong>Comentário:</strong> {writing.feedback}
            </p>
          )}
        </Card>
      )}
    </div>
  )
}
