-- ──────────────────────────────────────────
-- ENUMS
-- ──────────────────────────────────────────

CREATE TYPE scene_type AS ENUM (
  'ENTRADA',
  'TRANSIÇÃO',
  'MONTAGEM',
  'ESPECIAL',
  'SAÍDA'
);

CREATE TYPE side_type AS ENUM ('LD', 'LE');


-- ──────────────────────────────────────────
-- TABELA: scenes
-- ──────────────────────────────────────────

CREATE TABLE scenes (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  faixa       TEXT        NOT NULL,
  sort_order  INTEGER     NOT NULL,
  title       TEXT        NOT NULL,
  type        scene_type  NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX scenes_sort_order_idx ON scenes(sort_order);


-- ──────────────────────────────────────────
-- TABELA: actions
-- ──────────────────────────────────────────

CREATE TABLE actions (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  scene_id    UUID        NOT NULL REFERENCES scenes(id) ON DELETE CASCADE,
  position    INTEGER     NOT NULL DEFAULT 0,
  emoji       TEXT        NOT NULL DEFAULT '•',
  label       TEXT        NOT NULL,
  details     TEXT[]      NOT NULL DEFAULT '{}',
  side        side_type,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX actions_scene_id_position_idx ON actions(scene_id, position);


-- ──────────────────────────────────────────
-- TRIGGER: updated_at automático
-- ──────────────────────────────────────────

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER scenes_updated_at
  BEFORE UPDATE ON scenes
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER actions_updated_at
  BEFORE UPDATE ON actions
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();


-- ──────────────────────────────────────────
-- RLS: leitura pública (sem autenticação)
-- ──────────────────────────────────────────

ALTER TABLE scenes  ENABLE ROW LEVEL SECURITY;
ALTER TABLE actions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read scenes"  ON scenes  FOR SELECT USING (true);
CREATE POLICY "Public read actions" ON actions FOR SELECT USING (true);


-- ──────────────────────────────────────────
-- SEED: cenas do musical Rumo ao Lar
-- ──────────────────────────────────────────

INSERT INTO scenes (id, faixa, sort_order, title, type) VALUES
  ('00000000-0000-0000-0000-000000000001', 'FAIXA 3',     10,  'Música Meu Lar',                        'ENTRADA'),
  ('00000000-0000-0000-0000-000000000002', 'FAIXA 4',     20,  'Monólogo Avó',                          'TRANSIÇÃO'),
  ('00000000-0000-0000-0000-000000000003', 'FAIXA 5',     30,  'Cena Hospital 1',                       'MONTAGEM'),
  ('00000000-0000-0000-0000-000000000004', 'FAIXA 7 → 8', 40,  'Transição — Pré Pandemia',              'TRANSIÇÃO'),
  ('00000000-0000-0000-0000-000000000005', 'FAIXA 8',     50,  'Vídeo Pandemia',                        'TRANSIÇÃO'),
  ('00000000-0000-0000-0000-000000000006', 'FAIXA 11',    60,  'Cena Hospital Pandemia — Parte 3',      'ENTRADA'),
  ('00000000-0000-0000-0000-000000000007', 'FAIXA 12',    70,  'Canção da Família',                     'ESPECIAL'),
  ('00000000-0000-0000-0000-000000000008', 'FAIXA 13',    80,  'Cena Hospital Pandemia — Parte 4',      'MONTAGEM'),
  ('00000000-0000-0000-0000-000000000009', 'FAIXA 14/15', 90,  'Cena Crucificação',                     'ESPECIAL'),
  ('00000000-0000-0000-0000-000000000010', 'FAIXA 16',    100, 'Cena Hospital Pandemia — Parte 5',      'TRANSIÇÃO'),
  ('00000000-0000-0000-0000-000000000011', 'FAIXA 17/18', 110, 'João Vai Para Casa',                    'TRANSIÇÃO'),
  ('00000000-0000-0000-0000-000000000012', 'FAIXA 22',    120, 'Saída do Gustavo',                      'ESPECIAL'),
  ('00000000-0000-0000-0000-000000000013', 'FAIXA 23/24', 130, 'Cena Avó + Céu',                        'ESPECIAL'),
  ('00000000-0000-0000-0000-000000000014', 'FAIXA 25/26', 140, 'Monólogos Finais + Música',             'SAÍDA');


INSERT INTO actions (scene_id, position, emoji, label, details, side) VALUES

  -- FAIXA 3 · Música Meu Lar
  ('00000000-0000-0000-0000-000000000001', 10, '🪑', 'Entrar com',
    ARRAY['Cadeira de balanço', 'Ponta Retrato'], 'LE'),
  ('00000000-0000-0000-0000-000000000001', 20, '⏱️', 'Timing',
    ARRAY['Enquanto o pessoal sai do palco', 'Ao final da música'], NULL),

  -- FAIXA 4 · Monólogo Avó
  ('00000000-0000-0000-0000-000000000002', 10, '🏥', 'Iniciar montagem',
    ARRAY['Cenário do hospital', 'Começar no início da fala da avó'], 'LD'),
  ('00000000-0000-0000-0000-000000000002', 20, '🪑', 'Retirar',
    ARRAY['Cadeira de balanço', 'Ponta Retrato', 'Ao final do monólogo'], 'LE'),

  -- FAIXA 5 · Cena Hospital 1
  ('00000000-0000-0000-0000-000000000003', 10, '🛏️', 'Cenário',
    ARRAY['Enfermaria com maca ao lado', 'Balcão de enfermagem'], NULL),
  ('00000000-0000-0000-0000-000000000003', 20, '✅', 'Confirmar',
    ARRAY['Hospital já deve estar totalmente montado'], NULL),

  -- FAIXA 7 → 8 · Transição — Pré Pandemia
  ('00000000-0000-0000-0000-000000000004', 10, '🛏️', 'Reposicionar maca',
    ARRAY['Mover maca para nova posição', 'Preparar layout pandemia'], NULL),
  ('00000000-0000-0000-0000-000000000004', 20, '🗂️', 'Retirar bancada',
    ARRAY['Tirar bancada de enfermagem'], 'LD'),
  ('00000000-0000-0000-0000-000000000004', 30, '🟢', 'Sinal para o teatro',
    ARRAY['Após backstage finalizar', 'Entra cadeira de rodas em cena'], NULL),

  -- FAIXA 8 · Vídeo Pandemia
  ('00000000-0000-0000-0000-000000000005', 10, '🎬', 'Durante o vídeo',
    ARRAY['Preparar nova configuração de cena hospitalar', 'Contexto pandemia'], NULL),

  -- FAIXA 11 · Cena Hospital Pandemia — Parte 3
  ('00000000-0000-0000-0000-000000000006', 10, '🛏️', 'Entrar com maca',
    ARRAY['Maca com Tibério (paciente grave, 18 anos)', 'Dois médicos empurram'], 'LD'),
  ('00000000-0000-0000-0000-000000000006', 20, '⚡', 'Entrar com desfibrilador',
    ARRAY['Desfibrilador entra junto com a maca', 'Permanece em cena na FAIXA 12'], 'LD'),

  -- FAIXA 12 · Canção da Família
  ('00000000-0000-0000-0000-000000000007', 10, '🎙️', 'Entrar com pedestal',
    ARRAY['Pedestal entra durante a música'], 'LD'),
  ('00000000-0000-0000-0000-000000000007', 20, '🛏️', 'Retirar maca do Tibério',
    ARRAY['Retirar maca do menino morto', 'Família permanece em cena'], 'LE'),
  ('00000000-0000-0000-0000-000000000007', 30, '✅', 'Ficam em cena',
    ARRAY['Desfibrilador permanece', 'Maca com Luan (Gustavo) permanece'], NULL),

  -- FAIXA 13 · Cena Hospital Pandemia — Parte 4
  ('00000000-0000-0000-0000-000000000008', 10, '🛏️', 'Confirmar leito Gustavo',
    ARRAY['Maca com Luan (Gustavo) já posicionada', 'Gustavo está lendo a Bíblia'], 'LD'),
  ('00000000-0000-0000-0000-000000000008', 20, '🔊', 'Avaliar trilha',
    ARRAY['Indicado no roteiro', 'Avaliar troca para som de corredor'], NULL),

  -- FAIXA 14/15 · Cena Crucificação
  ('00000000-0000-0000-0000-000000000009', 10, '🚪', 'Figurantes saem',
    ARRAY['Todos os figurantes saem', 'Durante o diálogo de Gustavo e João'], 'LE'),
  ('00000000-0000-0000-0000-000000000009', 20, '⚔️', 'Entram',
    ARRAY['Elenco todo entra', 'Vestido com roupas de época'], 'LD'),
  ('00000000-0000-0000-0000-000000000009', 30, '✝️', 'Montar cena',
    ARRAY['Entrada de Jesus pelo corredor', 'Cena da crucificação', 'Com os dois ladrões'], NULL),
  ('00000000-0000-0000-0000-000000000009', 40, '⏱️', 'Timing',
    ARRAY['Durante a FAIXA 15', 'Música Vem Comigo Para o Lar'], NULL),

  -- FAIXA 16 · Cena Hospital Pandemia — Parte 5
  ('00000000-0000-0000-0000-000000000010', 10, '⚔️', 'Retirar cenário crucificação',
    ARRAY['Elenco com roupa de época sai', 'Retorno ao ambiente hospitalar moderno'], 'LE'),

  -- FAIXA 17/18 · João Vai Para Casa
  ('00000000-0000-0000-0000-000000000011', 10, '🏠', 'Trocar cenário',
    ARRAY['De hospital para quarto/casa de João', 'Escrivaninha com livros'], NULL),
  ('00000000-0000-0000-0000-000000000011', 20, '⏱️', 'Timing',
    ARRAY['Carolina chama João e os dois saem', 'Janela para troca de cenário'], NULL),
  ('00000000-0000-0000-0000-000000000011', 30, '🏥', 'Retorno ao hospital',
    ARRAY['No final da FAIXA 18', 'Avó e João saem juntos para o hospital'], NULL),

  -- FAIXA 22 · Saída do Gustavo
  ('00000000-0000-0000-0000-000000000012', 10, '🎈', 'Montar corredor',
    ARRAY['Profissionais de saúde com balões', 'Formam corredor de celebração'], 'LD'),
  ('00000000-0000-0000-0000-000000000012', 20, '♿', 'Cadeira de rodas',
    ARRAY['Gustavo sai em cadeira de rodas', 'Pelo corredor montado'], NULL),
  ('00000000-0000-0000-0000-000000000012', 30, '👥', 'Posição do elenco',
    ARRAY['Vivi, Melissa, Vitor, Bárbara', 'Raíssa, Daiane, Isabela 2, Luca'], NULL),

  -- FAIXA 23/24 · Cena Avó + Céu
  ('00000000-0000-0000-0000-000000000013', 10, '🛏️', 'Cenário',
    ARRAY['Avó deitada em maca', 'Com cateter de O₂'], NULL),
  ('00000000-0000-0000-0000-000000000013', 20, '✨', 'Transição para o Céu',
    ARRAY['Ao entrar na FAIXA 24', 'Preparar cenário do céu'], NULL),
  ('00000000-0000-0000-0000-000000000013', 30, '👨‍👩‍👦', 'Encontros',
    ARRAY['João + avós', 'Gustavo + mãe, filha e bebê', 'Jesus'], NULL),

  -- FAIXA 25/26 · Monólogos Finais + Música
  ('00000000-0000-0000-0000-000000000014', 10, '🎭', 'Posicionamento',
    ARRAY['Cada personagem no local', 'Do seu monólogo final'], NULL),
  ('00000000-0000-0000-0000-000000000014', 20, '🎶', 'Encerramento',
    ARRAY['Música Rumo ao Lar', 'Preparar saída final do elenco'], NULL);
