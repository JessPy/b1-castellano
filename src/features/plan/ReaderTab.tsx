import { ExternalLink } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Segmented } from '@/components/ui/misc'
import { useAction } from '@/hooks/useAsync'
import { cn } from '@/lib/utils'
import { B1_TEXTS } from '@/data/b1/texts'
import { B1_WORDS } from '@/data/b1/words'
import type { WeekId } from '@/data/b1/types'
import { CreateCardDialog, LevelButtons, SpeakButton, levelClass, registerBlock, useOwnCards, wordForCard } from './shared'
import type { PlanTabProps } from './TodayTab'
import { levelOf, type PlanState } from './usePlanState'

type Token = { kind: 'word' | 'phrase' | 'plain'; text: string; key?: string; s: number }

const WORD_BY_ID = new Map(B1_WORDS.map((w) => [w.id, w]))

/** Divide o parágrafo em frases e tokens. [[forma|id]] vira uma expressão guiada (chave v:id). */
function tokenize(paragraphs: string[]) {
  const sentences: string[] = []
  const paras: Token[][] = paragraphs.map((p) => {
    const out: Token[] = []
    const ss = p.match(/[^.!?]+[.!?]+["»”)]*\s*|[^.!?]+$/g) ?? [p]
    for (const raw of ss) {
      const s = sentences.push(raw.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1').trim()) - 1
      for (const part of raw.split(/(\[\[[^\]]+\]\])/)) {
        const m = part.match(/^\[\[([^|\]]+)\|([^\]]+)\]\]$/)
        if (m) {
          out.push({ kind: 'phrase', text: m[1], key: `v:${m[2]}`, s })
          continue
        }
        for (const piece of part.split(/(\p{L}+)/u)) {
          if (!piece) continue
          if (/^\p{L}+$/u.test(piece)) out.push({ kind: 'word', text: piece, key: `w:${piece.toLowerCase()}`, s })
          else out.push({ kind: 'plain', text: piece, s })
        }
      }
    }
    return out
  })
  return { sentences, paras }
}

export function ReaderTab(props: PlanTabProps & { weekId: WeekId; onWeek: (w: WeekId) => void }) {
  const { participant, state, update, today, weekId, onWeek } = props
  const text = B1_TEXTS.find((t) => t.week === weekId) ?? B1_TEXTS[0]
  const { sentences, paras } = useMemo(() => tokenize(text.paragraphs), [text])
  const [sel, setSel] = useState<{ key: string; text: string; s: number }>()
  const answers = state.quiz[text.id] ?? {}
  const register = useAction(() => registerBlock(participant, today, { key: `reader-${text.id}`, kind: 'reading', title: `Leitor: ${text.title}`, task: '', minutes: 20 }, 20), 'Leitura registrada (20 min).')

  const tokens = paras.flat().filter((t) => t.key)
  const unique = [...new Set(tokens.map((t) => t.key!))]
  const lvls = unique.map((k) => levelOf(state, k)).filter((l) => l !== 6)
  const known = lvls.filter((l) => l === 5).length
  const learning = lvls.filter((l) => l >= 1 && l <= 4).length
  const fresh = lvls.filter((l) => l === 0).length

  const setLevel = (key: string, v: number) => update((s) => ({ ...s, lv: { ...s.lv, [key]: v } }))
  const finish = () =>
    update((s) => {
      const lv = { ...s.lv }
      for (const k of unique) if (levelOf(s, k) === 0) lv[k] = 5
      return { ...s, lv }
    })

  return (
    <div className="flex flex-col gap-4">
      <Segmented label="Texto" value={weekId} onChange={(v) => { setSel(undefined); onWeek(v) }} options={B1_TEXTS.map((t) => ({ value: t.week as WeekId, label: `S${t.week.slice(1)}. ${t.title}` }))} />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">{text.title}</h2>
          <p className="max-w-2xl text-sm text-muted-foreground">{text.intro}</p>
        </div>
        <div className="flex gap-5 text-sm">
          <Stat n={`${Math.round((known / Math.max(1, lvls.length)) * 100)}%`} label="conhecidas" />
          <Stat n={learning} label="aprendendo" />
          <Stat n={fresh} label="novas" />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        Clique numa palavra:
        {[0, 1, 2, 3, 4].map((l) => (
          <span key={l} className={cn('rounded px-1.5 py-0.5', levelClass(l))}>{l === 0 ? 'nova' : l}</span>
        ))}
        <span className="px-1">conhecida</span>
        <span className="border-b-2 border-brand px-1">expressão guiada</span>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <Card className="p-5 text-[1.05rem] leading-[2.1]">
          {paras.map((p, i) => (
            <p key={i} className="mb-4 last:mb-0">
              {p.map((t, j) =>
                t.kind === 'plain' ? (
                  <span key={j}>{t.text}</span>
                ) : (
                  <button
                    key={j}
                    onClick={() => setSel({ key: t.key!, text: t.text, s: t.s })}
                    className={cn(
                      'rounded-sm px-px transition hover:outline hover:outline-1 hover:outline-foreground/40',
                      levelClass(levelOf(state, t.key!)),
                      t.kind === 'phrase' && 'border-b-2 border-brand',
                      sel?.key === t.key && 'outline outline-2 outline-foreground',
                    )}
                  >
                    {t.text}
                  </button>
                ),
              )}
            </p>
          ))}
        </Card>
        <div className="lg:sticky lg:top-4 lg:self-start">
          {sel ? <WordPanel key={sel.key} sel={sel} {...props} sentence={sentences[sel.s]} setLevel={setLevel} /> : <Card className="p-4 text-sm text-muted-foreground">Clique numa palavra azul ou amarela para ver o significado, marcar o nível e ouvir a frase.</Card>}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" onClick={finish}>Terminei: marcar as azuis restantes como conhecidas</Button>
        <Button variant="ghost" disabled={register.pending} onClick={() => register.run()}>Registrar 20 min de leitura</Button>
        <span className="text-xs text-muted-foreground">Antes de terminar, marque com 1–4 as que você não sabe.</span>
      </div>

      <Card className="p-5">
        <h3 className="mb-3 text-lg font-semibold">Perguntas tipo exame (comprensión lectora)</h3>
        <ol className="flex flex-col gap-4">
          {text.questions.map((q, qi) => {
            const a = answers[qi]
            return (
              <li key={qi} className="text-sm">
                <p className="font-medium">{qi + 1}. {q.q}</p>
                <div className="mt-1 flex flex-col gap-1">
                  {q.opts.map((o, oi) => (
                    <label key={oi} className={cn('flex cursor-pointer items-center gap-2 rounded px-2 py-1', a !== undefined && oi === q.a && 'bg-success/12 text-success', a === oi && oi !== q.a && 'bg-destructive/10 text-destructive')}>
                      <input type="radio" name={`${text.id}-q${qi}`} checked={a === oi} onChange={() => update((s) => ({ ...s, quiz: { ...s.quiz, [text.id]: { ...s.quiz[text.id], [qi]: oi } } }))} />
                      {'abc'[oi]}) {o}
                    </label>
                  ))}
                </div>
                {a !== undefined && <p className="mt-1 text-xs text-muted-foreground">{q.why}</p>}
              </li>
            )
          })}
        </ol>
      </Card>
    </div>
  )
}

function Stat({ n, label }: { n: number | string; label: string }) {
  return (
    <div>
      <p className="text-lg font-semibold tabular">{n}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  )
}

function WordPanel({ sel, sentence, state, setLevel, update, participant, bundle }: PlanTabProps & { sel: { key: string; text: string }; sentence: string; state: PlanState; setLevel: (k: string, v: number) => void }) {
  const guided = sel.key.startsWith('v:') ? WORD_BY_ID.get(sel.key.slice(2)) : undefined
  const bare = sel.key.slice(2)
  const [note, setNote] = useState(state.note[sel.key] ?? '')
  const [cardOpen, setCardOpen] = useState(false)
  const owned = useOwnCards(bundle.vocabulary, participant.id)
  const term = guided?.w ?? bare
  const saveNote = () =>
    update((s) => ({
      ...s,
      note: { ...s.note, [sel.key]: note },
      ctx: { ...s.ctx, [sel.key]: sentence },
      lv: note && levelOf(s, sel.key) === 0 ? { ...s.lv, [sel.key]: 1 } : s.lv,
    }))
  return (
    <Card className="flex flex-col gap-3 p-4 text-sm">
      <div className="flex items-center gap-1">
        <p className="text-lg font-semibold">{guided ? guided.w : sel.text}</p>
        <SpeakButton text={guided ? guided.w : sel.text} />
      </div>
      {guided ? (
        <>
          <p className="text-muted-foreground"><span className="font-serif">{guided.ipa ?? ""}</span>{guided.ipa ? " · " : ""}{guided.cat}</p>
          <p className="font-medium">{guided.pt}</p>
          <p>{guided.uso}</p>
          {guided.alerta && <p className="rounded-lg border-l-4 border-warning bg-warning/10 p-2">⚠️ {guided.alerta.replace(/^⚠️\s*/, '')}</p>}
        </>
      ) : (
        <label className="flex flex-col gap-1">
          <span className="font-medium">Significado (com as suas palavras)</span>
          <Input value={note} onChange={(e) => setNote(e.target.value)} onBlur={saveNote} onKeyDown={(e) => e.key === 'Enter' && saveNote()} placeholder="Escreva e marque o nível" />
          <span className="text-xs text-muted-foreground">Ao salvar um significado, a palavra vai para o nível 1.</span>
        </label>
      )}
      <div className="flex flex-wrap gap-2 text-xs">
        <a className="inline-flex items-center gap-1 underline" href={`https://www.wordreference.com/espt/${encodeURIComponent(term)}`} target="_blank" rel="noreferrer">WordReference ES–PT <ExternalLink className="size-3" /></a>
        <a className="inline-flex items-center gap-1 underline" href={`https://dle.rae.es/${encodeURIComponent(term)}`} target="_blank" rel="noreferrer">RAE <ExternalLink className="size-3" /></a>
      </div>
      <div className="rounded-lg bg-muted/60 p-2">
        <p className="mb-1 flex items-center justify-between text-xs text-muted-foreground">Contexto <SpeakButton text={sentence} /></p>
        <p>{sentence}</p>
      </div>
      <LevelButtons value={levelOf(state, sel.key)} onChange={(v) => setLevel(sel.key, v)} />
      {owned.has(term.trim().toLowerCase()) ? (
        <p className="text-xs text-success">Já está nos seus flashcards.</p>
      ) : (
        <Button size="sm" variant="outline" onClick={() => setCardOpen(true)}>Criar meu cartão</Button>
      )}
      <CreateCardDialog word={guided ? wordForCard(guided) : { term, examples: [sentence] }} participant={participant} open={cardOpen} onOpenChange={setCardOpen} context={sentence} />
    </Card>
  )
}
