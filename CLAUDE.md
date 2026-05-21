# app-backstage-musical

Aplicação Next.js para gerenciamento de bastidores de musical, integrada ao Supabase.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS + shadcn/ui
- Supabase (banco de dados e autenticação)
- Vercel (deploy)

## Deploy (Vercel)

| Ambiente    | URL                                                                                              |
|-------------|--------------------------------------------------------------------------------------------------|
| Inspect     | https://vercel.com/ericsilvaas-projects/app-backstage-musical/Bfh8UxYRkJKqM3zSiZ711G9RugiH     |
| Production  | https://app-backstage-musical-150yyr4a3-ericsilvaas-projects.vercel.app                         |
| Aliased     | https://app-backstage-musical.vercel.app                                                         |

Projeto Vercel: `app-backstage-musical` (org: `ericsilvaas-projects`, id: `prj_irLa8aqYiGua41b27QAbxt0p58Rc`)

## Comandos

```bash
npm run dev       # servidor de desenvolvimento
npm run build     # build de produção
npm run lint      # lint
```

## Variáveis de ambiente

Copiar via `vercel env pull .env.local` após vincular o projeto com `vercel link`.

Chaves necessárias:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
