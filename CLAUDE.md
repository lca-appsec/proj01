# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Project: FrontAITest

## Tech Stack
- Next.js 16 (App Router), React 19, TypeScript
- TailwindCSS 4, shadcn/ui
- React Hook Form + Zod (validação)
- Server Component First

## Commands
- `npm run dev` — servidor local (porta 3000)
- `npm run build` — build de produção
- `npm run type-check` — verificar tipos TypeScript
- `npm run test -- [filename]` — rodar testes de um arquivo específico
- `npm run test:watch` — testes em modo watch

## Architecture

### Page Structure Pattern
Cada feature/página segue este padrão:
```
/app/[feature]/
├── page.tsx                    # Server Component (ponto de entrada)
├── _components/                # Componentes específicos da página
│   └── content.tsx            # Client Component com interatividade
├── _actions/                   # Server Actions com validação Zod
│   └── action-name.ts
└── _data-access/              # Data Access Layer
    └── get-data.ts
```

Ver exemplo completo em `/app/dashboard/`

### Componentes
- `components/ui/` — primitivos reutilizáveis (Button, Input, Label, Form + React Hook Form)
- `components/` — componentes de feature reutilizáveis em múltiplas páginas
- `_components/` — componentes específicos de uma página (dentro da pasta da página)

### Server Actions & Validação
- Todos os Server Actions ficam em `_actions/`
- Use Zod para validar inputs: `const schema = z.object({...})`
- Retorne tipos consistentes: `{success: boolean, message?: string, errors?: Record<string, string[]>}`

### Data Access Layer (DAL)
- Funções para buscar dados ficam em `_data-access/`
- Encapsulam lógica de BD e autenticação
- Reutilizáveis em diferentes páginas

### Global Directories
- `lib/` — helpers, clients (supabase, stripe), configurações
- `types/` — tipos globais e schemas Zod compartilhados
- `actions/` — Server Actions globais (menos comum, prefira `_actions/`)

## Code Style
- NEVER use `any` explícito — usar `unknown` + type guard
- Imports: ES modules (import/export), sem require()
- Tailwind only — sem CSS inline, sem styled-components
- Novos design tokens vão em `tailwind.config.ts` antes de usar
- Nomes de arquivo: kebab-case. Componentes: PascalCase

## Environment Variables
- `NEXT_PUBLIC_*` apenas para valores seguros no client
- Segredos (DB, API keys) apenas em Server Actions ou Route Handlers
- Copiar `.env.example` para `.env.local` ao clonar

## Workflow
- ALWAYS run `npm run type-check && npm run lint` após uma série de mudanças
- Rodar um teste por vez, não o suite completo: `npm run test -- NomeDoArquivo`
- Branch naming: `feat/`, `fix/`, `chore/` + descrição em kebab-case
- Commits em inglês, imperativo: "add OAuth callback handler"

## Security & Best Practices

### Security Scanning
- Use Veracode MCP para análise de segurança: `npx veracode-scan`
- Nunca commitar dados sensíveis (credentials, tokens, keys)
- Use `NEXT_PUBLIC_*` apenas para valores públicos
- Segredos vão em Server Actions, Route Handlers ou variáveis de ambiente

### Forms & Validation
- Use React Hook Form + Zod (veja exemplo em `/app/dashboard/_components/profile-form.tsx`)
- Sempre validar no servidor em Server Actions
- Retornar erros estruturados: `{success: boolean, errors?: Record<string, string[]>}`

### Testing
- Jest + React Testing Library para unit e integration tests
- Testes de Server Actions testam a lógica de negócio
- Testes de componentes focam em interatividade do usuário
- Exemplo: `/app/dashboard/__tests__/`

## Common Gotchas
- `revalidatePath()` e `revalidateTag()` só funcionam em Server Actions/Route Handlers
- Middleware em `middleware.ts` na raiz — não dentro de `app/`
- Supabase client no server: usar `createServerClient` (cookies). No client: `createBrowserClient`
- Imagens externas precisam de domínio autorizado em `next.config.ts` (remotePatterns)
- Não hardcode dados sensíveis — use constantes ou env vars para dados de demo