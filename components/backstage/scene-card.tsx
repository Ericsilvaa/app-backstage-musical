'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

export type ActionType = 'ENTRADA' | 'TRANSIÇÃO' | 'MONTAGEM' | 'ESPECIAL' | 'SAÍDA'

export type SideType = 'LD' | 'LE'

export interface ActionItem {
  emoji: string
  label: string
  details: string[]
  side?: SideType
}

export interface SceneData {
  faixa: string
  title: string
  type: ActionType
  actions: ActionItem[]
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
  const colors = typeColors[scene.type]

  return (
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
              </div>
              <h3 className="font-serif text-base font-medium text-foreground leading-tight">
                {scene.title}
              </h3>
              <p className="font-mono text-xs text-muted-foreground mt-1">
                {scene.actions.length} {scene.actions.length === 1 ? 'ação' : 'ações'}
              </p>
            </div>
            <ChevronDown 
              className={cn(
                'w-5 h-5 text-muted-foreground transition-transform duration-200 flex-shrink-0 mt-1',
                isOpen && 'rotate-180'
              )} 
            />
          </div>
        </CollapsibleTrigger>
        
        <CollapsibleContent>
          <div className={cn('border-t px-4 pb-4 pt-4', colors.border)}>
            <div className="space-y-0">
              {scene.actions.map((action, index) => (
                <div key={index} className="group">
                  <div className="flex gap-3 items-start">
                    <span className="text-base flex-shrink-0 opacity-70 group-hover:opacity-100 transition-opacity">
                      {action.emoji}
                    </span>
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={cn(
                          'font-mono text-[10px] tracking-wider uppercase',
                          colors.text
                        )}>
                          {action.label}
                        </span>
                        {action.side && (
                          <span className={cn(
                            'font-mono text-[9px] tracking-wider px-1.5 py-0.5 rounded-sm border',
                            action.side === 'LD' 
                              ? 'border-amber-500/30 text-amber-400/90 bg-amber-500/5' 
                              : 'border-teal-500/30 text-teal-400/90 bg-teal-500/5'
                          )}>
                            {action.side === 'LD' ? 'Lado Direito' : 'Lado Esquerdo'}
                          </span>
                        )}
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
                  {index < scene.actions.length - 1 && (
                    <div className="ml-7 mt-3 mb-3 border-t border-border/20" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  )
}
