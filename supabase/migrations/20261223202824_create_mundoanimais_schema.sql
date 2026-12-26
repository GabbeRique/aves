/*
# Schema: Mundo dos Animais Pet Shop

1. Tabelas Criadas
   - `categorias` — categorias de produtos (nome, slug, foto, ativo)
   - `produtos` — catálogo completo com nome, marca, peso, preço, estoque, foto, status
   - `configuracoes` — configurações gerais da loja (WhatsApp, frete, etc.)

2. Segurança
   - RLS habilitado em todas as tabelas
   - Políticas abertas (anon + authenticated) pois é app sem autenticação de usuário
   - Admin usa senha local (sessionStorage), não Supabase Auth

3. Notas
   - App público sem sign-in de usuário final
   - Frete configurável via tabela configuracoes
*/

-- Categorias
CREATE TABLE IF NOT EXISTS categorias (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  slug text NOT NULL UNIQUE,
  descricao text,
  foto_url text,
  icone text,
  ativo boolean NOT NULL DEFAULT true,
  ordem integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE categorias ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON categorias TO anon, authenticated;

DROP POLICY IF EXISTS "public_select_categorias" ON categorias;
CREATE POLICY "public_select_categorias" ON categorias FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_categorias" ON categorias;
CREATE POLICY "public_insert_categorias" ON categorias FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_update_categorias" ON categorias;
CREATE POLICY "public_update_categorias" ON categorias FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "public_delete_categorias" ON categorias;
CREATE POLICY "public_delete_categorias" ON categorias FOR DELETE TO anon, authenticated USING (true);

-- Produtos
CREATE TABLE IF NOT EXISTS produtos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  descricao text,
  marca text,
  categoria_id uuid REFERENCES categorias(id) ON DELETE SET NULL,
  peso_volume text,
  preco numeric(10,2) NOT NULL DEFAULT 0,
  estoque integer NOT NULL DEFAULT 0,
  foto_url text,
  ativo boolean NOT NULL DEFAULT true,
  destaque boolean NOT NULL DEFAULT false,
  peso_frete numeric(6,3),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS produtos_categoria_idx ON produtos(categoria_id);
CREATE INDEX IF NOT EXISTS produtos_ativo_idx ON produtos(ativo);

ALTER TABLE produtos ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON produtos TO anon, authenticated;

DROP POLICY IF EXISTS "public_select_produtos" ON produtos;
CREATE POLICY "public_select_produtos" ON produtos FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_produtos" ON produtos;
CREATE POLICY "public_insert_produtos" ON produtos FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_update_produtos" ON produtos;
CREATE POLICY "public_update_produtos" ON produtos FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "public_delete_produtos" ON produtos;
CREATE POLICY "public_delete_produtos" ON produtos FOR DELETE TO anon, authenticated USING (true);

-- Configurações gerais
CREATE TABLE IF NOT EXISTS configuracoes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chave text NOT NULL UNIQUE,
  valor text NOT NULL,
  descricao text,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE configuracoes ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON configuracoes TO anon, authenticated;

DROP POLICY IF EXISTS "public_select_configuracoes" ON configuracoes;
CREATE POLICY "public_select_configuracoes" ON configuracoes FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_configuracoes" ON configuracoes;
CREATE POLICY "public_insert_configuracoes" ON configuracoes FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_update_configuracoes" ON configuracoes;
CREATE POLICY "public_update_configuracoes" ON configuracoes FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "public_delete_configuracoes" ON configuracoes;
CREATE POLICY "public_delete_configuracoes" ON configuracoes FOR DELETE TO anon, authenticated USING (true);

-- Configurações padrão
INSERT INTO configuracoes (chave, valor, descricao) VALUES
  ('whatsapp', '5581988143185', 'Número do WhatsApp com DDI e DDD'),
  ('frete_taxa_base', '5.00', 'Taxa fixa de frete em reais'),
  ('frete_km_base', '5', 'Raio gratuito em km'),
  ('frete_preco_km_extra', '2.00', 'Preço por km adicional em reais'),
  ('frete_km_maximo', '30', 'Distância máxima de entrega em km'),
  ('admin_senha', 'racaoadm', 'Senha de acesso ao painel administrativo')
ON CONFLICT (chave) DO NOTHING;
