import { useEffect } from 'react'
import { toast } from 'sonner'
import { onDataChange } from '@/db/events'
import { ACHIEVEMENTS } from '@/lib/gamification'
import { syncGameState } from '@/services/gameEngine'
import { useToday } from './useToday'

/** Mantém a pontuação semanal e as conquistas sincronizadas e avisa sobre desbloqueios. */
export function useGameEngine(enabled: boolean) {
  const today = useToday()
  useEffect(() => {
    if (!enabled) return
    let timer: number | undefined
    let running = false
    let pending = false

    const run = async () => {
      if (running) {
        pending = true
        return
      }
      running = true
      try {
        const { newAchievements } = await syncGameState()
        for (const a of newAchievements) {
          const def = ACHIEVEMENTS[a.key]
          if (def) toast.success(`${def.icon} Conquista desbloqueada: ${def.title}`, { description: def.description })
        }
      } catch (err) {
        console.error('Falha ao sincronizar o estado do jogo', err)
      } finally {
        running = false
        if (pending) {
          pending = false
          void run()
        }
      }
    }

    void run()
    const off = onDataChange(() => {
      window.clearTimeout(timer)
      timer = window.setTimeout(run, 250)
    })
    return () => {
      off()
      window.clearTimeout(timer)
    }
  }, [enabled, today])
}
