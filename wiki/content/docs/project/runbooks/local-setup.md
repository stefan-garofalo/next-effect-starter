---
title: Local setup
description: Run the app on your machine
surface: project
permission: project
---

## Requirements

- Bun.

## 1. Install

```bash
bun install
```

## 2. Set the environment (optional)

```bash
cp .env.example .env
```

Every variable has a local default:

| Variable                   | Local value                                                                            |
| -------------------------- | -------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_APP_NAME`     | the site name; default `Next Effect Starter`                                           |
| `NEXT_PUBLIC_FRONTEND_URL` | the URL where `bun run dev` serves the app; default `http://localhost:3000`            |
| `NO_INDEX`                 | `true` adds `noindex` and a disallow-all `robots.txt`; empty or `false` lets robots in |

## 3. Run

```bash
bun run dev
```

`dev` runs `next dev --experimental-https`, so the app serves over HTTPS with a local certificate.

## Language

The public site has one language and no locale routing. `SITE_LANG` in `src/modules/i18n/config.ts` selects it (default `en`). The UI strings for each language are in `src/modules/i18n/dictionaries/`.

## Content

Pages and navigation live in code. See [Content](./content.md).

## Check, lint and format

```bash
bun run typecheck   # tsc
bun run lint        # managed oxlint: every hi lint asset, type-aware rules on tsrs
bun run test        # vitest
bun run format      # oxfmt
```

`oxlint.config.ts` is built by `hi update` from `.devpunks/settings.json` (`lint.scopes`, `lint.exclude`, `lint.typeAwareBackend: "tsrs"`); project rules go in `oxlint.local.ts`. The lefthook commit gate runs lint and `oxfmt --check` on staged files. CLI-owned files (`src/ui/components/`) are excluded from both.
