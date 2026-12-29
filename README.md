# FrontAITest

A modern web application built with **Next.js 16**, **React 19**, **TypeScript**, and **TailwindCSS 4**.

## Quick Start

### Prerequisites
- Node.js 18+ (recommended: 20+)
- npm or yarn

### Installation

1. Clone the repository
2. Copy `.env.example` to `.env.local` and configure variables:
   ```bash
   cp .env.example .env.local
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` — Start development server (port 3000)
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run lint` — Run ESLint (strict, no warnings allowed)
- `npm run type-check` — Run TypeScript type checking
- `npm run test` — Run tests
- `npm run test:watch` — Run tests in watch mode

## Project Structure

```
proj01/
├── app/                  # Next.js App Router
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── (groups)/        # Grouped routes (optional)
├── components/
│   ├── ui/              # Reusable UI primitives (shadcn/ui)
│   └── [feature]/       # Feature-specific components
├── lib/                 # Utilities, clients, helpers
│   └── utils.ts         # Common utility functions
├── styles/              # Global styles
│   └── globals.css      # Tailwind directives
├── types/               # Global types and Zod schemas
│   └── index.ts
├── actions/             # Server Actions (not yet created)
├── middleware.ts        # Next.js middleware
├── tailwind.config.ts   # TailwindCSS configuration
├── tsconfig.json        # TypeScript configuration
└── CLAUDE.md            # AI assistant guidelines
```

## Code Guidelines

### TypeScript
- Never use `any` — use `unknown` with type guards
- Always run type checking: `npm run type-check`

### Styling
- **TailwindCSS only** — no inline styles or CSS modules
- Use the `cn()` utility from `lib/utils.ts` to conditionally merge classes
- New design tokens must be added to `tailwind.config.ts` before use

### Components
- **Server Components by default** — use `'use client'` only when necessary (hooks, events, browser APIs)
- File naming: `kebab-case` (e.g., `button-group.tsx`)
- Component naming: `PascalCase`

### Server Actions & Data
- Mutations via Server Actions in `actions/` directory
- **Never call database directly from Client Components**
- Use `revalidatePath()` and `revalidateTag()` only in Server Actions or Route Handlers

### Environment Variables
- Prefix client-safe values with `NEXT_PUBLIC_`
- Keep secrets (API keys, database URLs) in Server Actions/Route Handlers only
- Never commit `.env.local`

## Workflow

1. Create a feature branch: `git checkout -b feat/feature-name`
2. Make changes and ensure code quality:
   ```bash
   npm run type-check && npm run lint
   ```
3. Run tests for affected files:
   ```bash
   npm run test -- FileName
   ```
4. Commit with clear, imperative messages in English:
   ```bash
   git commit -m "add OAuth callback handler"
   ```
5. Push and open a pull request

## Deployment

This project is ready to deploy on **Vercel** (recommended for Next.js):

```bash
vercel deploy
```

For other platforms, build and start:
```bash
npm run build
npm run start
```

## Common Gotchas

- `revalidatePath()` and `revalidateTag()` only work in Server Actions/Route Handlers
- Middleware must be in `middleware.ts` at the root (not inside `app/`)
- External images require domain authorization in `next.config.ts`
- Always use `type` import for TypeScript types to avoid bundle bloat

## Need Help?

Refer to [CLAUDE.md](./CLAUDE.md) for detailed development guidelines.
