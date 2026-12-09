import { useLiveQuery } from 'dexie-react-hooks'
import { MotionConfig } from 'motion/react'
import { useEffect, useRef } from 'react'
import { RouterProvider } from 'react-router'
import { Toaster } from 'sonner'
import { useParticipants } from '@/hooks/useData'
import { useGameEngine } from '@/hooks/useGameEngine'
import { useParticipantColors } from '@/hooks/useParticipantColors'
import { useApplyTheme } from '@/hooks/useTheme'
import { META_KEYS, metaRepo } from '@/repositories'
import { requestPersistentStorage } from '@/services/backup'
import { createDefaultProfile } from '@/services/onboarding'
import { router } from './router'

export function App() {
  const dark = useApplyTheme()
  const onboarded = useLiveQuery(() => metaRepo.get<string>(META_KEYS.onboarded).then((v) => v ?? null), [], 'loading' as const)
  const participants = useParticipants()
  const ready = onboarded !== 'loading' && participants !== undefined
  const configured = ready && Boolean(onboarded) && participants.length >= 1

  useParticipantColors(participants, dark)
  useGameEngine(configured)

  // O app é só de espanhol B1: no primeiro acesso o perfil é criado direto, sem perguntas.
  const creating = useRef(false)
  useEffect(() => {
    if (!ready || configured || creating.current) return
    creating.current = true
    void createDefaultProfile((participants?.length ?? 0) === 0).then(() => void requestPersistentStorage())
  }, [ready, configured, participants])

  return (
    <MotionConfig reducedMotion="user">
      {!configured ? (
        <div className="flex min-h-dvh items-center justify-center" aria-busy="true">
          <div className="size-8 animate-spin rounded-full border-2 border-muted border-t-foreground" />
        </div>
      ) : (
        <RouterProvider router={router} />
      )}
      <Toaster theme={dark ? 'dark' : 'light'} position="top-center" richColors closeButton />
    </MotionConfig>
  )
}
