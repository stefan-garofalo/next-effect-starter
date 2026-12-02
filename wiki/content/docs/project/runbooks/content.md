---
title: Content
description: Where pages and navigation live, how they render, and how to move them to a CMS or database
surface: project
permission: project
---

## Model

Content lives in code, in the `server/` layer:

- **Pages:** `src/server/pages/content.ts` (`PAGES`). Each page has a `slug`, `title`, optional `description`, an `updatedAt` date for the sitemap, and `blocks`. The block types are in `src/server/pages/types.ts`: `hero` (title, intro, up to two links) and `content` (title, anchor, paragraphs). The page with slug `home` is served at `/`; every other page at `/<slug>`.
- **Navigation:** `src/server/site/index.ts` (`SITE_HEADER`, `SITE_FOOTER`).

Routes and components never import that content directly. They read it through the server readers in `src/entities/page/remote/server.ts` (`getPageBySlug`, `getPublishedPages`) and `src/entities/site/remote/server.ts` (`getHeader`, `getFooter`).

## Rendering

`next.config.ts` sets `cacheComponents: true`. The content is static, so the build prerenders every page, its metadata and `sitemap.xml`. `src/app/layout.tsx` sets `ensureStatic = "navigation"`: the build fails when a page needs request-time work.

The browser page search (`src/features/site-search`) reads `GET /api/pages/search?q=<term>` (`src/server/pages/server.ts`), which matches titles in the same content.

## Add a page or a block type

- **Page:** add an entry to `PAGES`. `generateStaticParams` picks it up on the next build.
- **Block type:** add its interface to `PageBlock` in `src/server/pages/types.ts`, a view in `src/entities/page/views/`, and a case in `page-blocks.tsx`.

## Move content to a CMS or database

1. Add the client under `src/integrations/<name>/` (or a `src/server/<name>/` domain for server-only access).
2. Make each reader in `entities/*/remote/server.ts` a `"use cache"` function with `cacheLife("max")` and a `cacheTag` per resource, mapping the CMS documents to the types in `src/server/pages/types.ts`.
3. Revalidate on edit: a webhook route handler under `src/app/api/` that checks a shared secret and calls `revalidateTag(tag, { expire: 0 })`.
4. Point `src/server/pages/server.ts` at the CMS search, or give `remotePageSource` a CMS endpoint.
5. Add `await connection()` to the sitemap so new pages appear without a deploy, and keep `atLeastOneSlug` for an empty CMS.

Update this runbook and the [deploy runbook](./deploy-vercel.md) with the new variables in the same change.
