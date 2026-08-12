-- ============================================================
-- Eletro Fortes — Schema Supabase
-- Corre no SQL Editor do Supabase Dashboard
-- ============================================================

-- Pedidos de serviço
CREATE TABLE IF NOT EXISTS service_requests (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  nome        TEXT NOT NULL,
  telefone    TEXT NOT NULL,
  email       TEXT,
  tipo_servico TEXT NOT NULL,
  descricao   TEXT NOT NULL,
  localizacao TEXT NOT NULL,
  urgencia    TEXT NOT NULL DEFAULT 'normal',
  foto_url    TEXT,
  status      TEXT NOT NULL DEFAULT 'novo'
    CHECK (status IN ('novo','em_contacto','agendado','concluido'))
);

-- Portfólio
CREATE TABLE IF NOT EXISTS portfolio_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  titulo      TEXT NOT NULL,
  categoria   TEXT NOT NULL,
  localizacao TEXT,
  descricao   TEXT,
  imagem_url  TEXT NOT NULL,
  ordem       INTEGER DEFAULT 0
);

-- ── RLS ──────────────────────────────────────────────────────
ALTER TABLE service_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_items  ENABLE ROW LEVEL SECURITY;

-- service_requests: qualquer pessoa pode inserir; leitura restrita ao admin
CREATE POLICY "requests_insert_public"
  ON service_requests FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "requests_select_admin"
  ON service_requests FOR SELECT
  USING (auth.role() = 'service_role');

-- portfolio_items: leitura pública; escrita restrita ao admin
CREATE POLICY "portfolio_read_public"
  ON portfolio_items FOR SELECT USING (TRUE);

CREATE POLICY "portfolio_write_admin"
  ON portfolio_items FOR ALL
  USING (auth.role() = 'service_role');

-- ── Storage bucket para fotos do portfólio e pedidos ─────────
-- Cria o bucket no Dashboard → Storage → New bucket → "eletro-fortes" (público)
-- Ou via SQL:
-- INSERT INTO storage.buckets (id, name, public) VALUES ('eletro-fortes', 'eletro-fortes', TRUE)
-- ON CONFLICT DO NOTHING;

-- ── SEED: portfólio de demonstração ──────────────────────────
-- (adiciona itens reais depois de fazer upload das fotos)
INSERT INTO portfolio_items (titulo, categoria, localizacao, descricao, imagem_url, ordem) VALUES
  ('Instalação elétrica completa', 'instalacao_residencial', 'Praia, Santiago', 'Instalação completa numa vivenda unifamiliar com quadro elétrico novo.', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', 1),
  ('Quadro elétrico industrial', 'quadros_electricos', 'Mindelo, São Vicente', 'Substituição e modernização de quadro elétrico industrial.', 'https://images.unsplash.com/photo-1621905251189-08b45249f16c?w=800', 2),
  ('Iluminação comercial LED', 'iluminacao', 'Sal', 'Projeto de iluminação LED para espaço comercial com poupança energética de 60%.', 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800', 3),
  ('Manutenção preventiva', 'manutencao_preventiva', 'Praia, Santiago', 'Revisão e manutenção do sistema elétrico de escritório.', 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800', 4),
  ('Instalação comercial', 'instalacao_comercial', 'Praia, Santiago', 'Instalação elétrica completa de estabelecimento comercial.', 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800', 5),
  ('Reparação urgente', 'reparacao_avarias', 'Mindelo, São Vicente', 'Diagnóstico e reparação de avaria no sistema de distribuição.', 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', 6)
ON CONFLICT DO NOTHING;
