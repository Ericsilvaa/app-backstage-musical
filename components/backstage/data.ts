import type { SceneData } from './scene-card'

export const scenesData: SceneData[] = [
  {
    faixa: 'FAIXA 3',
    title: 'Música Meu Lar',
    type: 'ENTRADA',
    actions: [
      { 
        emoji: '🪑', 
        label: 'Entrar com', 
        details: ['Cadeira de balanço', 'Ponta retrô'],
        side: 'LD'
      },
      { 
        emoji: '⏱️', 
        label: 'Timing', 
        details: ['Enquanto o pessoal sai do palco', 'Ao final da música']
      },
    ],
  },
  {
    faixa: 'FAIXA 4',
    title: 'Monólogo Avó',
    type: 'TRANSIÇÃO',
    actions: [
      { 
        emoji: '🏥', 
        label: 'Iniciar montagem', 
        details: ['Cenário do hospital', 'Começar no início da fala da avó'],
        side: 'LD'
      },
      { 
        emoji: '🪑', 
        label: 'Retirar', 
        details: ['Cadeira de balanço', 'Ao final do monólogo'],
        side: 'LE'
      },
    ],
  },
  {
    faixa: 'FAIXA 5',
    title: 'Cena Hospital 1',
    type: 'MONTAGEM',
    actions: [
      { 
        emoji: '🛏️', 
        label: 'Cenário', 
        details: ['Enfermaria com maca ao lado', 'Balcão de enfermagem']
      },
      { 
        emoji: '✅', 
        label: 'Confirmar', 
        details: ['Hospital já deve estar totalmente montado']
      },
    ],
  },
  {
    faixa: 'FAIXA 8',
    title: 'Vídeo Pandemia',
    type: 'TRANSIÇÃO',
    actions: [
      { 
        emoji: '🎬', 
        label: 'Durante o vídeo', 
        details: ['Preparar nova configuração de cena hospitalar', 'Contexto pandemia']
      },
    ],
  },
  {
    faixa: 'FAIXA 14/15',
    title: 'Cena Crucificação',
    type: 'ESPECIAL',
    actions: [
      { 
        emoji: '🚪', 
        label: 'Figurantes saem', 
        details: ['Todos os figurantes saem', 'Durante o diálogo de Gustavo e João'],
        side: 'LE'
      },
      { 
        emoji: '⚔️', 
        label: 'Entram', 
        details: ['Elenco todo entra', 'Vestido com roupas de época'],
        side: 'LD'
      },
      { 
        emoji: '✝️', 
        label: 'Montar cena', 
        details: ['Entrada de Jesus pelo corredor', 'Cena da crucificação', 'Com os dois ladrões']
      },
      { 
        emoji: '⏱️', 
        label: 'Timing', 
        details: ['Durante a FAIXA 15', 'Música Vem Comigo Para o Lar']
      },
    ],
  },
  {
    faixa: 'FAIXA 17/18',
    title: 'João Vai Para Casa',
    type: 'TRANSIÇÃO',
    actions: [
      { 
        emoji: '🏠', 
        label: 'Trocar cenário', 
        details: ['De hospital para quarto/casa de João', 'Escrivaninha com livros']
      },
      { 
        emoji: '⏱️', 
        label: 'Timing', 
        details: ['Carolina chama João e os dois saem', 'Janela para troca de cenário']
      },
      { 
        emoji: '🏥', 
        label: 'Retorno ao hospital', 
        details: ['No final da FAIXA 18', 'Avó e João saem juntos para o hospital']
      },
    ],
  },
  {
    faixa: 'FAIXA 22',
    title: 'Saída do Gustavo',
    type: 'ESPECIAL',
    actions: [
      { 
        emoji: '🎈', 
        label: 'Montar corredor', 
        details: ['Profissionais de saúde com balões', 'Formam corredor de celebração'],
        side: 'LD'
      },
      { 
        emoji: '♿', 
        label: 'Cadeira de rodas', 
        details: ['Gustavo sai em cadeira de rodas', 'Pelo corredor montado']
      },
      { 
        emoji: '👥', 
        label: 'Posição do elenco', 
        details: ['Vivi, Melissa, Vitor, Bárbara', 'Raíssa, Daiane, Isabela 2, Luca']
      },
    ],
  },
  {
    faixa: 'FAIXA 23/24',
    title: 'Cena Avó + Céu',
    type: 'ESPECIAL',
    actions: [
      { 
        emoji: '🛏️', 
        label: 'Cenário', 
        details: ['Avó deitada em maca', 'Com cateter de O₂']
      },
      { 
        emoji: '✨', 
        label: 'Transição para o Céu', 
        details: ['Ao entrar na FAIXA 24', 'Preparar cenário do céu']
      },
      { 
        emoji: '👨‍👩‍👦', 
        label: 'Encontros', 
        details: ['João + avós', 'Gustavo + mãe, filha e bebê', 'Jesus']
      },
    ],
  },
  {
    faixa: 'FAIXA 25/26',
    title: 'Monólogos Finais + Música',
    type: 'SAÍDA',
    actions: [
      { 
        emoji: '🎭', 
        label: 'Posicionamento', 
        details: ['Cada personagem no local', 'Do seu monólogo final']
      },
      { 
        emoji: '🎶', 
        label: 'Encerramento', 
        details: ['Música Rumo ao Lar', 'Preparar saída final do elenco']
      },
    ],
  },
]
