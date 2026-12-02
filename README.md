# Next Effect Starter

A Next.js 16 starter deployed on Vercel. The UI uses shadcn/ui on Base UI and Tailwind 4. Client logic runs on Effect v4, XState v5 and TanStack Query.

## What is inside

- **Content**: pages (blocks `hero`, `content`) and the header and footer navigation live in code, in `src/server/pages/content.ts` and `src/server/site/`. The readers in `src/entities/*/remote/server.ts` are the seam where a CMS or database plugs in later.
- **Rendering**: Cache Components. Every page, its metadata and the sitemap prerender to static output; the build fails on request-time work in the site layout.
- **Client logic**: every async read goes through the TanStack Query cache. Entities expose `queryOptions` whose `queryFn` runs an Effect program (typed errors, Schema decoding) through `effectQueryFn`. XState machines own the flows and read only through `fromQuery`, so leaving a state cancels the query, its Effect and its request. Lint rejects `fetch`, ad-hoc promise actors and Effect runs outside that path. The reference island is `src/features/site-search` (Cmd/Ctrl+K), which reads `GET /api/pages/search`.
- **Structure and lint**: the fixed frontend layer model (`app` → `composition` → `features` → `entities` → `modules` → `integrations` → `ui`, plus `server`), enforced by managed oxlint with every `hi` asset and type-aware rules on tsrs. Oxfmt formats; the lefthook commit gate runs both on staged files.
- **i18n**: `en` and `it` UI dictionaries. `SITE_LANG` in `src/modules/i18n/config.ts` picks the site language.
- **Harness**: `hi` baseline with skills, rules, hooks and subagents in `.agents/` and `.devpunks/`, plus a Fumadocs project wiki in `wiki/`.

## Start

```bash
bun install
cp .env.example .env    # optional: every variable has a local default
bun run dev
```

The runbooks in `wiki/content/docs/project/runbooks/` cover local setup, deploying to Vercel and editing content.

## Commands

| Command                                               | Does                                            |
| ----------------------------------------------------- | ----------------------------------------------- |
| `bun run dev`                                         | Dev server (HTTPS)                              |
| `bun run typecheck` / `bun run lint` / `bun run test` | Types, managed oxlint (tsrs type-aware), vitest |
| `bun run format`                                      | Format with oxfmt                               |
| `bun run build`                                       | Production build                                |
| `bun run next:typegen`                                | Regenerate typed routes after a route change    |

## Make it yours

1. Rename `name` in `package.json`.
2. Set `NEXT_PUBLIC_APP_NAME`, and `SITE_LANG` if the site is Italian.
3. Replace the pages in `src/server/pages/content.ts` and the navigation in `src/server/site/index.ts`.
4. Restyle through the theme variables in `src/app/globals.css`.
5. Run `hi init` to set the backlog project URL, then `hi check`.
