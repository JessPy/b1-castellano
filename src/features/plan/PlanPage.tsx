import { BookA, BookOpenText, CalendarRange, GraduationCap, Headphones, Library, Sun } from 'lucide-react'
import { useSearchParams } from 'react-router'
import { EmptyState, LoadingState, PageHeader, PageTransition } from '@/components/shared/Page'
import { ParticipantPicker } from '@/components/shared/ParticipantPicker'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/misc'
import { useActiveParticipant, useDataBundle } from '@/hooks/useData'
import { useToday } from '@/hooks/useToday'
import { useUiStore } from '@/store/ui'
import { B1_WEEKS, weekOf } from '@/data/b1/plan'
import type { WeekId } from '@/data/b1/types'
import { GrammarTab } from './GrammarTab'
import { ListeningTab } from './ListeningTab'
import { ReaderTab } from './ReaderTab'
import { ScheduleTab } from './ScheduleTab'
import { TodayTab, type PlanTabProps } from './TodayTab'
import { usePlanState } from './usePlanState'
import { VocabTab } from './VocabTab'

/** Plano Español B1 (Método CAIZ): cronograma, aulas, Leitor estilo LingQ e escuta, ligado às metas do casal. */
export default function PlanPage() {
  const bundle = useDataBundle()
  const today = useToday()
  const active = useActiveParticipant(bundle?.participants)
  const setActive = useUiStore((s) => s.setActiveParticipant)
  const learners = bundle?.participants.filter((p) => p.language === 'es') ?? []
  const participant = active?.language === 'es' ? active : learners[0]
  const { state, update } = usePlanState(participant?.id)
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') ?? 'hoje'
  const currentWeek = (weekOf(today)?.id ?? (today > B1_WEEKS[6].end ? 's7' : 's1')) as WeekId
  const week = (params.get('semana') as WeekId | null) ?? currentWeek

  if (!bundle || !state) return <LoadingState />
  if (!participant)
    return (
      <PageTransition>
        <PageHeader title="Plano B1" icon={GraduationCap} />
        <EmptyState icon={GraduationCap} title="Nenhum participante estudando espanhol" description="O Plano B1 é de espanhol. Defina o idioma do perfil como Espanhol em Configurações." />
      </PageTransition>
    )

  const goTo = (t: string, w?: string) =>
    setParams(
      (p) => {
        p.set('tab', t)
        if (w) p.set('semana', w)
        return p
      },
      { replace: false },
    )
  const setWeek = (w: WeekId) => goTo(tab, w)
  const props: PlanTabProps = { participant, bundle, state, update, today, goTo }

  return (
    <PageTransition>
      <PageHeader
        title="Plano Español B1"
        icon={GraduationCap}
        description="Cronograma até a prova escrita de 18/01 (Método CAIZ): palavras do dia, aulas de gramática, Leitor estilo LingQ e escuta. Cada bloco registrado conta nas metas do casal."
        actions={learners.length > 1 ? <ParticipantPicker participants={learners} value={participant.id} onChange={setActive} /> : undefined}
      />
      <Tabs value={tab} onValueChange={(t) => goTo(t)}>
        <TabsList className="max-w-full overflow-x-auto">
          <TabsTrigger value="hoje"><Sun className="size-4" /> Hoje</TabsTrigger>
          <TabsTrigger value="cronograma"><CalendarRange className="size-4" /> Cronograma</TabsTrigger>
          <TabsTrigger value="gramatica"><BookA className="size-4" /> Gramática</TabsTrigger>
          <TabsTrigger value="leitor"><BookOpenText className="size-4" /> Leitor</TabsTrigger>
          <TabsTrigger value="vocabulario"><Library className="size-4" /> Vocabulário</TabsTrigger>
          <TabsTrigger value="escuta"><Headphones className="size-4" /> Escuta</TabsTrigger>
        </TabsList>
        <TabsContent value="hoje"><TodayTab {...props} /></TabsContent>
        <TabsContent value="cronograma"><ScheduleTab {...props} /></TabsContent>
        <TabsContent value="gramatica"><GrammarTab weekId={week} onWeek={setWeek} /></TabsContent>
        <TabsContent value="leitor"><ReaderTab {...props} weekId={week} onWeek={setWeek} /></TabsContent>
        <TabsContent value="vocabulario"><VocabTab {...props} /></TabsContent>
        <TabsContent value="escuta"><ListeningTab {...props} /></TabsContent>
      </Tabs>
    </PageTransition>
  )
}
