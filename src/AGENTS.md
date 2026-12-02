## App Guidance

`src/` is the Next.js app, laid out in the fixed frontend layer model (`frontend-domain-structure`; the `frontend-layers` lint rules enforce it). Each layer imports only lower layers, across domains only through a domain's `index.ts`.

| Folder         | Owns                                                                                                                                                                                         |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/`         | Route files only: one-line re-exports from `composition/routing`. `app/api/pages/search` re-exports `server/pages/server.ts`.                                                                |
| `composition/` | `providers/` (the global query client), `routing/shells/site/` (root layout; the only place that selects Data Sources), `routing/pages/<page>/` (page templates, metadata, sitemap, robots). |
| `features/`    | `navigation` (header, footer, mobile menu; data arrives as promises, awaited in leaf `Suspense`), `site-search` (the reference XState machine + component).                                  |
| `entities/`    | `page` (contract, `PageSource` port, `pageSearchQuery`, block views; `remote/` browser source and `remote/server.ts` server readers), `site` (header and footer navigation).                 |
| `modules/`     | Product-free mechanics: `query` (`getQueryClient`, `effectQueryFn`), `machines` (`fromQuery`), `effect` (`AppRuntime`), `i18n` (`en`/`it`, `SITE_LANG`), `theme`.                            |
| `ui/`          | shadcn components (`components/`, CLI-owned) and primitives (`button-link`, `fonts`, `cn`).                                                                                                  |
| `server/`      | `pages` (content model, pages in code, slug routes, title search; `server.ts` = the search route handler), `site` (header and footer navigation in code).                                    |

Root file: `env.ts`. Add `integrations/` when the first third-party adapter (a CMS, analytics, payments) lands.

- **Async data:** every browser read goes through the TanStack Query cache: components use `useQuery`, machines invoke `fromQuery` (`@/modules/machines`). Effect programs run only inside `effectQueryFn`. `fetch` lives only in an entity's `remote/` Data Source or in `server/`. Lint enforces all three ([frontend state architecture](../wiki/content/docs/project/decisions/frontend-state-architecture.md)).
- **Server reads:** pages and navigation are read through the readers in `entities/*/remote/server.ts`, never from `server/` content directly. A CMS or database read goes there, as a `"use cache"` function with `cacheTag` ([content](../wiki/content/docs/project/runbooks/content.md)).
- **Effect:** import modules by path (`effect/Effect`), never from the `effect` barrel; mark the one run site with `Effect edge: <reason>`.
- **Lint and format:** `bun run lint` (managed oxlint with type-aware rules on tsrs) and `bun run format` (oxfmt). Project lint rules go in `../oxlint.local.ts`; `../oxlint.config.ts` is built by `hi update`.

Read [`../.agents/rules/index.md`](../.agents/rules/index.md) and apply every matching rule. Read [`../opensrc/README.md`](../opensrc/README.md) when work depends on third-party library behavior. When work here changes setup, contracts, env, or non-obvious behavior, update the relevant `wiki/content/docs/project/` page or runbook in the same task.

## Skills

| Skill                                                                                   | Exact trigger                                                                                                    |
| --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| [`frontend-domain-structure`](../.agents/skills/frontend-domain-structure/SKILL.md)     | Creating, moving, or importing across folders under `src/`, or fixing a `frontend-layers` lint error             |
| [`next-best-practices`](../.agents/skills/next-best-practices/SKILL.md)                 | Editing routes, layouts, metadata, route handlers, or RSC boundaries in `src/app/` or `src/composition/routing/` |
| [`next-cache-components`](../.agents/skills/next-cache-components/SKILL.md)             | Adding or changing caching, `use cache`, `cacheTag`, or revalidation                                             |
| [`tanstack-query`](../.agents/skills/tanstack-query/SKILL.md)                           | Adding or changing a query, `queryOptions`, `useQuery`/`useMutation`, or `src/modules/query/`                    |
| [`effect`](../.agents/skills/effect/SKILL.md)                                           | Writing Effect programs, schemas, Data Sources, or their tests                                                   |
| [`effect-service-design`](../.agents/skills/effect-service-design/SKILL.md)             | Adding an Effect service or a layer to `AppLayer` in `src/modules/effect/`                                       |
| [`vercel-react-best-practices`](../.agents/skills/vercel-react-best-practices/SKILL.md) | Writing or reviewing React components, data fetching, or bundle-affecting imports                                |
| [`vercel-composition-patterns`](../.agents/skills/vercel-composition-patterns/SKILL.md) | Designing component APIs, slots, compound components, or providers                                               |
| [`async-react-patterns`](../.agents/skills/async-react-patterns/SKILL.md)               | Adding Suspense, `use`, transitions, or passing promises to components                                           |
| [`design-taste-frontend`](../.agents/skills/design-taste-frontend/SKILL.md)             | Designing or restyling a public page or section                                                                  |
| [`animate`](../.agents/skills/animate/SKILL.md)                                         | Adding motion or transitions                                                                                     |
| [`review-animations`](../.agents/skills/review-animations/SKILL.md)                     | Reviewing or fixing existing motion                                                                              |
| [`mobile-native`](../.agents/skills/mobile-native/SKILL.md)                             | Touch, viewport, or safe-area behavior on phones                                                                 |
| [`shadcn`](../.agents/skills/shadcn/SKILL.md)                                           | Adding or changing components in `src/ui/components` (`components.json`)                                         |
| [`agent-browser`](../.agents/skills/agent-browser/SKILL.md)                             | Verifying user-facing behavior in a real browser                                                                 |
| [`react-doctor`](../.agents/skills/react-doctor/SKILL.md)                               | Changing React runtime APIs, or on explicit request                                                              |
| [`quality-types`](../.agents/skills/quality-types/SKILL.md)                             | Adding or changing shared TypeScript types or contracts                                                          |
| [`tdd`](../.agents/skills/tdd/SKILL.md)                                                 | Changing behavior covered by or needing a `*.test.ts(x)` (vitest)                                                |
| [`simplify`](../.agents/skills/simplify/SKILL.md)                                       | Finishing any code change in this scope                                                                          |
