import { Download } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Segmented } from '@/components/ui/misc'
import { toCsv } from '@/lib/csv'
import { formatShort } from '@/lib/dates'
import { cn, downloadBlob } from '@/lib/utils'
import { B1_WORDS } from '@/data/b1/words'
import { wordsUntil } from '@/data/b1/plan'
import { LevelButtons, levelClass, useOwnCards } from './shared'
import type { PlanTabProps } from './TodayTab'
import { levelOf } from './usePlanState'

type Filter = 'all' | 'new' | 'learning' | 'hard' | 'known'

const match = (f: Filter, l: number) => (f === 'all' ? l !== 6 : f === 'new' ? l === 0 : f === 'learning' ? l >= 1 && l <= 4 : f === 'hard' ? l === 1 || l === 2 : l === 5)

export function VocabTab({ participant, bundle, state, update, today }: PlanTabProps) {
  const [filter, setFilter] = useState<Filter>('all')
  const [showAll, setShowAll] = useState(false)
  const owned = useOwnCards(bundle.vocabulary, participant.id)
  const guided = showAll ? B1_WORDS : wordsUntil(today)
  const lv = (k: string) => levelOf(state, k)
  const dist = [0, 1, 2, 3, 4, 5].map((l) => guided.filter((w) => lv(`v:${w.id}`) === l).length)
  const mine = Object.keys({ ...state.lv, ...state.note })
    .filter((k) => k.startsWith('w:') && (state.note[k] || (lv(k) >= 1 && lv(k) <= 4)))
    .filter((k) => match(filter, lv(k)))

  const exportCsv = () => {
    const rows = [['palavra', 'significado', 'contexto', 'nivel'], ...guided.map((w) => [w.w, w.pt, w.ex[0][0].replace(/[{}]/g, ''), String(lv(`v:${w.id}`))]), ...mine.map((k) => [k.slice(2), state.note[k] ?? '', state.ctx[k] ?? '', String(lv(k))])]
    downloadBlob(new Blob(['﻿' + toCsv(rows)], { type: 'text/csv;charset=utf-8' }), `vocabulario-b1-${today}.csv`)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          label="Filtro"
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: 'Todas' },
            { value: 'new', label: 'Novas' },
            { value: 'learning', label: 'Aprendendo' },
            { value: 'hard', label: 'Difíceis (1–2)' },
            { value: 'known', label: 'Conhecidas' },
          ]}
        />
        <div className="flex gap-2">
          <Button size="sm" variant="ghost" onClick={() => setShowAll((s) => !s)}>{showAll ? 'Só liberadas até hoje' : 'Ver o plano inteiro'}</Button>
          <Button size="sm" variant="outline" onClick={exportCsv}><Download /> CSV</Button>
        </div>
      </div>
      <div className="flex h-3 overflow-hidden rounded-full bg-muted" aria-label="Distribuição por nível">
        {dist.map((n, l) => n > 0 && <div key={l} className={cn(levelClass(l), l === 5 && 'bg-success/60')} style={{ width: `${(n / Math.max(1, guided.length)) * 100}%` }} title={`Nível ${l}: ${n}`} />)}
      </div>
      <p className="text-xs text-muted-foreground">O CSV é matéria-prima para você montar os seus cartões no Anki (CAIZ: nada de cartões prontos). Os cartões criados com “Criar meu cartão” já ficam nos flashcards do app.</p>

      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left text-xs text-muted-foreground">
            <tr><th className="p-2">Palavra</th><th className="p-2">Significado</th><th className="p-2">Dia</th><th className="p-2">Nível</th></tr>
          </thead>
          <tbody className="divide-y">
            {guided.filter((w) => match(filter, lv(`v:${w.id}`))).map((w) => (
              <tr key={w.id}>
                <td className="p-2 font-medium">{w.w}{owned.has(w.w.toLowerCase()) && <span className="ml-1 text-xs text-success" title="Nos seus flashcards">●</span>}</td>
                <td className="p-2 text-muted-foreground">{w.pt}</td>
                <td className="p-2 text-xs whitespace-nowrap text-muted-foreground">{formatShort(w.d)}</td>
                <td className="p-2"><LevelButtons value={lv(`v:${w.id}`)} onChange={(v) => update((s) => ({ ...s, lv: { ...s.lv, [`v:${w.id}`]: v } }))} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <h3 className="mt-2 font-semibold">Minhas palavras do Leitor</h3>
      {mine.length === 0 ? (
        <p className="text-sm text-muted-foreground">Quando você der um significado ou marcar 1–4 numa palavra solta no Leitor, ela aparece aqui.</p>
      ) : (
        <Card className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <tbody className="divide-y">
              {mine.map((k) => (
                <tr key={k}>
                  <td className="p-2 font-medium">{k.slice(2)}</td>
                  <td className="p-2 text-muted-foreground">{state.note[k]}</td>
                  <td className="p-2 text-xs text-muted-foreground">{state.ctx[k]}</td>
                  <td className="p-2"><LevelButtons value={lv(k)} onChange={(v) => update((s) => ({ ...s, lv: { ...s.lv, [k]: v } }))} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  )
}
