import { Link } from 'react-router'
import { ProgressRing } from '@/components/shared/ProgressRing'
import { Card } from '@/components/ui/card'
import { Badge, Progress } from '@/components/ui/misc'
import type { B1Progress } from './progress'

function Row({ label, value, total, hint, to }: { label: string; value: number; total: number; hint?: string; to?: string }) {
  const body = (
    <>
      <div className="flex items-baseline justify-between gap-2 text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="tabular font-medium">
          {value}/{total}
        </span>
      </div>
      <Progress value={total ? (value / total) * 100 : 0} className="h-1.5" />
      {hint && <p className="mt-0.5 text-[11px] text-muted-foreground">{hint}</p>}
    </>
  )
  return to ? (
    <Link to={to} className="block rounded-md p-1 -m-1 hover:bg-muted/60">
      {body}
    </Link>
  ) : (
    <div>{body}</div>
  )
}

/** Quanto do conteúdo do B1 já foi concluído e como está a escrita. */
export function B1ProgressCard({ progress: p }: { progress: B1Progress }) {
  const pct = Math.round(p.content * 100)
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-semibold">Progresso no B1</h2>
        <Badge variant="brand">{p.phase === 'antes' ? 'Antes do início' : p.phase === 1 ? 'Fase 1 · até a prova' : p.phase === 2 ? 'Fase 2 · completar o B1' : 'Revisão contínua'}</Badge>
      </div>
      <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
        <ProgressRing value={p.content} size={120} stroke={11} color="var(--brand)" label={`${pct}% do conteúdo do B1`}>
          <span className="tabular text-3xl font-semibold tracking-tight">{pct}%</span>
          <span className="text-[11px] text-muted-foreground">do conteúdo</span>
        </ProgressRing>
        <div className="grid flex-1 gap-3">
          <Row label="Gramática dominada" value={p.grammar.done} total={p.grammar.total} hint={p.grammar.hard ? `${p.grammar.hard} marcada(s) como "ainda difícil"` : 'Marque cada aula em Plano B1 → Gramática'} to="/plano?tab=gramatica" />
          <Row label="Vocabulário B1 (nível ✓)" value={p.words.known} total={p.words.total} hint={`${p.words.introduced} já apresentadas · ${p.words.learning} aprendendo · ${p.ownCardsLearned} cartões seus aprendidos`} to="/plano?tab=vocabulario" />
          <Row label="Textos do Leitor" value={p.texts.answered} total={p.texts.total} to="/plano?tab=leitor" />
        </div>
      </div>
      <div className="mt-5 grid gap-3 border-t pt-4 sm:grid-cols-2">
        <Row label="Blocos do plano feitos" value={p.blocks.done} total={p.blocks.due} hint="até hoje" to="/plano?tab=cronograma" />
        <Row
          label="Categorias de erro superadas"
          value={p.writing.overcome}
          total={p.writing.categories}
          hint={`${p.writing.corrected} textos corrigidos · ${p.writing.openErrors} erros pendentes`}
          to="/escrita?tab=evolucao"
        />
      </div>
    </Card>
  )
}
