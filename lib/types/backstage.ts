export type ActionType = 'ENTRADA' | 'TRANSIÇÃO' | 'MONTAGEM' | 'ESPECIAL' | 'SAÍDA'
export type SideType = 'LD' | 'LE'

export interface ActionFormData {
  emoji: string
  label: string
  details: string[]
  side?: SideType | null
}

export interface ActionItem {
  id: string
  emoji: string
  label: string
  details: string[]
  side?: SideType
}

export interface SceneData {
  id: string
  faixa: string
  title: string
  type: ActionType
  actions: ActionItem[]
}
