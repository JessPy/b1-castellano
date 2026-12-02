import { CheckCircle2, Circle, Headphones, Mic, Play, Repeat, Save, Square, Trash2, Upload } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'sonner'
import { Waveform } from '@/components/shared/Waveform'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Field, NativeSelect, Textarea } from '@/components/ui/input'
import { Badge, Segmented, Slider } from '@/components/ui/misc'
import { useAction } from '@/hooks/useAsync'
import { recorderSupport, useRecorder } from '@/hooks/useRecorder'
import { useToday } from '@/hooks/useToday'
import { audioMimeType } from '@/lib/audio'
import { formatSeconds } from '@/lib/dates'
import { SPEECH_LANG, loadVoices, plainText, speak, speechSupported, stopSpeaking } from '@/lib/speech'
import { uid } from '@/lib/utils'
import { activitiesRepo, recordingsRepo } from '@/repositories'
import { B1_TEXTS } from '@/data/b1/texts'
import { weekOf, wordsOfWeek } from '@/data/b1/plan'
import type { AudioRecording, Participant } from '@/types'

type ModelKind = 'voice' | 'file' | 'library'
interface Take {
  id: string
  blob: Blob
  seconds: number
  text: string
  score?: number
}

function playBlob(blob: Blob, audioRef: { current: HTMLAudioElement | null }): Promise<void> {
  return new Promise((resolve) => {
    audioRef.current?.pause()
    const url = URL.createObjectURL(blob)
    const a = new Audio(url)
    audioRef.current = a
    const done = () => {
      URL.revokeObjectURL(url)
      resolve()
    }
    a.onended = done
    a.onerror = done
    a.play().catch(done)
  })
}

/** Frases para shadowing: exemplos das palavras e frases do texto da semana atual do Plano B1. */
function planSentences(today: string): string[] {
  const week = weekOf(today)
  if (!week) return []
  const fromWords = wordsOfWeek(week).filter((w) => w.d <= today).map((w) => plainText(w.ex[0][0]))
  const text = B1_TEXTS.find((t) => t.week === week.id)
  const fromText = text ? text.paragraphs.flatMap((p) => plainText(p).match(/[^.!?]+[.!?]+/g) ?? []).map((s) => s.trim()).filter((s) => s.split(' ').length >= 6 && s.split(' ').length <= 22) : []
  return [...fromWords, ...fromText]
}

/**
 * Shadowing: ouvir um áudio modelo, gravar a mesma frase e comparar (ouvir A/B e ver as ondas na mesma escala).
 * O modelo pode ser a voz do navegador, um arquivo (ex.: trecho de podcast) ou uma gravação da biblioteca.
 */
export function ShadowingPanel({ participant, recordings }: { participant: Participant; recordings: AudioRecording[] }) {
  const today = useToday()
  const lang = SPEECH_LANG[participant.language]
  const suggestions = useMemo(() => (participant.language === 'es' ? planSentences(today) : []), [participant.language, today])
  const [text, setText] = useState(suggestions[0] ?? '')
  const [modelKind, setModelKind] = useState<ModelKind>(speechSupported() ? 'voice' : 'file')
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [voiceName, setVoiceName] = useState('')
  const [rate, setRate] = useState(0.9)
  const [modelBlob, setModelBlob] = useState<Blob>()
  const [libraryId, setLibraryId] = useState('')
  const [takes, setTakes] = useState<Take[]>([])
  const [selected, setSelected] = useState<string>()
  const [durations, setDurations] = useState<Record<string, number>>({})
  const [startedAt, setStartedAt] = useState<number>()
  const [now, setNow] = useState(Date.now())
  const [sessionId] = useState(uid)
  const [phrasesDone, setPhrasesDone] = useState<Set<string>>(new Set())
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const rec = useRecorder()
  const support = recorderSupport()

  useEffect(() => {
    void loadVoices(lang).then((v) => {
      setVoices(v)
      setVoiceName((cur) => cur || v[0]?.name || '')
    })
  }, [lang])
  useEffect(() => {
    if (!startedAt) return
    const id = window.setInterval(() => setNow(Date.now()), 5000)
    return () => window.clearInterval(id)
  }, [startedAt])
  useEffect(() => () => stopSpeaking(), [])
  useEffect(() => {
    if (modelKind !== 'library' || !libraryId) return
    void recordingsRepo.getBlob(libraryId).then(setModelBlob)
  }, [modelKind, libraryId])
  // gravação finalizada → nova tentativa
  useEffect(() => {
    if (rec.status === 'stopped' && rec.blob) {
      const take: Take = { id: uid(), blob: rec.blob, seconds: rec.elapsed, text }
      setTakes((t) => [take, ...t])
      setSelected(take.id)
      setPhrasesDone((s) => new Set(s).add(text))
      rec.reset()
    }
  }, [rec.status, rec.blob]) // eslint-disable-line react-hooks/exhaustive-deps

  const touch = () => setStartedAt((s) => s ?? Date.now())
  const voice = voices.find((v) => v.name === voiceName)
  const hasModel = modelKind === 'voice' ? Boolean(text.trim()) && speechSupported() : Boolean(modelBlob)
  const playModel = async () => {
    touch()
    if (modelKind === 'voice') await speak(text, { lang, rate, voice })
    else if (modelBlob) await playBlob(modelBlob, audioRef)
  }
  const take = takes.find((t) => t.id === selected)
  const playTake = (t: Take) => playBlob(t.blob, audioRef)
  const ab = async () => {
    if (!take) return
    await playModel()
    await new Promise((r) => setTimeout(r, 400))
    await playTake(take)
  }

  const minutes = startedAt ? Math.max(0, Math.round((now - startedAt) / 60000)) : 0
  const finish = useAction(async () => {
    await activitiesRepo.upsertFromSource('shadowing', sessionId, {
      participantId: participant.id,
      category: 'speaking',
      date: today,
      durationMinutes: Math.max(1, minutes),
      description: `Shadowing: ${phrasesDone.size} frases, ${takes.length} gravações`,
      notes: [...phrasesDone].join('\n'),
    })
  }, 'Sessão de shadowing registrada em Speaking.')
  const saveTake = useAction(async (t: Take) => {
    await recordingsRepo.save(
      { participantId: participant.id, language: participant.language, date: today, durationSeconds: Math.round(t.seconds), title: `Shadowing: ${t.text.slice(0, 50)}`, topic: 'Shadowing', notes: t.text },
      t.blob,
      { registerAsSpeaking: false },
    )
  }, 'Gravação salva na Biblioteca (sem pontuar de novo).')

  const maxDur = Math.max(durations.model ?? 0, take ? (durations[take.id] ?? take.seconds) : 0)

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
      <div className="flex flex-col gap-4">
        <Card className="flex flex-col gap-3 p-4">
          <h3 className="flex items-center gap-2 font-semibold"><Headphones className="size-4" /> 1. Áudio modelo</h3>
          <Segmented
            label="Origem do modelo"
            value={modelKind}
            onChange={(v) => {
              setModelKind(v)
              setModelBlob(undefined)
              setDurations((d) => ({ ...d, model: 0 }))
            }}
            options={[
              ...(speechSupported() ? [{ value: 'voice' as const, label: 'Voz do navegador' }] : []),
              { value: 'file' as const, label: 'Arquivo (podcast, aula)' },
              { value: 'library' as const, label: 'Da Biblioteca' },
            ]}
          />
          {suggestions.length > 0 && (
            <Field label="Frases da semana (Plano B1)" htmlFor="sh-sug">
              <NativeSelect id="sh-sug" value={suggestions.includes(text) ? text : ''} onChange={(e) => e.target.value && setText(e.target.value)}>
                <option value="">Escolha uma frase…</option>
                {suggestions.map((s) => (
                  <option key={s} value={s}>
                    {phrasesDone.has(s) ? '✓ ' : ''}{s}
                  </option>
                ))}
              </NativeSelect>
            </Field>
          )}
          <Field label={modelKind === 'voice' ? 'Frase (o que a voz vai ler)' : 'Transcrição (opcional, para acompanhar)'} htmlFor="sh-text">
            <Textarea id="sh-text" rows={2} value={text} onChange={(e) => setText(e.target.value)} placeholder={participant.language === 'es' ? 'Escriba aquí una frase en español…' : 'Type a sentence in English…'} />
          </Field>
          {modelKind === 'voice' && (
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Voz" htmlFor="sh-voice" hint={voices.length === 0 ? `Nenhuma voz ${lang} instalada: use um arquivo como modelo.` : undefined}>
                <NativeSelect id="sh-voice" value={voiceName} onChange={(e) => setVoiceName(e.target.value)}>
                  {voices.map((v) => (
                    <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
                  ))}
                </NativeSelect>
              </Field>
              <Field label={`Velocidade: ${rate.toFixed(2)}×`}>
                <Slider min={0.6} max={1.1} step={0.05} value={[rate]} onValueChange={([v]) => setRate(v)} className="mt-3" />
              </Field>
            </div>
          )}
          {modelKind === 'file' && (
            <label className="flex cursor-pointer items-center gap-2 self-start rounded-lg border px-3 py-2 text-sm hover:bg-muted">
              <Upload className="size-4" /> {modelBlob ? 'Trocar arquivo' : 'Escolher áudio (mp3, m4a, wav…)'}
              <input
                type="file"
                accept="audio/*,.m4a,.mp3,.wav,.ogg,.opus,.webm"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0]
                  if (!f) return
                  if (!audioMimeType(f)) return toast.error('Formato de áudio não reconhecido.')
                  setModelBlob(f)
                }}
              />
            </label>
          )}
          {modelKind === 'library' && (
            <Field label="Gravação da Biblioteca" htmlFor="sh-lib" hint="Ex.: um trecho de aula ou de nativo que você adicionou em “Adicionar áudio”.">
              <NativeSelect id="sh-lib" value={libraryId} onChange={(e) => setLibraryId(e.target.value)}>
                <option value="">Escolha…</option>
                {recordings.map((r) => (
                  <option key={r.id} value={r.id}>{r.title} · {formatSeconds(r.durationSeconds)}</option>
                ))}
              </NativeSelect>
            </Field>
          )}
          {modelKind !== 'voice' && modelBlob && <Waveform blob={modelBlob} label="Modelo" color="var(--p1)" onDuration={(d) => setDurations((s) => ({ ...s, model: d }))} />}
          <Button variant="outline" className="self-start" disabled={!hasModel} onClick={() => void playModel()}>
            <Play /> Ouvir modelo
          </Button>
          <p className="text-xs text-muted-foreground">Técnica: ouça 2–3 vezes, depois repita junto com o modelo (sem esperar ele terminar) e só então grave sozinha. Copie a melodia e as pausas, não só os sons.</p>
        </Card>

        <Card className="flex flex-col gap-3 p-4">
          <h3 className="flex items-center gap-2 font-semibold"><Mic className="size-4" /> 2. Sua versão</h3>
          {!support.supported ? (
            <p className="text-sm text-destructive">{support.reason}</p>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              {rec.status === 'recording' ? (
                <Button variant="destructive" onClick={rec.stop}>
                  <Square /> Parar ({formatSeconds(rec.elapsed)})
                </Button>
              ) : (
                <Button
                  disabled={rec.status === 'requesting'}
                  onClick={() => {
                    touch()
                    void rec.start()
                  }}
                >
                  <Circle className="fill-current" /> Gravar
                </Button>
              )}
              {rec.status === 'recording' && <div className="h-2 w-32 overflow-hidden rounded-full bg-muted"><div className="h-full bg-destructive transition-[width]" style={{ width: `${rec.level * 100}%` }} /></div>}
              {rec.error && <span className="text-sm text-destructive">{rec.error}</span>}
            </div>
          )}

          {take && (
            <div className="flex flex-col gap-3 rounded-xl border p-3">
              <p className="text-sm font-medium">Comparar: modelo × sua gravação</p>
              {modelKind !== 'voice' && modelBlob && <Waveform blob={modelBlob} maxDuration={maxDur} label="Modelo" color="var(--p1)" />}
              <Waveform key={take.id} blob={take.blob} maxDuration={maxDur || undefined} label="Você" color="var(--p2)" onDuration={(d) => setDurations((s) => ({ ...s, [take.id]: d }))} />
              {modelKind === 'voice' && <p className="text-xs text-muted-foreground">A voz do navegador não pode ser desenhada; compare de ouvido com o A/B ou use um arquivo como modelo para ver as duas ondas.</p>}
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="outline" disabled={!hasModel} onClick={() => void playModel()}><Play /> Modelo</Button>
                <Button size="sm" variant="outline" onClick={() => void playTake(take)}><Play /> Minha</Button>
                <Button size="sm" disabled={!hasModel} onClick={() => void ab()}><Repeat /> Modelo → minha</Button>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="text-muted-foreground">Quão parecida ficou?</span>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} onClick={() => setTakes((ts) => ts.map((t) => (t.id === take.id ? { ...t, score: n } : t)))} className={take.score === n ? 'size-7 rounded-md bg-primary text-primary-foreground' : 'size-7 rounded-md border hover:bg-muted'}>
                    {n}
                  </button>
                ))}
              </div>
            </div>
          )}
        </Card>

        {takes.length > 0 && (
          <Card className="p-4">
            <h3 className="mb-2 font-semibold">Tentativas desta sessão <Badge>{takes.length}</Badge></h3>
            <ul className="divide-y text-sm">
              {takes.map((t, i) => (
                <li key={t.id} className="flex flex-wrap items-center gap-2 py-2">
                  <button className={t.id === selected ? 'font-semibold' : 'text-muted-foreground hover:text-foreground'} onClick={() => setSelected(t.id)}>
                    #{takes.length - i} · {formatSeconds(t.seconds)}
                  </button>
                  <span className="min-w-0 flex-1 truncate text-muted-foreground">{t.text}</span>
                  {t.score && <Badge variant="outline">{t.score}/5</Badge>}
                  <Button size="icon-sm" variant="ghost" aria-label="Ouvir" onClick={() => void playTake(t)}><Play /></Button>
                  <Button size="icon-sm" variant="ghost" aria-label="Salvar na Biblioteca" disabled={saveTake.pending} onClick={() => saveTake.run(t)}><Save /></Button>
                  <Button size="icon-sm" variant="ghost" aria-label="Descartar" onClick={() => setTakes((ts) => ts.filter((x) => x.id !== t.id))}><Trash2 /></Button>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-muted-foreground">As tentativas ficam só nesta tela. Salve na Biblioteca as que quiser comparar daqui a semanas (Compare Your Progress).</p>
          </Card>
        )}
      </div>

      <Card className="flex flex-col gap-3 self-start p-4 lg:sticky lg:top-4">
        <h3 className="font-semibold">Sessão</h3>
        <p className="text-3xl font-semibold tabular">{minutes} min</p>
        <p className="text-sm text-muted-foreground">{phrasesDone.size} frases · {takes.length} gravações</p>
        <Button disabled={!startedAt || finish.pending} onClick={() => finish.run()}>
          <CheckCircle2 /> Concluir sessão
        </Button>
        <p className="text-xs text-muted-foreground">Registra a sessão como Speaking. Conta na meta semanal se durar pelo menos o mínimo da sua meta (padrão: 10 min). Concluir de novo atualiza a mesma sessão.</p>
      </Card>
    </div>
  )
}
