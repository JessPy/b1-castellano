import { History, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { EmptyState } from '@/components/shared/Page'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ConfirmDialog } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/misc'
import { useAction } from '@/hooks/useAsync'
import { formatShort } from '@/lib/dates'
import { writingsRepo } from '@/repositories'
import type { WritingEntry } from '@/types'
import { CorrectionView } from './CorrectionView'
import type { WritingTabProps } from './WritingPage'

export function HistoryTab({ bundle }: WritingTabProps) {
  const [openId, setOpenId] = useState<string>()
  const [deleting, setDeleting] = useState<WritingEntry>()
  const remove = useAction((id: string) => writingsRepo.remove(id), 'Texto excluído.')
  const list = [...bundle.writings].sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt))
  if (!list.length) return <EmptyState icon={History} title="Nenhum texto ainda" description="Os textos corrigidos (da página Escrita e dos blocos do Plano B1) aparecem aqui." />
  return (
    <div className="flex flex-col gap-2">
      {list.map((w) => {
        const errs = bundle.writingErrors.filter((e) => e.writingId === w.id)
        const open = openId === w.id
        return (
          <Card key={w.id} className="p-4">
            <button className="flex w-full flex-wrap items-center gap-2 text-left" onClick={() => setOpenId(open ? undefined : w.id)} aria-expanded={open}>
              <span className="text-sm text-muted-foreground">{formatShort(w.date)}</span>
              <span className="min-w-0 flex-1 truncate font-medium">{w.prompt || 'Texto livre'}</span>
              <Badge>{w.source === 'plan' ? 'Plano B1' : 'Escrita'}</Badge>
              <Badge>{w.wordCount} palavras</Badge>
              <Badge variant={errs.length ? 'warning' : 'success'}>{errs.length} erros</Badge>
              {w.score != null && <Badge variant={w.score >= 5 ? 'success' : 'warning'}>{w.score}/10</Badge>}
            </button>
            {open && (
              <div className="mt-4 flex flex-col gap-3">
                <CorrectionView writing={w} errors={errs} />
                <Button variant="ghost" size="sm" className="self-end text-destructive" onClick={() => setDeleting(w)}>
                  <Trash2 /> Excluir texto
                </Button>
              </div>
            )}
          </Card>
        )
      })}
      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(o) => !o && setDeleting(undefined)}
        title="Excluir este texto?"
        description="Os erros arquivados dele também são apagados. Se for um texto livre, a atividade de writing dele sai da pontuação."
        confirmLabel="Excluir"
        destructive
        onConfirm={async () => {
          if (deleting) await remove.run(deleting.id)
        }}
      />
    </div>
  )
}
