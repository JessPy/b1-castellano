import { CheckCircle2 } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/misc'
import { DEFAULT_GOALS } from '@/lib/constants'
import { formatShort, formatWeekday } from '@/lib/dates'
import { cn } from '@/lib/utils'
import { B1_PLAN, B1_WEEKS, blocksFor, weekDates, wordsOn, wordsOfWeek } from '@/data/b1/plan'
import { blockActivity, speakingDoneElsewhere } from './shared'
import type { PlanTabProps } from './TodayTab'

export function ScheduleTab({ participant, bundle, today, goTo }: PlanTabProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-4">
          <h3 className="font-semibold">Datas oficiais</h3>
          <ul className="mt-2 flex flex-col gap-1 text-sm">
            <li>
              <strong>{formatShort(B1_PLAN.exam.date)}</strong> · {B1_PLAN.exam.label}
            </li>
            {B1_PLAN.otherDates.map((d) => (
              <li key={d.date}>
                <span className="text-muted-foreground">{formatShort(d.date)}</span> · {d.label}
              </li>
            ))}
          </ul>
          <h3 className="mt-4 font-semibold">Formato da prova escrita</h3>
          <ul className="mt-2 list-disc pl-5 text-sm">
            {B1_PLAN.examFormat.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Card>
        <Card className="p-4">
          <h3 className="font-semibold">Como o plano cumpre as suas metas semanais</h3>
          <table className="mt-2 w-full text-sm">
            <tbody className="divide-y">
              <tr><td className="py-1.5 pr-3 text-muted-foreground">Vocabulário · {DEFAULT_GOALS.vocabularyWords}/sem</td><td>5 palavras por dia (seg–sáb) = 25–30 por semana. Você cria os cartões; contam quando forem aprendidos.</td></tr>
              <tr><td className="py-1.5 pr-3 text-muted-foreground">Speaking · {DEFAULT_GOALS.speakingSessions} × ≥{DEFAULT_GOALS.speakingMinMinutes} min</td><td>Ter: shadowing · Qui: monólogo · Sáb: produção oral</td></tr>
              <tr><td className="py-1.5 pr-3 text-muted-foreground">Listening · {DEFAULT_GOALS.listeningMinutes} min</td><td>15 min seg–sex, 25 no sábado e 30 no domingo = 130 min</td></tr>
              <tr><td className="py-1.5 pr-3 text-muted-foreground">Writing · {DEFAULT_GOALS.writingTexts} × ≥{DEFAULT_GOALS.writingMinWords} palavras</td><td>Ter: diário · Qui: tarefa do exame · Sáb: mensagem</td></tr>
              <tr><td className="py-1.5 pr-3 text-muted-foreground">Retenção · {DEFAULT_GOALS.retentionPercent}%</td><td>Revisões diárias dos seus cartões (aba Vocabulário do app)</td></tr>
            </tbody>
          </table>
          <p className="mt-2 text-xs text-muted-foreground">Valores das metas padrão; se vocês mudaram as metas em Configurações, valem as de vocês.</p>
        </Card>
      </div>

      {B1_WEEKS.map((w) => {
        const current = today >= w.start && today <= w.end
        return (
          <Card key={w.id} className={cn('p-4', current && 'border-foreground/30')}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-semibold">
                Semana {w.n} · {formatShort(w.start)}–{formatShort(w.end)} {current && <Badge variant="brand">semana atual</Badge>}
              </h3>
              <span className="text-xs text-muted-foreground">{wordsOfWeek(w).length} palavras</span>
            </div>
            <p className="mt-1 text-sm">
              <button className="font-medium underline-offset-2 hover:underline" onClick={() => goTo('gramatica', w.id)}>{w.topic}</button>
            </p>
            <p className="text-xs text-muted-foreground">{w.why}</p>
            <ul className="mt-3 divide-y text-sm">
              {weekDates(w).map((d) => {
                const blocks = blocksFor(d)
                const done = blocks.filter((b) => b.kind !== 'rest' && (blockActivity(bundle.activities, participant.id, d, b) || (b.kind === 'speaking' && speakingDoneElsewhere(bundle.activities, participant.id, d, b.min ?? 10))))
                const total = blocks.filter((b) => b.kind !== 'rest').length
                return (
                  <li key={d} className={cn('grid gap-1 py-2 sm:grid-cols-[110px_1fr_auto] sm:items-start sm:gap-3', d === today && 'font-medium')}>
                    <span className="text-muted-foreground">{formatWeekday(d)} {formatShort(d)}</span>
                    <span>
                      {blocks.map((b) => b.title).join(' · ')}
                      {wordsOn(d).length > 0 && <span className="block text-xs text-muted-foreground">{wordsOn(d).map((x) => x.w).join(', ')}</span>}
                    </span>
                    {total > 0 && (
                      <span className={cn('text-xs tabular', done.length === total ? 'text-success' : 'text-muted-foreground')}>
                        {done.length === total && <CheckCircle2 className="mr-1 inline size-3.5" />}
                        {done.length}/{total}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </Card>
        )
      })}

      <Card className="p-4">
        <h3 className="font-semibold">{B1_PLAN.after.title}</h3>
        <ul className="mt-2 list-disc pl-5 text-sm">
          {B1_PLAN.after.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
