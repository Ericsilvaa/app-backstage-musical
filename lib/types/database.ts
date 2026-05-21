import type { SideType, ActionType } from './backstage'

export interface DbAction {
  id: string
  scene_id: string
  position: number
  emoji: string
  label: string
  details: string[]
  side: SideType | null
}

export interface DbScene {
  id: string
  faixa: string
  sort_order: number
  title: string
  type: ActionType
  actions: DbAction[]
}
