import { useLiveQuery } from 'dexie-react-hooks'
import { Award } from 'lucide-react'
import { LoadingState, PageHeader, PageTransition } from '@/components/shared/Page'
import { Card } from '@/components/ui/card'
import { Badge, Progress } from '@/components/ui/misc'
import { useAllStats, useDataBundle } from '@/hooks/useData'
import { formatShort, toDateKey } from '@/lib/dates'
import { ACHIEVEMENTS } from '@/lib/gamification'
import { achievementsRepo } from '@/repositories'
import type { AchievementKey } from '@/types'

export default function AchievementsPage() {
  const bundle = useDataBundle()
  const stats = useAllStats(bundle)
  const achievements = useLiveQuery(() => achievementsRepo.list(), [])
  if (!bundle || !stats || !achievements) return <LoadingState />
  const me = bundle.participants[0]
  const st = stats[me.id]
  return (
    <PageTransition>
      <PageHeader title="Conquistas" icon={Award} description="Marcos da sua jornada até o B1." />
      <div className="mb-4">
        <Badge variant="brand">
          Nível {st.level.level} · {st.level.title} · {st.xp} XP
        </Badge>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {(Object.keys(ACHIEVEMENTS) as AchievementKey[]).map((k) => {
          const def = ACHIEVEMENTS[k]
          const unlocked = achievements.find((a) => a.id === `${me.id}_${k}`)
          const [cur, max] = def.progress(st.achievementStats)
          return (
            <Card key={k} className={`flex flex-col gap-1.5 p-3 ${unlocked ? '' : 'opacity-60'}`}>
              <div className="flex items-center gap-2">
                <span className={`text-2xl ${unlocked ? '' : 'grayscale'}`} aria-hidden>
                  {def.icon}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{def.title}</p>
                  <p className="text-xs text-muted-foreground">{def.description}</p>
                </div>
              </div>
              {unlocked ? (
                <p className="text-xs text-success">Desbloqueada em {formatShort(toDateKey(new Date(unlocked.unlockedAt)))}</p>
              ) : (
                <div className="flex items-center gap-2">
                  <Progress value={(cur / max) * 100} className="h-1.5" />
                  <span className="tabular text-[11px] text-muted-foreground">
                    {cur}/{max}
                  </span>
                </div>
              )}
            </Card>
          )
        })}
      </div>
    </PageTransition>
  )
}
