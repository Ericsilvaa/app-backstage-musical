'use server'

import { createClient } from '@/lib/supabase/server'
import type { SceneData, ActionType, SideType } from '@/lib/types/backstage'

export async function getScenes(): Promise<SceneData[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('scenes')
    .select('id, faixa, title, type, actions(id, position, emoji, label, details, side)')
    .order('sort_order', { ascending: true })

  if (error) throw new Error(error.message)

  return (data ?? []).map((s) => ({
    id: s.id,
    faixa: s.faixa,
    title: s.title,
    type: s.type as ActionType,
    actions: (s.actions as any[])
      .sort((a, b) => a.position - b.position)
      .map((a) => ({
        id: a.id,
        emoji: a.emoji,
        label: a.label,
        details: a.details,
        ...(a.side ? { side: a.side as SideType } : {}),
      })),
  }))
}
