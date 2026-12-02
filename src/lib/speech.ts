/**
 * Voz sintetizada do próprio navegador (Web Speech API): sem custo, sem servidor e sem IA externa.
 * Serve de "áudio modelo" para shadowing. A qualidade depende das vozes instaladas no sistema
 * (no macOS/iOS: Mónica/Jorge para es-ES; Daniel/Kate para en-GB).
 */

export const SPEECH_LANG = { es: 'es-ES', en: 'en-GB' } as const

export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'
}

/** Vozes do idioma, com as da variante preferida (es-ES / en-GB) primeiro. */
export function loadVoices(lang: string): Promise<SpeechSynthesisVoice[]> {
  if (!speechSupported()) return Promise.resolve([])
  const pick = () => {
    const base = lang.slice(0, 2)
    const all = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(base))
    const norm = (l: string) => l.replace('_', '-').toLowerCase()
    return all.sort((a, b) => Number(norm(b.lang) === lang.toLowerCase()) - Number(norm(a.lang) === lang.toLowerCase()))
  }
  const now = pick()
  if (now.length) return Promise.resolve(now)
  return new Promise((resolve) => {
    const done = () => resolve(pick())
    window.speechSynthesis.addEventListener('voiceschanged', done, { once: true })
    setTimeout(done, 1500)
  })
}

export function speak(text: string, opts: { lang: string; rate?: number; voice?: SpeechSynthesisVoice }): Promise<void> {
  if (!speechSupported()) return Promise.reject(new Error('Este navegador não tem voz sintetizada.'))
  window.speechSynthesis.cancel()
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text)
    u.lang = opts.voice?.lang ?? opts.lang
    if (opts.voice) u.voice = opts.voice
    u.rate = opts.rate ?? 0.9
    u.onend = () => resolve()
    u.onerror = () => resolve()
    window.speechSynthesis.speak(u)
  })
}

export function stopSpeaking() {
  if (speechSupported()) window.speechSynthesis.cancel()
}

/** Remove a marcação {alvo} e [[forma|id]] dos textos do plano. */
export function plainText(text: string): string {
  return text.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1').replace(/[{}]/g, '')
}
