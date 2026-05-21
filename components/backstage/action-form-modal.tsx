'use client'

import { useState, useEffect, useRef } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { ActionItem, ActionFormData, SideType } from '@/lib/types/backstage'

interface ActionFormModalProps {
  open: boolean
  action?: ActionItem | null
  isSaving?: boolean
  onSave: (data: ActionFormData) => Promise<void>
  onClose: () => void
}

export function ActionFormModal({ open, action, isSaving, onSave, onClose }: ActionFormModalProps) {
  const [emoji, setEmoji] = useState('')
  const [label, setLabel] = useState('')
  const [detailsText, setDetailsText] = useState('')
  const [side, setSide] = useState<SideType | null>(null)
  const labelRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setEmoji(action?.emoji ?? '')
      setLabel(action?.label ?? '')
      setDetailsText(action?.details.join('\n') ?? '')
      setSide(action?.side ?? null)
      setTimeout(() => labelRef.current?.focus(), 50)
    }
  }, [open, action])

  function handleSubmit() {
    if (!label.trim()) return
    const details = detailsText
      .split('\n')
      .map(l => l.trim())
      .filter(Boolean)
    onSave({
      emoji: emoji.trim() || '•',
      label: label.trim(),
      details: details.length ? details : [label.trim()],
      side,
    })
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const sides: { value: SideType | null; label: string }[] = [
    { value: null, label: 'Nenhum' },
    { value: 'LD', label: 'Lado Dir.' },
    { value: 'LE', label: 'Lado Esq.' },
  ]

  return (
    <Dialog open={open} onOpenChange={v => !v && onClose()}>
      <DialogContent className="max-w-sm gap-5">
        <DialogHeader>
          <DialogTitle className="font-serif text-base">
            {action ? 'Editar ação' : 'Nova ação'}
          </DialogTitle>
        </DialogHeader>

        <div className="flex gap-2">
          <input
            value={emoji}
            onChange={e => setEmoji(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="🎭"
            className="w-14 rounded-md border border-border bg-background px-2 py-2 text-center text-lg focus:outline-none focus:ring-1 focus:ring-ring"
          />
          <input
            ref={labelRef}
            value={label}
            onChange={e => setLabel(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Label da ação"
            className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>

        <textarea
          value={detailsText}
          onChange={e => setDetailsText(e.target.value)}
          placeholder={'Detalhes (uma por linha)\nEx: Entrar pelo corredor\nAo sinal do diretor'}
          rows={4}
          className="w-full resize-none rounded-md border border-border bg-background px-3 py-2 text-sm leading-relaxed focus:outline-none focus:ring-1 focus:ring-ring"
        />

        <div className="flex gap-2">
          {sides.map(s => (
            <button
              key={s.value ?? 'none'}
              type="button"
              onClick={() => setSide(s.value)}
              className={cn(
                'flex-1 rounded-md border px-2 py-1.5 text-xs font-mono tracking-wider transition-colors',
                side === s.value
                  ? s.value === 'LD'
                    ? 'border-amber-500/60 bg-amber-500/15 text-amber-400'
                    : s.value === 'LE'
                    ? 'border-teal-500/60 bg-teal-500/15 text-teal-400'
                    : 'border-border bg-muted text-foreground'
                  : 'border-border/40 text-muted-foreground hover:border-border'
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <DialogFooter>
          <Button variant="outline" size="sm" onClick={onClose} disabled={isSaving}>
            Cancelar
          </Button>
          <Button size="sm" onClick={handleSubmit} disabled={!label.trim() || isSaving}>
            {isSaving ? 'Salvando…' : action ? 'Salvar' : 'Adicionar'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
