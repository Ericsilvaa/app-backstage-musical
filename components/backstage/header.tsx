import type { ActionType } from './scene-card'

const typeColors: Record<ActionType, { bg: string; text: string }> = {
  'ENTRADA': { bg: 'bg-[#2ecc71]/15', text: 'text-[#2ecc71]' },
  'TRANSIÇÃO': { bg: 'bg-[#3498db]/15', text: 'text-[#3498db]' },
  'MONTAGEM': { bg: 'bg-[#9b59b6]/15', text: 'text-[#9b59b6]' },
  'ESPECIAL': { bg: 'bg-[#e67e22]/15', text: 'text-[#e67e22]' },
  'SAÍDA': { bg: 'bg-[#e74c3c]/15', text: 'text-[#e74c3c]' },
}

const actionTypes: ActionType[] = ['ENTRADA', 'TRANSIÇÃO', 'MONTAGEM', 'ESPECIAL', 'SAÍDA']

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50">
      <div className="px-4 py-4">
        <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-primary mb-1">
          Equipe de Backstage
        </p>
        <h1 className="font-serif text-xl font-semibold text-foreground flex items-center gap-2">
          <span className="text-2xl">🎭</span>
          <span>Musical / <span className="text-primary">Rumo ao Lar</span></span>
        </h1>
        
        {/* Legend */}
        <div className="flex flex-wrap gap-2 mt-3">
          {actionTypes.map((type) => (
            <span 
              key={type}
              className={`px-2 py-0.5 rounded text-[9px] font-mono tracking-wider ${typeColors[type].bg} ${typeColors[type].text}`}
            >
              {type}
            </span>
          ))}
        </div>
      </div>
    </header>
  )
}
