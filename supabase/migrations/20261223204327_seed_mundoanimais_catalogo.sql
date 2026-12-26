/*
# Catálogo inicial do Mundo dos Animais

1. Dados adicionados
- Nove categorias para rações, areia, higiene, banho e pássaros.
- Produtos iniciais com marcas, tamanhos, preços, estoque e imagens da loja.
- Todos os produtos começam ativos e podem ser alterados no painel.

2. Segurança
- Usa as tabelas já protegidas por RLS da instalação principal.
- Não cria contas nem armazena dados pessoais de clientes.

3. Observações
- Os preços são valores iniciais de demonstração e podem ser ajustados no painel administrativo.
- A inserção é idempotente por slug e nome para não duplicar o catálogo.
*/

INSERT INTO categorias (nome, slug, descricao, icone, ordem) VALUES
  ('Rações em saco', 'racoes-saco', 'Rações completas para cães e gatos', '🐾', 1),
  ('Ração a granel para gatos', 'racao-granel-gatos', 'Opções de peixe e carne', '🐱', 2),
  ('Ração para gatos castrados', 'racao-granel-gatos-castrados', 'Nutrição especial para gatos castrados', '🐈', 3),
  ('Ração a granel para cães', 'racao-granel-cachorros', 'Rações para cães adultos', '🐕', 4),
  ('Cães pequeno porte', 'racao-granel-pequeno-porte', 'Rações para cães de pequeno porte', '🐩', 5),
  ('Ração para filhotes', 'racao-granel-filhotes', 'Nutrição para a fase de crescimento', '🐾', 6),
  ('Areia higiênica', 'areia-higienica', 'Conforto e higiene para seu gato', '🏠', 7),
  ('Higiene e banho', 'higiene-banho', 'Cuidados e proteção para seu pet', '🛁', 8),
  ('Alimentos para pássaros', 'passaros', 'Alimentos para aves de todos os tipos', '🐦', 9)
ON CONFLICT (slug) DO UPDATE SET nome = EXCLUDED.nome, descricao = EXCLUDED.descricao, icone = EXCLUDED.icone, ordem = EXCLUDED.ordem;

INSERT INTO produtos (nome, descricao, marca, categoria_id, peso_volume, preco, estoque, foto_url, ativo, destaque, peso_frete)
SELECT v.nome, v.descricao, v.marca, c.id, v.peso_volume, v.preco, v.estoque, v.foto_url, true, v.destaque, v.peso_frete
FROM (VALUES
  ('Ração Origens Adultos', 'Alimento completo para cães adultos de todos os portes.', 'Origens', 'racoes-saco', '15 kg', 149.90, 18, '/image copy 4.png', true, 15.0),
  ('Ração Magnus Todo Dia', 'Nutrição balanceada para cães adultos.', 'Magnus', 'racoes-saco', '15 kg', 119.90, 24, '/image copy 5.png', true, 15.0),
  ('Ração Premier Adulto', 'Ração premium para cães adultos.', 'Premier', 'racoes-saco', '15 kg', 189.90, 12, '/image copy 6.png', true, 15.0),
  ('Ração Dog Chow Adulto', 'Ração saborosa para cães adultos.', 'Dog Chow', 'racoes-saco', '15 kg', 139.90, 20, '/image copy 4.png', false, 15.0),
  ('Ração Capitão Dog', 'Alimento completo para cães adultos.', 'Capitão Dog', 'racoes-saco', '25 kg', 149.90, 15, '/image copy 5.png', false, 25.0),
  ('Ração Raça Dog Premium', 'Ração premium para cães de médio e grande porte.', 'Raça Dog', 'racoes-saco', '15 kg', 129.90, 22, '/image copy 6.png', true, 15.0),
  ('Ração Raça Dog Filhote', 'Desenvolvimento saudável para filhotes.', 'Raça Dog', 'racoes-saco', '10 kg', 99.90, 16, '/image copy 4.png', false, 10.0),
  ('Ração Granplus Choice', 'Alimento completo e balanceado para cães.', 'Granplus', 'racoes-saco', '15 kg', 169.90, 10, '/image copy 5.png', false, 15.0),
  ('Ração Colcat Carne', 'Ração a granel com sabor carne para gatos.', 'Colcat', 'racao-granel-gatos', '1 kg', 12.90, 60, '/image copy 6.png', true, 1.0),
  ('Ração Colcat Peixe', 'Ração a granel com sabor peixe para gatos.', 'Colcat', 'racao-granel-gatos', '1 kg', 12.90, 54, '/image copy 4.png', false, 1.0),
  ('Ração Magnus Cat Carne', 'Alimento completo para gatos adultos.', 'Magnus Cat', 'racao-granel-gatos', '1 kg', 16.90, 48, '/image copy 5.png', false, 1.0),
  ('Ração Friskies Peixe', 'Sabor intenso que os gatos adoram.', 'Friskies', 'racao-granel-gatos', '1 kg', 18.90, 30, '/image copy 6.png', false, 1.0),
  ('Ração Granplus Gatos Castrados', 'Nutrição especial para gatos castrados.', 'Granplus', 'racao-granel-gatos-castrados', '1 kg', 21.90, 28, '/image copy 4.png', true, 1.0),
  ('Ração Raça Cat Castrados', 'Alimento balanceado para gatos castrados.', 'Raça Cat', 'racao-granel-gatos-castrados', '1 kg', 17.90, 36, '/image copy 5.png', false, 1.0),
  ('Ração Catchow Castrados', 'Cuidado diário para gatos castrados.', 'Catchow', 'racao-granel-gatos-castrados', '1 kg', 19.90, 24, '/image copy 6.png', false, 1.0),
  ('Ração Raça Dog Mix', 'Ração a granel saborosa para cães adultos.', 'Raça Dog', 'racao-granel-cachorros', '1 kg', 8.90, 80, '/image copy 4.png', true, 1.0),
  ('Ração Raça Dog Select', 'Opção equilibrada para cães adultos.', 'Raça Dog', 'racao-granel-cachorros', '1 kg', 10.90, 72, '/image copy 5.png', false, 1.0),
  ('Ração Magnus Todo Dia Granel', 'Praticidade e nutrição no dia a dia.', 'Magnus', 'racao-granel-cachorros', '1 kg', 9.90, 68, '/image copy 6.png', false, 1.0),
  ('Ração Magnus Chips', 'Ração crocante para cães adultos.', 'Magnus', 'racao-granel-cachorros', '1 kg', 11.90, 40, '/image copy 4.png', false, 1.0),
  ('Ração Coldog Ossinho', 'Alimento completo para cães.', 'Coldog', 'racao-granel-cachorros', '1 kg', 8.50, 46, '/image copy 5.png', false, 1.0),
  ('Ração Premier Pequeno Porte', 'Nutrição premium para cães pequenos.', 'Premier', 'racao-granel-pequeno-porte', '1 kg', 18.90, 26, '/image copy 6.png', true, 1.0),
  ('Ração Dog Chow Pequeno Porte', 'Alimento para cães pequenos.', 'Dog Chow', 'racao-granel-pequeno-porte', '1 kg', 13.90, 32, '/image copy 4.png', false, 1.0),
  ('Ração Origens Sênior', 'Cuidado especial para cães idosos.', 'Origens', 'racao-granel-pequeno-porte', '1 kg', 16.90, 20, '/image copy 5.png', false, 1.0),
  ('Ração Nutrigula Filhote', 'Crescimento forte e saudável.', 'Nutrigula', 'racao-granel-filhotes', '1 kg', 9.90, 50, '/image copy 6.png', true, 1.0),
  ('Ração Papita Filhote', 'Nutrição completa para filhotes.', 'Papita', 'racao-granel-filhotes', '1 kg', 8.90, 45, '/image copy 4.png', false, 1.0),
  ('Ração Magnus Filhote', 'Desenvolvimento com sabor e energia.', 'Magnus', 'racao-granel-filhotes', '1 kg', 12.90, 35, '/image copy 5.png', false, 1.0),
  ('Ração Origens Filhote', 'Qualidade premium para filhotes.', 'Origens', 'racao-granel-filhotes', '1 kg', 17.90, 22, '/image copy 6.png', false, 1.0),
  ('Areia Clear Cats Comum', 'Areia higiênica para gatos.', 'Clear Cats', 'areia-higienica', '4 kg', 14.90, 36, '/image copy 4.png', true, 4.0),
  ('Areia Clear Cats Perfumada', 'Controle de odores com perfume suave.', 'Clear Cats', 'areia-higienica', '4 kg', 17.90, 28, '/image copy 5.png', false, 4.0),
  ('Areia Clear Cats Extra Fina', 'Grãos finos para maior conforto.', 'Clear Cats', 'areia-higienica', '4 kg', 19.90, 24, '/image copy 6.png', false, 4.0),
  ('Shampoo Luky Dog Filhote', 'Higiene suave para filhotes.', 'Luky Dog', 'higiene-banho', '500 ml', 19.90, 18, '/image copy 4.png', true, 0.5),
  ('Shampoo Luky Dog Hipoalergênico', 'Fórmula delicada para peles sensíveis.', 'Luky Dog', 'higiene-banho', '500 ml', 22.90, 15, '/image copy 5.png', false, 0.5),
  ('Shampoo Matacura', 'Shampoo e condicionador para cães.', 'Matacura', 'higiene-banho', '200 ml', 14.90, 20, '/image copy 6.png', false, 0.3),
  ('Sabonete Matacura Sarnicida', 'Proteção e higiene contra parasitas.', 'Matacura', 'higiene-banho', '90 g', 9.90, 25, '/image copy 4.png', false, 0.2),
  ('Shampoo Clorexidina', 'Higiene antisséptica para pets.', 'Ibasa', 'higiene-banho', '200 ml', 21.90, 12, '/image copy 5.png', false, 0.3),
  ('Alimento para Canário', 'Mistura para criadores de canário.', 'Reino das Aves', 'passaros', '500 g', 9.90, 40, '/image copy 6.png', true, 0.5),
  ('Alimento para Papagaio', 'Alimento completo para papagaios.', 'Nutriaves', 'passaros', '500 g', 12.90, 30, '/image copy 4.png', false, 0.5),
  ('Extrusado para Calopsita', 'Alimento extrusado para calopsitas.', 'Almeida''s', 'passaros', '400 g', 15.90, 22, '/image copy 5.png', false, 0.4),
  ('Alimento para Periquito', 'Mistura selecionada para periquitos.', 'Reino das Aves', 'passaros', '200 g', 6.90, 45, '/image copy 6.png', false, 0.2)
) AS v(nome, descricao, marca, slug, peso_volume, preco, estoque, foto_url, destaque, peso_frete)
JOIN categorias c ON c.slug = v.slug
WHERE NOT EXISTS (
  SELECT 1 FROM produtos p WHERE p.nome = v.nome AND p.marca = v.marca
);
