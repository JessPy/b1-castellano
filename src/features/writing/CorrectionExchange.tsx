import { ClipboardCopy, Save, Upload } from 'lucide-react'
import { useId, useRef, useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Field, Textarea } from '@/components/ui/input'
import { writingsRepo, type WritingDraft } from '@/repositories'
import { buildCorrectionPrompt, parseCorrectionReply, previousErrorsContext } from '@/services/aiCorrection'
import type { WritingError } from '@/types'

interface CorrectionExchangeProps {
  draft: WritingDraft
  allErrors: WritingError[]
  /** Texto já corrigido: a nova correção substitui a anterior */
  existingId?: string
  disabled?: boolean
  onCopy?: () => void
  onSaved?: (id: string) => void
}

/** Correção por copiar e colar: copia o prompt para outra IA e importa o JSON que ela devolve. */
export function CorrectionExchange({ draft, allErrors, existingId, disabled, onCopy, onSaved }: CorrectionExchangeProps) {
  const id = useId()
  const fileRef = useRef<HTMLInputElement>(null)
  const [reply, setReply] = useState('')
  const [pending, setPending] = useState(false)
  const [copiedText, setCopiedText] = useState<string>()
  /** Preenchido só quando o navegador bloqueia a cópia automática */
  const [manualPrompt, setManualPrompt] = useState<string>()

  const copy = async () => {
    const prompt = buildCorrectionPrompt({ prompt: draft.prompt, text: draft.text, previous: previousErrorsContext(allErrors, existingId) })
    onCopy?.()
    setCopiedText(draft.text)
    try {
      await navigator.clipboard.writeText(prompt)
      setManualPrompt(undefined)
      toast.success('Prompt copiado.', { description: 'Cole na sua IA e traga a resposta para cá.' })
    } catch {
      setManualPrompt(prompt)
      toast.warning('O navegador bloqueou a cópia. Copie o prompt do campo abaixo.')
    }
  }

  const submit = async (content: string) => {
    setPending(true)
    try {
      const result = parseCorrectionReply(content, draft.text)
      const savedId = await writingsRepo.saveCorrection(draft, result, existingId)
      const n = result.errors.length
      toast.success(n ? `Correção salva: ${n} ${n === 1 ? 'erro arquivado' : 'erros arquivados'}.` : '¡Perfecto! Nenhum erro encontrado.')
      setReply('')
      setCopiedText(undefined)
      setManualPrompt(undefined)
      onSaved?.(savedId)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Não foi possível salvar a correção.')
    } finally {
      setPending(false)
    }
  }

  const upload = async (file: File) => {
    try {
      const content = await file.text()
      setReply(content)
      await submit(content)
    } catch {
      toast.error('Não foi possível ler o arquivo.')
    }
  }

  return (
    <div className="flex flex-col gap-3 rounded-lg border p-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="brand" onClick={copy} disabled={disabled || pending}>
          <ClipboardCopy /> Copiar prompt de correção
        </Button>
        <span className="text-xs text-muted-foreground">Cole no ChatGPT, Claude, Gemini ou outra IA.</span>
      </div>
      {manualPrompt && (
        <Field label="Prompt (selecione tudo e copie)" htmlFor={`${id}-prompt`}>
          <Textarea id={`${id}-prompt`} readOnly rows={5} value={manualPrompt} onFocus={(e) => e.target.select()} />
        </Field>
      )}
      {copiedText !== undefined && copiedText !== draft.text && (
        <p className="text-xs text-warning">O texto mudou depois que você copiou o prompt. Copie de novo para a correção bater com o texto.</p>
      )}
      <Field label="Cole aqui a correção" htmlFor={`${id}-reply`}>
        <Textarea
          id={`${id}-reply`}
          rows={4}
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          placeholder={'{ "corrected_text": "…", "errors": […] }'}
          spellCheck={false}
          className="font-mono text-xs"
        />
      </Field>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => submit(reply)} disabled={disabled || pending || !reply.trim()}>
          <Save /> {pending ? 'Salvando…' : 'Salvar correção'}
        </Button>
        <Button size="sm" variant="outline" onClick={() => fileRef.current?.click()} disabled={disabled || pending}>
          <Upload /> Enviar arquivo .json
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept=".json,.txt,application/json,text/plain"
          className="hidden"
          aria-label="Arquivo da correção"
          onChange={(e) => {
            const file = e.target.files?.[0]
            e.target.value = ''
            if (file) void upload(file)
          }}
        />
      </div>
    </div>
  )
}
