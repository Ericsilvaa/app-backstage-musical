'use client'

import { useState } from 'react'
import { ChevronDown, Pencil, Trash2, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { ActionFormModal } from './action-form-modal'
import { DeleteConfirmModal } from './delete-confirm-modal'
import { createAction, updateAction, deleteAction } from '@/app/actions/actions'
import type { SceneData, ActionItem, ActionFormData, ActionType, SideType } from '@/lib/types/backstage'

export type { ActionType, SideType, ActionItem, SceneData }

const trackNames: Record<string, string> = {
  'FAIXA 1':  'Mais Além',
  'FAIXA 3':  'Meu Lar',
  'FAIXA 7':  'Quando Eu Encontrar Jesus',
  'FAIXA 12': 'Canção da Família',
  'FAIXA 14': 'O Jardim',
  'FAIXA 15': 'Vem Comigo Para o Lar',
  'FAIXA 18': 'Isso É Amor',
  'FAIXA 22': 'Eu Só Posso Imaginar',
  'FAIXA 24': 'Além do Rio Azul',
  'FAIXA 26': 'Rumo ao Lar',
}

const typeColors: Record<ActionType, { bg: string; border: string; text: string; glow: string }> = {
  'ENTRADA': {
    bg: 'bg-[#2ecc71]/15',
    border: 'border-[#2ecc71]/40',
    text: 'text-[#2ecc71]',
    glow: 'shadow-[0_0_20px_rgba(46,204,113,0.3)]'
  },
  'TRANSIÇÃO': {
    bg: 'bg-[#3498db]/15',
    border: 'border-[#3498db]/40',
    text: 'text-[#3498db]',
    glow: 'shadow-[0_0_20px_rgba(52,152,219,0.3)]'
  },
  'MONTAGEM': {
    bg: 'bg-[#9b59b6]/15',
    border: 'border-[#9b59b6]/40',
    text: 'text-[#9b59b6]',
    glow: 'shadow-[0_0_20px_rgba(155,89,182,0.3)]'
  },
  'ESPECIAL': {
    bg: 'bg-[#e67e22]/15',
    border: 'border-[#e67e22]/40',
    text: 'text-[#e67e22]',
    glow: 'shadow-[0_0_20px_rgba(230,126,34,0.3)]'
  },
  'SAÍDA': {
    bg: 'bg-[#e74c3c]/15',
    border: 'border-[#e74c3c]/40',
    text: 'text-[#e74c3c]',
    glow: 'shadow-[0_0_20px_rgba(231,76,60,0.3)]'
  },
}

interface SceneCardProps {
  scene: SceneData
}

export function SceneCard({ scene }: SceneCardProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [actions, setActions] = useState<ActionItem[]>(scene.actions)
  const [isSaving, setIsSaving] = useState(false)

  const [formModal, setFormModal] = useState<{ open: boolean; index: number | null }>({
    open: false,
    index: null,
  })
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; index: number | null }>({
    open: false,
    index: null,
  })

  const colors = typeColors[scene.type]
  const editingAction = formModal.index !== null ? actions[formModal.index] : null

  function openCreate() {
    setFormModal({ open: true, index: null })
  }

  function openEdit(index: number) {
    setFormModal({ open: true, index })
  }

  function openDelete(index: number) {
    setDeleteModal({ open: true, index })
  }

  async function handleSave(data: ActionFormData) {
    setIsSaving(true)
    try {
      if (formModal.index === null) {
        const created = await createAction(scene.id, data)
        setActions(prev => [...prev, created])
      } else {
        const existing = actions[formModal.index]
        await updateAction(existing.id, data)
        setActions(prev => prev.map((a, i) =>
          i === formModal.index
            ? { ...a, ...data, side: data.side ?? undefined }
            : a
        ))
      }
      setFormModal({ open: false, index: null })
    } finally {
      setIsSaving(false)
    }
  }

  async function handleDelete() {
    if (deleteModal.index === null) return
    const idx = deleteModal.index
    const action = actions[idx]
    setIsSaving(true)
    try {
      await deleteAction(action.id)
      setActions(prev => prev.filter((_, i) => i !== idx))
      setDeleteModal({ open: false, index: null })
    } catch (err) {
      console.error('Erro ao excluir ação:', err)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <>
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <div
          className={cn(
            'rounded-lg border bg-card/50 backdrop-blur-sm transition-all duration-300',
            colors.border,
            isOpen && colors.glow
          )}
        >
          <CollapsibleTrigger className="w-full text-left">
            <div className="p-4 flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <span
                    className={cn(
                      'px-2.5 py-1 rounded text-[10px] font-semibold tracking-wider uppercase',
                      colors.bg,
                      colors.text
                    )}
                  >
                    {scene.type}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {scene.faixa}
                  </span>
                  {trackNames[scene.faixa] && (
                    <span className="font-mono text-[9px] text-muted-foreground/50 border border-border/20 px-1.5 py-0.5 rounded-sm">
                      ♪ {trackNames[scene.faixa]}
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-base font-medium text-foreground leading-tight">
                  {scene.title}
                </h3>
                <p className="font-mono text-xs text-muted-foreground mt-1">
                  {actions.length} {actions.length === 1 ? 'ação' : 'ações'}
                </p>
              </div>
              <ChevronDown
                className={cn(
                  'w-5 h-5 text-muted-foreground transition-transform duration-200 shrink-0 mt-1',
                  isOpen && 'rotate-180'
                )}
              />
            </div>
          </CollapsibleTrigger>

          <CollapsibleContent>
            <div className={cn('border-t px-4 pb-4 pt-4', colors.border)}>
              <div className="space-y-0">
                {actions.map((action, index) => (
                  <div key={action.id} className="group">
                    <div className="flex gap-3 items-start">
                      <span className="text-base shrink-0 opacity-70 group-hover:opacity-100 transition-opacity">
                        {action.emoji}
                      </span>
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={cn(
                              'font-mono text-[10px] tracking-wider uppercase',
                              colors.text
                            )}
                          >
                            {action.label}
                          </span>
                          {action.side && (
                            <span
                              className={cn(
                                'font-mono text-[9px] tracking-wider px-1.5 py-0.5 rounded-sm border',
                                action.side === 'LD'
                                  ? 'border-amber-500/30 text-amber-400/90 bg-amber-500/5'
                                  : 'border-teal-500/30 text-teal-400/90 bg-teal-500/5'
                              )}
                            >
                              {action.side === 'LD' ? 'Lado Direito' : 'Lado Esquerdo'}
                            </span>
                          )}
                          <div className="ml-auto flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => openEdit(index)}
                              className="rounded p-0.5 text-muted-foreground transition-colors hover:text-foreground"
                              aria-label="Editar ação"
                            >
                              <Pencil className="h-3 w-3" />
                            </button>
                            <button
                              onClick={() => openDelete(index)}
                              className="rounded p-0.5 text-muted-foreground transition-colors hover:text-destructive"
                              aria-label="Excluir ação"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                        <div className="space-y-0.5">
                          {action.details.map((detail, i) => (
                            <p key={i} className="text-sm text-foreground/80 leading-relaxed">
                              {detail}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                    {index < actions.length - 1 && (
                      <div className="ml-7 mt-3 mb-3 border-t border-border/20" />
                    )}
                  </div>
                ))}
              </div>

              <button
                onClick={openCreate}
                className={cn(
                  'mt-3 w-full flex items-center justify-center gap-1.5 rounded-md border border-dashed py-2',
                  'border-border/30 text-muted-foreground/60 text-xs',
                  'transition-colors hover:border-border/60 hover:text-muted-foreground'
                )}
              >
                <Plus className="h-3 w-3" />
                Adicionar ação
              </button>
            </div>
          </CollapsibleContent>
        </div>
      </Collapsible>

      <ActionFormModal
        open={formModal.open}
        action={editingAction}
        isSaving={isSaving}
        onSave={handleSave}
        onClose={() => setFormModal({ open: false, index: null })}
      />

      <DeleteConfirmModal
        open={deleteModal.open}
        actionLabel={deleteModal.index !== null ? (actions[deleteModal.index]?.label ?? '') : ''}
        onConfirm={handleDelete}
        onClose={() => setDeleteModal({ open: false, index: null })}
      />
    </>
  )
}
