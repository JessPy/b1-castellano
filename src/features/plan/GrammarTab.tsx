import { CheckCircle2, Download, Eye, EyeOff, TriangleAlert } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { NativeSelect } from '@/components/ui/input'
import { Badge } from '@/components/ui/misc'
import { formatShort, todayKey } from '@/lib/dates'
import { downloadBlob } from '@/lib/utils'
import { B1_GRAMMAR } from '@/data/b1/grammar'
import { B1_WEEKS, weekById } from '@/data/b1/plan'
import type { WeekId } from '@/data/b1/types'
import { cardsTsv, Highlight } from './shared'
import type { PlanState } from './usePlanState'

const FORMAT_LABEL: Record<string, string> = {
  escolha: 'Escolha entre opções',
  correcao: 'Correção de erro',
  lacuna: 'Completar lacunas',
  traducao: 'Tradução contextualizada',
  situacao: 'Contexto situacional',
}

export function GrammarTab({ weekId, onWeek, state, update }: { weekId: WeekId; onWeek: (w: WeekId) => void; state: PlanState; update: (fn: (s: PlanState) => PlanState) => Promise<void> }) {
  const lesson = B1_GRAMMAR[weekId]
  const week = weekById(weekId)!
  const [shown, setShown] = useState<Record<number, boolean>>({})
  const [showAll, setShowAll] = useState(false)

  const download = (ids: WeekId[]) => {
    const cards = ids.flatMap((id) => B1_GRAMMAR[id].cards.map((c) => ({ f: c.f, b: c.b, tags: `espanol_b1 ${id} ${c.type}` })))
    downloadBlob(new Blob([cardsTsv(cards)], { type: 'text/plain;charset=utf-8' }), ids.length === 1 ? `anki-gramatica-${ids[0]}.txt` : 'anki-gramatica-b1.txt')
  }

  const status = state.lessons[weekId]?.status
  const setStatus = (s: 'done' | 'hard' | undefined) =>
    update((st) => {
      const lessons = { ...st.lessons }
      if (s) lessons[weekId] = { status: s, at: todayKey() }
      else delete lessons[weekId]
      return { ...st, lessons }
    })

  return (
    <div className="flex flex-col gap-4">
      <NativeSelect
        aria-label="Aula"
        value={weekId}
        className="max-w-xl"
        onChange={(e) => {
          setShown({})
          onWeek(e.target.value as WeekId)
        }}
      >
        {[1, 2].map((phase) => (
          <optgroup key={phase} label={phase === 1 ? 'Fase 1 · até a prova escrita' : 'Fase 2 · completar o B1'}>
            {B1_WEEKS.filter((w) => w.phase === phase).map((w) => (
              <option key={w.id} value={w.id}>
                {state.lessons[w.id]?.status === 'done' ? '✓ ' : state.lessons[w.id]?.status === 'hard' ? '⚠ ' : ''}
                {w.n}. {B1_GRAMMAR[w.id].short}
              </option>
            ))}
          </optgroup>
        ))}
      </NativeSelect>
      <Card className="p-5">
        <p className="text-xs text-muted-foreground">
          Semana {week.n} · {formatShort(week.start)}–{formatShort(week.end)}
        </p>
        <h2 className="text-xl font-semibold">{lesson.title}</h2>
        {/* Conteúdo fixo do próprio app (não vem de usuário). */}
        <div className="lesson mt-3" dangerouslySetInnerHTML={{ __html: lesson.html }} />
        <div className="mt-5 rounded-lg bg-muted/60 p-3 text-sm">
          <strong>Tarefa escrita da semana (formato do exame):</strong> {week.writing}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t pt-4">
          <span className="text-sm font-medium">Como está esta aula?</span>
          <Button size="sm" variant={status === 'done' ? 'default' : 'outline'} onClick={() => setStatus(status === 'done' ? undefined : 'done')}>
            <CheckCircle2 /> Estudei e domino
          </Button>
          <Button size="sm" variant={status === 'hard' ? 'default' : 'outline'} onClick={() => setStatus(status === 'hard' ? undefined : 'hard')}>
            <TriangleAlert /> Ainda difícil
          </Button>
          {state.lessons[weekId] && <span className="text-xs text-muted-foreground">marcado em {formatShort(state.lessons[weekId].at)}</span>}
        </div>
      </Card>

      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-semibold">Flashcards para o Anki <Badge>{lesson.cards.length}</Badge></h3>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={() => setShowAll((s) => !s)}>
              {showAll ? <EyeOff /> : <Eye />} {showAll ? 'Esconder versos' : 'Mostrar versos'}
            </Button>
            <Button size="sm" onClick={() => download([weekId])}>
              <Download /> Baixar desta aula
            </Button>
            <Button size="sm" variant="outline" onClick={() => download(B1_WEEKS.map((w) => w.id))}>
              <Download /> Todas as aulas
            </Button>
          </div>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{lesson.cardFormats}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          No Anki: Arquivo → Importar → escolha o .txt, tipo de nota <strong>Básico</strong> (não use “Básico e invertido”: o efeito teste vem de produzir a resposta). As etiquetas trazem a semana e o formato. Estes cartões ficam fora dos flashcards do app para não contar gramática como “palavras aprendidas”.
        </p>
        <ol className="mt-4 grid gap-3 md:grid-cols-2">
          {lesson.cards.map((c, i) => {
            const open = showAll || shown[i]
            return (
              <li key={i} className="flex flex-col gap-2 rounded-xl border p-3 text-sm">
                <Badge variant="outline" className="self-start">{FORMAT_LABEL[c.type] ?? c.type}</Badge>
                <p className="whitespace-pre-line"><Highlight text={c.f} /></p>
                <button className="self-start text-xs font-medium text-brand" onClick={() => setShown((s) => ({ ...s, [i]: !s[i] }))}>
                  {open ? 'Esconder resposta' : 'Ver resposta'}
                </button>
                {open && <p className="border-t pt-2 whitespace-pre-line"><Highlight text={c.b} /></p>}
              </li>
            )
          })}
        </ol>
      </Card>
    </div>
  )
}
