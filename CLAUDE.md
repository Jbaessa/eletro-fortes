# Electro Fortes — Landing Page

## Stack
- **Frontend:** Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Backend/DB:** Supabase (PostgreSQL + Storage)
- **Deploy:** Vercel

## Cores da marca
- Navy: `#0F3D73` (fundo hero, header, footer, CTAs secundários)
- Orange: `#F7941E` (CTAs principais, badges, acentos)
- Branco: `#FFFFFF` (fundo secções de conteúdo)

## Estrutura de páginas
- `/` — Home (hero, serviços, portfólio destaque, testemunhos, CTA)
- `/servicos` — Listagem completa de serviços com detalhes
- `/portfolio` — Galeria filtrável por categoria
- `/sobre` — Empresa, equipa, valores, cobertura geográfica
- `/contacto` — Formulário de solicitação + info de contacto

## Componentes partilhados
- `components/Header.tsx` — Header fixo com navegação e CTA
- `components/Footer.tsx` — Rodapé com barra de contacto laranja
- `components/WhatsAppButton.tsx` — Botão flutuante WhatsApp

## Configuração Supabase
1. Copia `.env.local.example` → `.env.local`
2. Preenche com as chaves do teu projeto Supabase
3. Corre `schema.sql` no SQL Editor do Supabase Dashboard

## API Routes
- `POST /api/service-requests` — Grava pedido de serviço na tabela `service_requests`
  - Funciona mesmo sem Supabase configurado (devolve referência mock)

## Tabelas Supabase
- `service_requests` — Pedidos de serviço submetidos pelo formulário
- `portfolio_items` — Itens do portfólio (seed incluído no schema.sql)

## Fases de desenvolvimento
- [x] Fase 1: Estrutura + identidade visual
- [x] Fase 2: Formulário funcional + Supabase
- [x] Fase 3: Portfólio dinâmico
- [ ] Fase 4: Painel admin simples
- [ ] Fase 5: Domínio próprio + SEO avançado + WhatsApp Business

## Correr localmente
```bash
cd "C:/Users/Administrador/eletro-fortes"
cp .env.local.example .env.local
# editar .env.local com as chaves Supabase
npm run dev
```
Abre em http://localhost:3000

## Deploy Vercel
```bash
vercel --prod
# ou liga ao repositório GitHub no Vercel Dashboard
```
Adicionar as variáveis de ambiente no Vercel Dashboard → Settings → Environment Variables.
