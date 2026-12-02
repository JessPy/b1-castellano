import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/** Extrai picos (0–1) de um áudio para desenhar a forma de onda. Resolve null se o formato não puder ser decodificado. */
export async function audioPeaks(blob: Blob, buckets = 160): Promise<{ peaks: number[]; duration: number } | null> {
  try {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new Ctx()
    const buf = await ctx.decodeAudioData(await blob.arrayBuffer())
    void ctx.close()
    const data = buf.getChannelData(0)
    const size = Math.max(1, Math.floor(data.length / buckets))
    const peaks: number[] = []
    for (let i = 0; i < buckets; i++) {
      let max = 0
      for (let j = i * size; j < Math.min(data.length, (i + 1) * size); j++) max = Math.max(max, Math.abs(data[j]))
      peaks.push(max)
    }
    const top = Math.max(...peaks, 0.01)
    return { peaks: peaks.map((p) => p / top), duration: buf.duration }
  } catch {
    return null
  }
}

/**
 * Forma de onda de um áudio. Com `maxDuration`, duas ondas ficam na mesma escala de tempo,
 * o que permite comparar ritmo, pausas e duração entre o modelo e a sua gravação.
 */
export function Waveform({ blob, maxDuration, color = 'var(--brand)', label, className, onDuration }: { blob?: Blob; maxDuration?: number; color?: string; label: string; className?: string; onDuration?: (d: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [wave, setWave] = useState<{ peaks: number[]; duration: number } | null>()

  useEffect(() => {
    let cancelled = false
    setWave(undefined)
    if (blob)
      void audioPeaks(blob).then((w) => {
        if (cancelled) return
        setWave(w)
        if (w) onDuration?.(w.duration)
      })
    return () => {
      cancelled = true
    }
  }, [blob]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const c = canvasRef.current
    if (!c || !wave) return
    const dpr = window.devicePixelRatio || 1
    const w = c.clientWidth
    const h = c.clientHeight
    c.width = w * dpr
    c.height = h * dpr
    const g = c.getContext('2d')
    if (!g) return
    g.scale(dpr, dpr)
    g.clearRect(0, 0, w, h)
    const scale = maxDuration && maxDuration > 0 ? Math.min(1, wave.duration / maxDuration) : 1
    const width = w * scale
    const bar = width / wave.peaks.length
    g.fillStyle = getComputedStyle(c).getPropertyValue('color') || '#6250d6'
    wave.peaks.forEach((p, i) => {
      const bh = Math.max(1, p * (h - 4))
      g.fillRect(i * bar, (h - bh) / 2, Math.max(1, bar - 1), bh)
    })
  }, [wave, maxDuration])

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <span className="text-xs text-muted-foreground">
        {label}
        {wave && ` · ${wave.duration.toFixed(1)} s`}
      </span>
      {wave === null ? (
        <p className="text-xs text-muted-foreground">Não foi possível desenhar a onda deste formato.</p>
      ) : (
        <canvas ref={canvasRef} aria-hidden className="h-14 w-full rounded-md bg-muted/60" style={{ color }} />
      )}
    </div>
  )
}
