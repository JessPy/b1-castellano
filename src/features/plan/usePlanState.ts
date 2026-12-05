import { useLiveQuery } from 'dexie-react-hooks'
import { useCallback } from 'react'
import { db } from '@/db/database'
import { META_KEYS } from '@/repositories/meta'

/**
 * Estado do Plano B1 (estilo LingQ), guardado na tabela `meta` do IndexedDB: entra no backup ZIP.
 *
 * Níveis: 0 = nova · 1–4 = aprendendo · 5 = conhecida · 6 = ignorada.
 * Chaves: "v:<id>" para palavras guiadas do plano, "w:<palavra>" para palavras soltas dos textos.
 */
export interface PlanState {
  lv: Record<string, number>
  note: Record<string, string>
  ctx: Record<string, string>
  mnem: Record<string, string>
  quiz: Record<string, Record<number, number>>
  drafts: Record<string, string>
  /** Situação de cada aula de gramática (por semana): estudada ou ainda difícil */
  lessons: Record<string, { status: 'done' | 'hard'; at: string }>
}

export const EMPTY_PLAN_STATE: PlanState = { lv: {}, note: {}, ctx: {}, mnem: {}, quiz: {}, drafts: {}, lessons: {} }

export const LEVELS = [
  { value: 0, label: 'Nova' },
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 3, label: '3' },
  { value: 4, label: '4' },
  { value: 5, label: '✓' },
  { value: 6, label: 'Ignorar' },
] as const

const keyFor = (participantId: string) => `${META_KEYS.planB1}:${participantId}`

export function usePlanState(participantId: string | undefined) {
  const state = useLiveQuery(async () => {
    if (!participantId) return EMPTY_PLAN_STATE
    const row = await db.meta.get(keyFor(participantId))
    return { ...EMPTY_PLAN_STATE, ...((row?.value as Partial<PlanState>) ?? {}) }
  }, [participantId])

  /** Atualização atômica (lê o valor atual dentro da transação para não perder escritas concorrentes). */
  const update = useCallback(
    async (fn: (s: PlanState) => PlanState) => {
      if (!participantId) return
      const key = keyFor(participantId)
      await db.transaction('rw', db.meta, async () => {
        const row = await db.meta.get(key)
        const current = { ...EMPTY_PLAN_STATE, ...((row?.value as Partial<PlanState>) ?? {}) }
        await db.meta.put({ key, value: fn(current) })
      })
    },
    [participantId],
  )

  return { state, update }
}

/** Palavras muito frequentes começam como conhecidas no Leitor. */
export const COMMON_WORDS = new Set(
  (
    'a al algo alguien algún alguna alguno algunos algunas ante antes aquí así aunque bien bueno buena cada casi como con cosa cosas cuando de del desde después día días dos donde durante el él ella ellos ellas en entre era es esa ese eso esta este esto está están estaba estar fue gran ha han hay hace hacer hasta la las le les lo los más me mi mis mucho mucha muchos muchas muy nada ni no nos nosotros o otra otro otros otras para pero poco por porque que qué quien se ser si sí sin sobre su sus también tan tanto te tengo tiene tienen todo toda todos todas tu tú un una uno unos unas usted ustedes y ya yo vez veces año años hoy mañana tarde noche casa ciudad gente persona personas amigo amiga amigos tiempo trabajo vida mundo entonces luego primero primera siempre nunca solo sólo mismo misma ir voy va vamos van fui hago hizo tener tenía decir dijo dice ver veo vi poder puede puedo podía querer quiere quería saber sé sabe sabía llegar llegó pasar pasó estoy estás estamos son soy eres somos había hemos he has ' +
    'hora horas semana semanas mes meses centro precio fácil difícil comida madre padre padres familia hermano hermana hijo hija hijos abuelo abuela abuelos clase curso español españoles española idioma idiomas piso calle país agua luz pan café cena comer cenar beber dormir vivir vive viven vivo trabajar trabaja estudiar estudio estudiante estudiantes universidad profesor profesora libro escuela colegio coche tren autobús metro bici playa mar río parque plaza tienda tiendas mercado restaurante bar bares hotel viaje viajar visitar llamar llamaron llamó hablar hablo habla escribir leer escuchar mirar buscar encontrar encontré entrar salir salgo sale volver vuelvo empezar terminar pensar pienso creo creer parece gusta gustan quiero quieres queremos necesito puedes podemos sabes conocer conocido conocí nuevo nueva nuevos viejo vieja grande grandes pequeño pequeña bonito bonita buenos malo mala mejor peor primer último última pocos ahora pronto temprano ayer verano invierno primavera otoño navidad enero febrero diciembre lunes martes miércoles jueves viernes sábado domingo tres cuatro cinco seis siete ocho nueve diez veinte cien mil chica chico chicas chicos hombre mujer niño niña niños compañero compañera compañeros empresa dinero euros historia idea problema forma momento lugar parte final principio claro verdad mal tampoco aún todavía además mientras cómo quién cuál cuánto dónde cuándo según hacia contra bajo tras eran estaban tenían hacía fueron dije puse vio hecho dicho ido sido estado tenido'
  ).split(' '),
)

export function levelOf(state: PlanState, key: string): number {
  const v = state.lv[key]
  if (v !== undefined) return v
  if (key.startsWith('w:') && COMMON_WORDS.has(key.slice(2))) return 5
  return 0
}
