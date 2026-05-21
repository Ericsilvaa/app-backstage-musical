'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import type { ActionItem, ActionFormData, SideType } from '@/lib/types/backstage'

export async function createAction(sceneId: string, input: ActionFormData): Promise<ActionItem> {
  const supabase = await createClient()

  const { data: existing } = await supabase
    .from('actions')
    .select('position')
    .eq('scene_id', sceneId)
    .order('position', { ascending: false })
    .limit(1)

  const position = (existing?.[0]?.position ?? 0) + 10

  const { data, error } = await supabase
    .from('actions')
    .insert({
      scene_id: sceneId,
      position,
      emoji: input.emoji,
      label: input.label,
      details: input.details,
      side: input.side ?? null,
    })
    .select()
    .single()

  if (error) throw new Error(error.message)
  revalidatePath('/')

  return {
    id: data.id,
    emoji: data.emoji,
    label: data.label,
    details: data.details,
    ...(data.side ? { side: data.side as SideType } : {}),
  }
}

export async function updateAction(id: string, input: ActionFormData): Promise<void> {
  const supabase = await createClient()
  const { error } = await supabase
    .from('actions')
    .update({
      emoji: input.emoji,
      label: input.label,
      details: input.details,
      side: input.side ?? null,
    })
    .eq('id', id)

  if (error) throw new Error(error.message)
  revalidatePath('/')
}

export async function deleteAction(id: string): Promise<void> {
  const supabase = await createClient()
  const { error } = await supabase
    .from('actions')
    .delete()
    .eq('id', id)

  if (error) throw new Error(error.message)
  revalidatePath('/')
}
