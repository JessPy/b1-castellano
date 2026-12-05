import { ChartLine } from 'lucide-react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ChartCard, ChartTooltip, axisProps, gridProps } from '@/components/charts/ChartKit'
import { EmptyState, StatTile } from '@/components/shared/Page'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/misc'
import { formatShort } from '@/lib/dates'
import { CATEGORY_STATUS, CLEAN_TEXTS_TO_OVERCOME, ERROR_CATEGORIES, categoryProgress, per100, writingSeries } from '@/lib/writing'
import type { WritingTabProps } from './WritingPage'

/** Evolução: erros por 100 palavras ao longo dos textos e situação de cada categoria de erro. */
export function ProgressTab({ bundle }: WritingTabProps) {
  const series = writingSeries(bundle.writings, bundle.writingErrors)
  const cats = categoryProgress(bundle.writings, bundle.writingErrors)
  if (!series.length) return <EmptyState icon={ChartLine} title="Ainda sem textos corrigidos" description="A evolução aparece depois do primeiro texto corrigido pela IA." />

  const recent = series.slice(-3)
  const previous = series.slice(-6, -3)
  const rate = (pts: typeof series) => per100(pts.reduce((s, p) => s + p.errors, 0), pts.reduce((s, p) => s + p.words, 0))
  const scores = series.filter((p) => p.score != null)
  const rows = series.map((p, i) => ({ key: p.id, label: `${i + 1} · ${formatShort(p.date)}`, per100: p.per100, score: p.score ?? null }))

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatTile label="Textos corrigidos" value={series.length} />
        <StatTile label="Erros / 100 palavras" value={rate(recent)} hint={previous.length ? `antes: ${rate(previous)} (3 textos anteriores)` : 'últimos 3 textos'} />
        <StatTile label="Nota média recente" value={scores.length ? (scores.slice(-3).reduce((s, p) => s + p.score!, 0) / Math.min(3, scores.length)).toFixed(1) : '—'} hint="de 0 a 10 · aprovação: 5" />
        <StatTile label="Categorias superadas" value={`${cats.filter((c) => c.status === 'superado').length}/${cats.length}`} hint={`${CLEAN_TEXTS_TO_OVERCOME} textos seguidos sem o erro`} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Erros por 100 palavras" description="Quanto menor, melhor. Um ponto por texto corrigido.">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={rows} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="label" {...axisProps} minTickGap={16} />
              <YAxis {...axisProps} width={44} domain={[0, 'auto']} />
              <Tooltip content={<ChartTooltip />} />
              <Line type="monotone" dataKey="per100" name="Erros/100 palavras" stroke="var(--brand)" strokeWidth={2} dot={{ r: 3, fill: 'var(--brand)', stroke: 'var(--card)', strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Nota estimada" description="Critério da tarefa escrita do B1 (0 a 10)">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={rows} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="label" {...axisProps} minTickGap={16} />
              <YAxis {...axisProps} width={44} domain={[0, 10]} />
              <Tooltip content={<ChartTooltip />} />
              <Line type="monotone" dataKey="score" name="Nota" stroke="var(--success)" strokeWidth={2} connectNulls dot={{ r: 3, fill: 'var(--success)', stroke: 'var(--card)', strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-muted-foreground">
              <th className="p-3 font-medium">Categoria</th>
              <th className="p-3 font-medium">Situação</th>
              <th className="p-3 text-right font-medium">Total</th>
              <th className="p-3 text-right font-medium">Pendentes</th>
              <th className="p-3 text-right font-medium">/100 palavras (recente × antes)</th>
              <th className="p-3 text-right font-medium">Últimos 3 textos</th>
              <th className="p-3 text-right font-medium">Última vez</th>
            </tr>
          </thead>
          <tbody className="tabular">
            {cats.map((c) => (
              <tr key={c.category} className="border-b last:border-0">
                <td className="p-3">
                  <span className="font-medium">{ERROR_CATEGORIES[c.category].label}</span>
                  {ERROR_CATEGORIES[c.category].hint && <span className="block text-xs text-muted-foreground">{ERROR_CATEGORIES[c.category].hint}</span>}
                </td>
                <td className="p-3">
                  <Badge variant={CATEGORY_STATUS[c.status].variant}>{CATEGORY_STATUS[c.status].label}</Badge>
                </td>
                <td className="p-3 text-right">{c.total}</td>
                <td className="p-3 text-right">{c.open}</td>
                <td className="p-3 text-right">
                  {c.recentRate} × {previous.length ? c.previousRate : '—'}
                </td>
                <td className="p-3 text-right">{c.recentTexts}/3</td>
                <td className="p-3 text-right text-muted-foreground">
                  {c.lastSeen ? formatShort(c.lastSeen) : '—'}
                  {c.textsSinceLast > 0 && <span className="block text-xs">há {c.textsSinceLast} {c.textsSinceLast === 1 ? 'texto' : 'textos'}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <p className="text-xs text-muted-foreground">
        <strong>Persistente</strong>: apareceu em 2 ou 3 dos últimos 3 textos sem melhorar. <strong>Melhorando</strong>: a taxa por 100 palavras caiu em relação aos 3 textos anteriores. <strong>Superado</strong>: {CLEAN_TEXTS_TO_OVERCOME} textos seguidos sem esse erro.
      </p>
    </div>
  )
}
