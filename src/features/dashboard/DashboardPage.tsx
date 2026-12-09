import { BookOpen, CheckCircle2, Circle, Clock, Flame, GraduationCap, PenLine, Plus, Repeat, Target, Trophy, Zap } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ChartCard } from '@/components/charts/ChartKit'
import { ParticipantBarChart, ParticipantLineChart } from '@/components/charts/Charts'
import { ActivityFormDialog } from '@/components/shared/ActivityForm'
import { LoadingState, PageTransition, SectionTitle, StatTile } from '@/components/shared/Page'
import { ProgressRing } from '@/components/shared/ProgressRing'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge, Progress, Segmented } from '@/components/ui/misc'
import { useAllStats, useDataBundle } from '@/hooks/useData'
import { useToday } from '@/hooks/useToday'
import { frequencySeries, minutesSeries, periodRange, vocabularySeries, weeklyPointsSeries } from '@/lib/chartData'
import { SCORE_CATEGORIES } from '@/lib/constants'
import { addDays, endOfWeek, formatDuration, formatLong, formatShort, startOfWeek } from '@/lib/dates'
import { goalsCompletion } from '@/lib/scoring'
import { weekSummary } from '@/lib/stats'
import { CATEGORY_STATUS, ERROR_CATEGORIES, categoryProgress, per100, writingSeries } from '@/lib/writing'
import { B1_PLAN, B1_WEEKS, blocksFor, daysToExam, weekOf } from '@/data/b1/plan'
import { B1ProgressCard } from '@/features/plan/ProgressCard'
import { b1Progress } from '@/features/plan/progress'
import { currentLesson, isBlockDone } from '@/features/plan/sequence'
import { usePlanState } from '@/features/plan/usePlanState'
import { vocabularyItemsDue } from './helpers'

type Period = 'week' | 'month' | 'quarter'

export default function DashboardPage() {
  const bundle = useDataBundle()
  const stats = useAllStats(bundle)
  const today = useToday()
  const me = bundle?.participants[0]
  const { state } = usePlanState(me?.id)
  const [period, setPeriod] = useState<Period>('month')
  const [formOpen, setFormOpen] = useState(false)

  const charts = useMemo(() => {
    if (!bundle) return null
    const range = periodRange(period, today)
    const first = [...bundle.participants.map((p) => p.startDate), ...bundle.activities.map((a) => a.date)].sort()[0] ?? today
    const { end, granularity } = range
    const start = period === 'week' || range.start > first ? range.start : first
    const weeksStartRaw = period === 'week' ? addDays(startOfWeek(today), -21) : start
    const weeksStart = weeksStartRaw > first ? weeksStartRaw : first
    return {
      minutes: minutesSeries(bundle, start, end, granularity),
      points: weeklyPointsSeries(bundle, weeksStart, today),
      vocab: vocabularySeries(bundle, start, end, granularity),
      frequency: frequencySeries(bundle, weeksStart, today),
    }
  }, [bundle, period, today])

  const progress = useMemo(() => (bundle && state ? b1Progress(bundle, state, today) : null), [bundle, state, today])

  if (!bundle || !stats || !charts || !me || !progress) return <LoadingState rows={4} />
  const s = stats[me.id]
  const week = s.currentWeek
  const total = week?.total ?? 0
  const weekStart = startOfWeek(today)
  const sum = weekSummary(bundle, me.id, weekStart, endOfWeek(today))
  const due = vocabularyItemsDue(bundle, me.id, today)
  const toExam = daysToExam(today)
  const planWeek = weekOf(today)
  // Aulas sequenciais: mostra a aula pendente (pode ser de um dia que já passou).
  const lesson = currentLesson(bundle.activities, me.id, today) ?? today
  const todayBlocks = blocksFor(lesson).filter((b) => b.kind !== 'rest')
  const isDone = (b: (typeof todayBlocks)[number]) => isBlockDone(bundle.activities, me.id, lesson, b)
  const doneToday = todayBlocks.filter(isDone).length

  const series = writingSeries(bundle.writings, bundle.writingErrors)
  const rate = (pts: typeof series) => per100(pts.reduce((x, p) => x + p.errors, 0), pts.reduce((x, p) => x + p.words, 0))
  const recentRate = rate(series.slice(-3))
  const previousRate = series.length > 3 ? rate(series.slice(-6, -3)) : null
  const focus = categoryProgress(bundle.writings, bundle.writingErrors).filter((c) => c.status === 'persistente' || c.status === 'atencao').slice(0, 3)
  const history = bundle.weeklyScores.filter((w) => w.weekStart < weekStart).sort((a, b) => b.weekStart.localeCompare(a.weekStart)).slice(0, 6)
  const participants = [me]

  return (
    <PageTransition>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{formatLong(today)}</p>
          <h1 className="text-2xl font-semibold tracking-tight md:text-[1.75rem]">¡Hola, {me.name}!</h1>
          <div className="mt-2 flex flex-wrap gap-2">
            {toExam > 0 ? (
              <Badge variant={toExam <= 7 ? 'warning' : 'brand'}>Faltam {toExam} dias para a prova escrita ({formatShort(B1_PLAN.exam.date)})</Badge>
            ) : toExam === 0 ? (
              <Badge variant="warning">Hoje é a prova escrita! 🍀</Badge>
            ) : (
              <Badge variant="brand">{planWeek ? `Fase 2 · semana ${planWeek.n} de ${B1_WEEKS.length}` : today > B1_WEEKS[B1_WEEKS.length - 1].end ? 'Plano concluído · revisão contínua' : 'Plano B1'}</Badge>
            )}
            {planWeek && <Badge variant="outline">{planWeek.topic.split('(')[0].trim()}</Badge>}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link to="/plano">
              <GraduationCap /> Plano de hoje
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/escrita">
              <PenLine /> Escrever
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/vocabulario">
              <BookOpen /> Revisar{due > 0 && <Badge variant="brand">{due}</Badge>}
            </Link>
          </Button>
          <Button variant="ghost" onClick={() => setFormOpen(true)}>
            <Plus /> Registrar estudo
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        <B1ProgressCard progress={progress} />

        <div className="flex flex-col gap-4">
          <Card className="p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-semibold">
                Hoje no plano
                {lesson < today && <span className="ml-2 text-xs font-normal text-muted-foreground">aula de {formatShort(lesson)}</span>}
              </h2>
              {todayBlocks.length > 0 && (
                <span className="text-sm text-muted-foreground tabular">
                  {doneToday}/{todayBlocks.length}
                </span>
              )}
            </div>
            {todayBlocks.length === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">{toExam === 0 ? 'Dia da prova. Boa sorte!' : 'Dia de descanso.'}</p>
            ) : (
              <ul className="mt-3 flex flex-col gap-1.5 text-sm">
                {todayBlocks.map((b) => (
                  <li key={b.key} className="flex items-center gap-2">
                    {isDone(b) ? <CheckCircle2 className="size-4 text-success" /> : <Circle className="size-4 text-muted-foreground" />}
                    <span className={isDone(b) ? 'text-muted-foreground line-through' : ''}>{b.title}</span>
                    {b.minutes > 0 && <span className="ml-auto text-xs text-muted-foreground">{b.minutes} min</span>}
                  </li>
                ))}
              </ul>
            )}
            <Button asChild size="sm" variant="outline" className="mt-3">
              <Link to="/plano">Abrir o dia</Link>
            </Button>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-semibold">Escrita</h2>
              <Link to="/escrita?tab=evolucao" className="text-xs underline-offset-4 hover:underline">
                ver evolução
              </Link>
            </div>
            {series.length === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">Corrija o primeiro texto na página Escrita para começar o arquivo de erros.</p>
            ) : (
              <>
                <p className="mt-2 text-sm">
                  <span className="text-2xl font-semibold tabular">{recentRate}</span> erros a cada 100 palavras nos últimos textos
                  {previousRate != null && (
                    <span className={recentRate < previousRate ? 'text-success' : recentRate > previousRate ? 'text-destructive' : 'text-muted-foreground'}>
                      {' '}
                      (antes: {previousRate})
                    </span>
                  )}
                </p>
                {focus.length > 0 && (
                  <div className="mt-3">
                    <p className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
                      <Repeat className="size-3" /> Foco agora
                    </p>
                    <ul className="mt-1 flex flex-wrap gap-1.5">
                      {focus.map((c) => (
                        <li key={c.category}>
                          <Badge variant={CATEGORY_STATUS[c.status].variant}>
                            {ERROR_CATEGORIES[c.category].label} · {c.recentTexts}/3
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {progress.writing.openErrors > 0 && (
                  <Button asChild size="sm" variant="outline" className="mt-3">
                    <Link to="/escrita?tab=erros">Treinar {progress.writing.openErrors} erros pendentes</Link>
                  </Button>
                )}
              </>
            )}
          </Card>
        </div>
      </div>

      {/* Metas da semana */}
      <section className="mt-8">
        <SectionTitle>
          Metas da semana · {formatShort(weekStart)} a {formatShort(endOfWeek(today))}
        </SectionTitle>
        <Card className="p-5">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <ProgressRing value={total / 100} size={112} stroke={11} color="var(--brand)" label={`${total} de 100 pontos`}>
              <span className="tabular text-3xl font-semibold tracking-tight">{Math.round(total)}</span>
              <span className="text-[11px] text-muted-foreground">de 100 pts</span>
            </ProgressRing>
            <div className="grid flex-1 gap-2">
              {(week?.breakdown ?? []).map((c) => (
                <div key={c.category} className="grid grid-cols-[96px_1fr_auto] items-center gap-2 text-xs">
                  <span className="text-muted-foreground">{SCORE_CATEGORIES[c.category].label}</span>
                  <Progress value={c.ratio * 100} className="h-1.5" />
                  <span className="tabular w-[100px] text-right text-muted-foreground">
                    {c.category === 'retention' ? `${Math.round(c.achieved)}%/${c.target}%` : `${c.achieved}/${c.target}`} · <span className="font-medium text-foreground">{c.points}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatTile icon={Flame} label="Streak" value={`${s.streak} ${s.streak === 1 ? 'dia' : 'dias'}`} hint={`recorde: ${s.longestStreak}`} />
          <StatTile icon={Clock} label="Tempo na semana" value={formatDuration(sum.minutes)} hint={`${sum.studyDays}/7 dias · meta ${formatDuration(me.weeklyGoalMinutes)}`} />
          <StatTile icon={Target} label="Metas cumpridas" value={`${goalsCompletion(week)}%`} />
          <StatTile icon={Zap} label={`Nível ${s.level.level}`} value={`${s.xp} XP`} hint={s.level.title} />
        </div>
      </section>

      {/* Gráficos */}
      <section className="mt-8">
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-sm font-semibold tracking-tight text-muted-foreground uppercase">Evolução</h2>
          <Segmented
            label="Período dos gráficos"
            value={period}
            onChange={setPeriod}
            options={[
              { value: 'week', label: 'Semana' },
              { value: 'month', label: 'Mês' },
              { value: 'quarter', label: 'Trimestre' },
            ]}
          />
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <ChartCard title="Minutos estudados" description={period === 'quarter' ? 'Por semana' : 'Por dia'}>
            <ParticipantBarChart data={charts.minutes} participants={participants} unit=" min" />
          </ChartCard>
          <ChartCard title="Pontos por semana" description="Cumprimento das metas (máx. 100)">
            <ParticipantLineChart data={charts.points} participants={participants} unit=" pts" domainMax={100} />
          </ChartCard>
          <ChartCard title="Vocabulário aprendido" description="Palavras aprendidas (acumulado)">
            <ParticipantLineChart data={charts.vocab} participants={participants} unit=" palavras" />
          </ChartCard>
          <ChartCard title="Frequência de estudo" description="Dias estudados por semana">
            <ParticipantBarChart data={charts.frequency} participants={participants} unit=" dias" domainMax={7} />
          </ChartCard>
        </div>
      </section>

      {/* Histórico semanal */}
      <section className="mt-8">
        <SectionTitle>
          Semanas anteriores{' '}
          <Link to="/analytics" className="ml-2 text-xs font-normal normal-case underline-offset-4 hover:underline">
            ver tudo
          </Link>
        </SectionTitle>
        {history.length === 0 ? (
          <Card className="p-5 text-sm text-muted-foreground">O histórico aparece quando a primeira semana terminar (domingo à meia-noite).</Card>
        ) : (
          <Card className="divide-y">
            {history.map((w) => (
              <div key={w.weekStart} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <span className="text-muted-foreground">Semana de {formatShort(w.weekStart)}</span>
                <span className="flex items-center gap-2">
                  <Progress value={w.total} className="h-1.5 w-28" />
                  <span className="tabular w-16 text-right font-medium">{Math.round(w.total)} pts</span>
                  {w.total >= 80 && <Trophy className="size-4 text-warning" aria-label="Semana com 80+ pontos" />}
                </span>
              </div>
            ))}
          </Card>
        )}
      </section>

      <ActivityFormDialog open={formOpen} onOpenChange={setFormOpen} participants={participants} defaultParticipantId={me.id} />
    </PageTransition>
  )
}
