# Mundo dos Animais

Site responsivo para a loja Mundo dos Animais, com catálogo de produtos, carrinho, pedido pelo WhatsApp, cálculo de frete, informações da loja e painel administrativo.

## Recursos

- **Catálogo completo**: produtos organizados por categorias, busca textual e filtro por faixa de preço
- **Carrinho lateral**: persistência em `localStorage`, quantidade, remoção, subtotal e total
- **Pedido via WhatsApp**: mensagem formatada com itens, valores, frete (se calculado) e tipo de entrega
- **Cálculo de frete**: CEP → ViaCEP → Nominatim (OpenStreetMap) → distância da loja → regra configurável
- **Painel administrativo** (`/admin`): login com senha (`racaoadm`), CRUD de produtos e categorias, upload de foto (base64), configuração de frete e WhatsApp
- **Seções institucionais**: hero, categorias, sobre a loja (mapa, horários), entrega, depoimentos, contato
- **Animações**: `IntersectionObserver` para fade/slide, scroll suave, navbar que some/roala
- **Acessibilidade**: foco visível, contraste, `alt` nas imagens, ARIA labels
- **Responsivo**: mobile-first, menu hambúrguer, grid fluido

## Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Estilo**: Tailwind CSS (design system verde/branco)
- **Ícones**: Lucide React
- **Backend/Banco**: Supabase (PostgreSQL + Row Level Security + Edge Functions)
- **Deploy**: Vercel / Netlify / qualquer host estático + Supabase

## Estrutura de Pastas

```
src/
├── components/       # Componentes reutilizáveis (Navbar, CartDrawer, FreteCalculator, Footer, admin/)
├── contexts/         # CartContext (estado global do carrinho)
├── hooks/            # useHorarioLoja, useIntersectionObserver, useScrollDirection
├── lib/              # supabase.ts (cliente Supabase)
├── pages/            # AdminPage
├── sections/         # Seções da home (HeroBanner, CategoriasSection, ProdutosSection, SobreSection, EntregaSection, DepoimentosSection, ContatoSection)
├── types/            # database.ts (tipos TypeScript do Supabase)
├── App.tsx           # Roteamento simples: /admin ou loja
├── main.tsx          # Entrada
└── index.css         # Tailwind + estilos globais (scrollbar, animações, foco)
```

## Instalação

### 1. Clone e instale dependências

```bash
cd passarinho-main
npm install
```

### 2. Configure o Supabase

1. Crie um projeto no [Supabase Dashboard](https://supabase.com/dashboard)
2. Vá em **Settings → API** e copie:
   - `Project URL` → `VITE_SUPABASE_URL`
   - `anon public` key → `VITE_SUPABASE_ANON_KEY`
3. No **SQL Editor**, execute as migrações em ordem:
   - `supabase/migrations/20261223202824_create_mundoanimais_schema.sql`
   - `supabase/migrations/20261223204327_seed_mundoanimais_catalogo.sql`
4. Em **Edge Functions**, crie uma função chamada `calcular-frete` e cole o conteúdo de `supabase/functions/calcular-frete/index.ts`
5. Na função, vá em **Settings → Secrets** e adicione:
   - `SUPABASE_URL` (mesmo do passo 2)
   - `SUPABASE_SERVICE_ROLE_KEY` (chave `service_role`, **não** a anon)

### 3. Variáveis de ambiente locais

Copie o exemplo e preencha:

```bash
cp .env.example .env
```

Edite `.env`:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anonima
```

### 4. Rode em desenvolvimento

```bash
npm run dev
```

Acesse `http://localhost:5173`

### 5. Build de produção

```bash
npm run build
```

A pasta `dist/` contém os arquivos estáticos prontos para deploy.

## Deploy

### Vercel (recomendado)

1. Importe o repositório no Vercel
2. Adicione as variáveis de ambiente (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)
3. Deploy automático

### Netlify

1. Conecte o repositório
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Adicione as variáveis de ambiente

### Supabase (Edge Function)

A função `calcular-frete` deve ser deployada via CLI ou Dashboard:

```bash
supabase functions deploy calcular-frete
```

## Configuração do Frete

No painel admin (`/admin`), aba **Frete e loja**, ajuste:

| Campo | Descrição | Padrão |
|-------|-----------|--------|
| Taxa fixa (R$) | Valor base cobrado em qualquer entrega | 5,00 |
| Até quantos km (km) | Raio onde só a taxa fixa é cobrada | 5 |
| Valor por km extra (R$) | Adicional por km além do raio base | 2,00 |
| Distância máxima (km) | Limite de atendimento | 30 |
| WhatsApp com DDI | Número para pedidos (ex: 5581988143185) | 5581988143185 |

A regra: **taxa fixa** até `km_base`; acima disso, **taxa fixa + (km - km_base) × preço_km_extra**.

## Painel Administrativo

- Acesse `/admin`
- Senha padrão: `racaoadm` (altere na tabela `configuracoes`, chave `admin_senha`)
- Sessão salva em `sessionStorage` (expira ao fechar a aba)
- Abas: **Produtos**, **Categorias**, **Frete e loja**
- Fotos: upload converte para base64 (até 2 MB) ou cole URL externa

## Geração de Assets (Favicons + OG Image)

Abra no navegador:

```
http://localhost:5173/generate-assets.html
```

1. Carregue a logo (ou use a padrão)
2. Clique em **Gerar Imagem OG** → **Baixar og-image.png** → salve em `public/`
3. Clique em **Gerar Favicons** → **Baixar favicons.zip** → extraia em `public/`
4. O `index.html` já referencia os arquivos corretos

## Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run preview` | Preview do build local |
| `npm run lint` | ESLint |
| `npm run typecheck` | Verificação de tipos TypeScript |

## Personalização

### Cores da marca

Edite `tailwind.config.js` → `theme.extend.colors.brand` e `green`.

### Horários da loja

Edite `src/hooks/useHorarioLoja.ts` (fuso `America/Sao_Paulo`).

### Categorias iniciais

Edite a migration `supabase/migrations/20261223204327_seed_mundoanimais_catalogo.sql`.

### Textos das seções

Cada arquivo em `src/sections/` contém o conteúdo da respectiva seção.

## Acessibilidade

- Scrollbar verde/branca customizada
- `focus-visible` com anel verde
- `alt` em todas as imagens
- ARIA labels em botões de ícone
- Contraste WCAG AA nas cores do design system

## Licença

Uso interno da loja Mundo dos Animais.