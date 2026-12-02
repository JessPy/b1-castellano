import { ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Field, Input, NativeSelect } from '@/components/ui/input'
import { Badge, Progress } from '@/components/ui/misc'
import { useAction } from '@/hooks/useAsync'
import { activitiesRepo } from '@/repositories'
import { endOfWeek, startOfWeek } from '@/lib/dates'
import { goalForWeek } from '@/lib/scoring'
import { B1_PODCASTS } from '@/data/b1/plan'
import type { PlanTabProps } from './TodayTab'

export function ListeningTab({ participant, bundle, today }: PlanTabProps) {
  const ws = startOfWeek(today)
  const goal = goalForWeek(bundle.goals.filter((g) => g.participantId === participant.id), ws)
  const minutes = bundle.activities.filter((a) => a.participantId === participant.id && a.category === 'listening' && a.date >= ws && a.date <= endOfWeek(ws)).reduce((s, a) => s + a.durationMinutes, 0)
  const [podcast, setPodcast] = useState(B1_PODCASTS[0].name)
  const [mins, setMins] = useState('15')
  const add = useAction(
    () => activitiesRepo.add({ participantId: participant.id, category: 'listening', date: today, durationMinutes: Number(mins), description: `Podcast: ${podcast}`, notes: '' }),
    'Escuta registrada.',
  )

  return (
    <div className="flex flex-col gap-4">
      <Card className="flex flex-col gap-3 p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Listening desta semana</span>
          <span className="tabular">{minutes} / {goal.listeningMinutes} min</span>
        </div>
        <Progress value={(minutes / Math.max(1, goal.listeningMinutes)) * 100} />
        <div className="grid gap-2 sm:grid-cols-[1fr_100px_auto] sm:items-end">
          <Field label="O que você ouviu" htmlFor="ls-p">
            <NativeSelect id="ls-p" value={podcast} onChange={(e) => setPodcast(e.target.value)}>
              {B1_PODCASTS.map((p) => (
                <option key={p.name}>{p.name}</option>
              ))}
              <option>Áudios da prova (Drive: EJEMPLOS EXAMEN)</option>
              <option>Outro (série, música, vídeo)</option>
            </NativeSelect>
          </Field>
          <Field label="Minutos" htmlFor="ls-m">
            <Input id="ls-m" type="number" min={1} value={mins} onChange={(e) => setMins(e.target.value)} />
          </Field>
          <Button disabled={add.pending || !(Number(mins) >= 1)} onClick={() => add.run()}>Registrar</Button>
        </div>
        <p className="text-xs text-muted-foreground">Se você já registrou o bloco “Escuta” na aba Hoje, não registre de novo os mesmos minutos.</p>
      </Card>

      <Card className="p-4 text-sm">
        <h3 className="font-semibold">Como ouvir (15 min por dia)</h3>
        <ol className="mt-2 list-decimal pl-5">
          <li>Ouça 5–7 min sem pausar, só para entender a ideia geral (como na prova).</li>
          <li>Ouça de novo com a transcrição; anote 2–3 expressões no Leitor/caderno, sempre com a frase.</li>
          <li>Escolha 1 frase e faça shadowing (Speaking Studio → Shadowing): ouvir, repetir e comparar.</li>
        </ol>
      </Card>

      <div className="grid gap-3 md:grid-cols-2">
        {B1_PODCASTS.map((p) => (
          <Card key={p.name} className="flex flex-col gap-2 p-4 text-sm">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold">{p.name}</h3>
              <Badge variant="brand">{p.level}</Badge>
              {p.unverified && <Badge variant="warning">confirmar se ainda publica</Badge>}
            </div>
            <p className="text-xs text-muted-foreground">{p.accent} · {p.format}</p>
            <p>{p.why}</p>
            <a href={p.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 self-start text-xs font-medium underline">
              Abrir <ExternalLink className="size-3" />
            </a>
          </Card>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">Ordem sugerida: comece pelo Unlimited Spanish; quando entender ~80% sem transcrição, passe para Notes in Spanish (Intermediate) e depois Español con Juan.</p>
    </div>
  )
}
