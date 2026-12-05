import { ArrowLeft, ArrowRight, Rocket } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { toast } from 'sonner'
import { AvatarPicker, GoalFields, LevelSelect, MinutesFields } from '@/components/shared/ProfileFields'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Field, Input } from '@/components/ui/input'
import { DEFAULT_GOALS } from '@/lib/constants'
import type { GoalTargets } from '@/lib/scoring'
import { cn } from '@/lib/utils'
import { requestPersistentStorage } from '@/services/backup'
import { createProfile, type ProfileDraft } from '@/services/onboarding'

const STEPS = ['Perfil', 'Nível', 'Metas', 'Começar']

/** Primeiro acesso: cria o perfil de quem estuda espanhol para o B1. */
export function OnboardingPage() {
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [busy, setBusy] = useState(false)
  const [profile, setProfile] = useState<ProfileDraft>({ name: '', avatar: '🦊', currentLevel: 'A2', targetLevel: 'B1', dailyGoalMinutes: 60, weeklyGoalMinutes: 420, color: 'blue' })
  const [goals, setGoals] = useState<GoalTargets>({ ...DEFAULT_GOALS })
  const update = (changes: Partial<ProfileDraft>) => setProfile((p) => ({ ...p, ...changes }))

  const nameError = profile.name.trim().length < 1 ? 'Informe um nome.' : profile.name.length > 30 ? 'Máximo de 30 caracteres.' : undefined
  const canAdvance = step === 0 ? !nameError : true
  const go = (delta: number) => {
    setDir(delta)
    setStep((s) => Math.max(0, Math.min(STEPS.length - 1, s + delta)))
  }

  const finish = async () => {
    setBusy(true)
    try {
      await createProfile({ profile, goals })
      void requestPersistentStorage()
      toast.success('¡Vamos! Seu plano B1 está pronto.')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Não foi possível salvar.')
      setBusy(false)
    }
  }

  const content = [
    <div key="profile" className="flex flex-col gap-5">
      <Field label="Nome" htmlFor="name" error={profile.name ? nameError : undefined}>
        <Input id="name" autoFocus value={profile.name} maxLength={30} placeholder="Ex.: Jéssica" onChange={(e) => update({ name: e.target.value })} />
      </Field>
      <Field label="Avatar">
        <AvatarPicker value={profile.avatar} onChange={(avatar) => update({ avatar })} />
      </Field>
    </div>,
    <div key="level" className="grid grid-cols-2 gap-3">
      <Field label="Nível atual" htmlFor="cur">
        <LevelSelect id="cur" value={profile.currentLevel} onChange={(currentLevel) => update({ currentLevel })} />
      </Field>
      <Field label="Nível desejado" htmlFor="tgt">
        <LevelSelect id="tgt" value={profile.targetLevel} onChange={(targetLevel) => update({ targetLevel })} />
      </Field>
    </div>,
    <div key="goals" className="flex flex-col gap-4">
      <MinutesFields idPrefix="m" daily={profile.dailyGoalMinutes} weekly={profile.weeklyGoalMinutes} onDaily={(dailyGoalMinutes) => update({ dailyGoalMinutes })} onWeekly={(weeklyGoalMinutes) => update({ weeklyGoalMinutes })} />
      <GoalFields idPrefix="g" value={goals} onChange={setGoals} />
    </div>,
    <div key="summary" className="flex flex-col gap-4">
      <div className="rounded-xl border p-4">
        <p className="text-lg font-semibold">
          {profile.avatar} {profile.name}
        </p>
        <p className="text-sm text-muted-foreground">
          🇪🇸 Espanhol · {profile.currentLevel} → {profile.targetLevel}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Meta: {profile.dailyGoalMinutes} min/dia · {profile.weeklyGoalMinutes} min/semana
        </p>
      </div>
      <div className="rounded-xl bg-muted p-4 text-sm text-muted-foreground">
        🔒 Tudo fica salvo apenas neste navegador. Faça backups em <strong>Configurações → Dados</strong> para não perder suas gravações e textos.
      </div>
    </div>,
  ]

  const titles = ['Quem vai estudar?', 'Em que nível você está?', 'Metas semanais', 'Tudo pronto!']
  const subtitles = [
    'O app acompanha o seu espanhol até a prova B1 e depois, até fechar todo o conteúdo do nível.',
    'Use o CEFR (A1 a C2). O plano foi feito para sair do A2 e chegar ao B1.',
    'Cada categoria vale pontos proporcionais ao cumprimento, até 100 por semana. O Plano B1 foi montado para cumprir as metas padrão.',
    'Revise e comece.',
  ]

  return (
    <div className="flex min-h-dvh flex-col items-center px-4 py-8 sm:justify-center">
      <div className="w-full max-w-2xl">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground">B1</div>
            <span className="font-semibold tracking-tight">Mi Español B1</span>
          </div>
          <span className="text-sm text-muted-foreground tabular">
            {step + 1} de {STEPS.length}
          </span>
        </div>
        <div className="mb-6 flex gap-1" aria-hidden>
          {STEPS.map((s, i) => (
            <div key={s} className={cn('h-1 flex-1 rounded-full bg-muted transition-colors', i <= step && 'bg-foreground')} />
          ))}
        </div>
        <Card className="overflow-hidden p-5 sm:p-7">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={step} custom={dir} initial={{ opacity: 0, x: dir * 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -24 }} transition={{ duration: 0.2 }}>
              <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">{titles[step]}</h1>
              <p className="mt-1 mb-6 text-sm text-muted-foreground">{subtitles[step]}</p>
              {content[step]}
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex justify-between gap-2">
            <Button variant="ghost" onClick={() => go(-1)} disabled={step === 0 || busy}>
              <ArrowLeft /> Voltar
            </Button>
            {step < STEPS.length - 1 ? (
              <Button onClick={() => go(1)} disabled={!canAdvance}>
                Continuar <ArrowRight />
              </Button>
            ) : (
              <Button variant="brand" onClick={finish} disabled={busy}>
                <Rocket /> {busy ? 'Criando…' : 'Começar'}
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
