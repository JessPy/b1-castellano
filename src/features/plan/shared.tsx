import { Check, Volume2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Field, Input, NativeSelect, Textarea } from '@/components/ui/input'
import { useAction } from '@/hooks/useAsync'
import { activitiesRepo, vocabularyRepo } from '@/repositories'
import { SPEECH_LANG, plainText, speak, speechSupported } from '@/lib/speech'
import { cn } from '@/lib/utils'
import { splitTargets, weekOf } from '@/data/b1/plan'
import type { PlanBlock, PlanWord } from '@/data/b1/types'
import type { ActivityCategory, DateKey, Participant, StudyActivity, VocabularyItem } from '@/types'
import { LEVELS } from './usePlanState'

/** Cores de nível estilo LingQ: azul = nova, amarelo = aprendendo, sem cor = conhecida. */
export function levelClass(level: number): string {
  switch (level) {
    case 0:
      return 'bg-sky-200/70 dark:bg-sky-500/30'
    case 1:
      return 'bg-amber-300/80 dark:bg-amber-500/45'
    case 2:
      return 'bg-amber-200/80 dark:bg-amber-500/30'
    case 3:
      return 'bg-amber-100 dark:bg-amber-500/20'
    case 4:
      return 'bg-amber-50 dark:bg-amber-500/10'
    default:
      return ''
  }
}

export function LevelButtons({ value, onChange, className }: { value: number; onChange: (v: number) => void; className?: string }) {
  return (
    <div role="radiogroup" aria-label="Nível de reconhecimento" className={cn('flex flex-wrap gap-1', className)}>
      {LEVELS.map((l) => (
        <button
          key={l.value}
          role="radio"
          aria-checked={value === l.value}
          onClick={() => onChange(l.value)}
          className={cn(
            'h-7 min-w-7 rounded-md border px-2 text-xs font-medium transition',
            levelClass(l.value),
            l.value === 6 && 'text-muted-foreground',
            value === l.value ? 'border-foreground ring-1 ring-foreground' : 'border-border hover:border-foreground/40',
          )}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}

/** Frase com {alvo} destacado. */
export function Highlight({ text }: { text: string }) {
  return (
    <>
      {splitTargets(text).map((p, i) =>
        p.target ? (
          <mark key={i} className="rounded bg-accent px-0.5 font-medium text-accent-foreground">
            {p.text}
          </mark>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </>
  )
}

export function SpeakButton({ text, lang = 'es', className }: { text: string; lang?: 'es' | 'en'; className?: string }) {
  if (!speechSupported()) return null
  return (
    <Button variant="ghost" size="icon-sm" className={className} aria-label="Ouvir" title="Ouvir (voz do navegador)" onClick={() => void speak(plainText(text), { lang: SPEECH_LANG[lang] })}>
      <Volume2 />
    </Button>
  )
}

// ---------------------------------------------------------------------------
// Registro dos blocos do dia como atividades (pontuam nas metas semanais)

const BLOCK_CATEGORY: Record<PlanBlock['kind'], ActivityCategory> = {
  grammar: 'grammar',
  reading: 'reading',
  review: 'review',
  words: 'vocabulary',
  listening: 'listening',
  speaking: 'speaking',
  writing: 'writing',
  rest: 'review',
}

export const blockSourceId = (participantId: string, date: DateKey, key: string) => `b1:${participantId}:${date}:${key}`

export function blockActivity(activities: StudyActivity[], participantId: string, date: DateKey, block: PlanBlock): StudyActivity | undefined {
  const id = blockSourceId(participantId, date, block.key)
  return activities.find((a) => a.source === 'plan' && a.sourceId === id)
}

/** Speaking conta também se ela gravou no Speaking Studio/Shadowing uma sessão longa nesse dia. */
export function speakingDoneElsewhere(activities: StudyActivity[], participantId: string, date: DateKey, minMinutes: number) {
  return activities.some((a) => a.participantId === participantId && a.date === date && a.category === 'speaking' && a.source !== 'plan' && a.durationMinutes >= minMinutes)
}

/**
 * Registra um bloco do plano. `date` identifica a aula (data original do cronograma);
 * `doneOn` é o dia em que ela foi feita de fato (conta nas metas dessa semana). Aulas são sequenciais:
 * uma aula atrasada feita hoje fica com a data de hoje.
 */
export async function registerBlock(participant: Participant, date: DateKey, block: PlanBlock, minutes: number, extra: { wordCount?: number; notes?: string; description?: string } = {}, doneOn: DateKey = date) {
  const week = weekOf(date)
  await activitiesRepo.upsertFromSource('plan', blockSourceId(participant.id, date, block.key), {
    participantId: participant.id,
    category: BLOCK_CATEGORY[block.kind],
    date: doneOn,
    durationMinutes: Math.max(1, Math.round(minutes)),
    description: extra.description ?? `Plano B1${week ? ` · S${week.n}` : ''}${doneOn !== date ? ` · aula de ${date.slice(8, 10)}/${date.slice(5, 7)}` : ''}: ${block.title}`,
    notes: extra.notes ?? '',
    ...(extra.wordCount != null ? { wordCount: extra.wordCount } : {}),
  })
}

// ---------------------------------------------------------------------------
// CAIZ: o cartão de vocabulário é criado por ela (significado com as próprias palavras).

export function useOwnCards(vocabulary: VocabularyItem[], participantId: string) {
  return useMemo(() => new Set(vocabulary.filter((v) => v.participantId === participantId).map((v) => v.term.trim().toLowerCase())), [vocabulary, participantId])
}

export function CreateCardDialog({ word, participant, open, onOpenChange, context }: { word?: { term: string; examples: string[]; week?: number }; participant: Participant; open: boolean; onOpenChange: (o: boolean) => void; context?: string }) {
  const [translation, setTranslation] = useState('')
  const [exampleIdx, setExampleIdx] = useState('0')
  const [custom, setCustom] = useState('')
  const examples = word?.examples.map(plainText) ?? []
  const save = useAction(
    () =>
      vocabularyRepo.add({
        participantId: participant.id,
        term: word!.term,
        translation,
        example: exampleIdx === 'custom' ? custom : (examples[Number(exampleIdx)] ?? context ?? ''),
        language: participant.language,
        category: word?.week ? `B1 · Semana ${word.week}` : 'B1 · Leitor',
      }),
    'Cartão criado. Ele entra nas revisões da aba Vocabulário.',
  )
  if (!word) return null
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) {
          setTranslation('')
          setCustom('')
          setExampleIdx('0')
        }
        onOpenChange(o)
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Criar meu cartão: {word.term}</DialogTitle>
          <DialogDescription>Pelo Método CAIZ, quem monta o cartão é você: escreva o significado com as suas palavras e escolha a frase que vai no verso.</DialogDescription>
        </DialogHeader>
        <Field label="Significado (com as suas palavras)" htmlFor="cc-tr">
          <Input id="cc-tr" value={translation} onChange={(e) => setTranslation(e.target.value)} placeholder="ex.: ter vontade de, estar a fim de" autoFocus />
        </Field>
        <Field label="Frase de contexto" htmlFor="cc-ex">
          <NativeSelect id="cc-ex" value={exampleIdx} onChange={(e) => setExampleIdx(e.target.value)}>
            {(examples.length ? examples : [context ?? '']).map((e, i) => (
              <option key={i} value={String(i)}>
                {e}
              </option>
            ))}
            <option value="custom">Escrever a minha frase…</option>
          </NativeSelect>
        </Field>
        {exampleIdx === 'custom' && <Textarea value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="Uma frase sua, sobre a sua vida, com a palavra." />}
        <DialogFooter>
          <Button
            disabled={!translation.trim() || save.pending}
            onClick={async () => {
              if (await save.run()) onOpenChange(false)
            }}
          >
            <Check /> Criar cartão
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export const wordForCard = (w: PlanWord) => ({ term: w.w, examples: w.ex.map((e) => e[0]), week: weekOf(w.d)?.n })

/** Gera TSV para importação no Anki (cabeçalho reconhecido pelo Anki 2.1.55+). */
export function cardsTsv(cards: { f: string; b: string; tags: string }[]): string {
  const fmt = (s: string) => s.replace(/\{([^}]+)\}/g, '<b>$1</b>').replace(/\t/g, ' ').replace(/\n/g, '<br>')
  return '#separator:tab\n#html:true\n#tags column:3\n' + cards.map((c) => `${fmt(c.f)}\t${fmt(c.b)}\t${c.tags}`).join('\n') + '\n'
}
