---
title: Deploy on Vercel
description: Provision production and Preview on Vercel
surface: project
permission: project
---

## Vercel login

The repo has its own Vercel CLI login. With direnv, `vercel` in the repo runs `scripts/bin/vercel`, which keeps credentials in `.vercel/cli` (gitignored). Your global login is not touched, so production resources go to the account you log in with here, not to a shared global account.

```bash
direnv allow     # once per clone
vercel login     # first time on a machine: stores the login in .vercel/cli
vercel whoami    # in the repo: the project account
```

Agents without the direnv shell hook run `direnv exec . vercel …`.

Vercel Hobby allows only non-commercial use. A commercial site needs the Pro plan.

## 1. Create the project

```bash
vercel link --yes --project <project> --scope <team>   # also connects the GitHub repo
```

`vercel.json` pins functions to `fra1`.

The app reads these variables:

| Variable                   | Value                                                                                                                    | Environments        |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| `NEXT_PUBLIC_FRONTEND_URL` | not set on Vercel: falls back to `https://` + `NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL` (the custom domain once added) | —                   |
| `NEXT_PUBLIC_APP_NAME`     | the site name                                                                                                            | all                 |
| `NO_INDEX`                 | `true` on Preview; `true` on Production until launch                                                                     | Production, Preview |

## 2. Build

`bun run build` runs `next build`, which prerenders every page from the content in code ([Content](./content.md)). Each push to the default branch deploys Production; every other branch gets a Preview.

## 3. Launch checklist

- [ ] Domain added in Vercel; redeploy (the frontend URL follows the production domain).
- [ ] `NO_INDEX` removed from Production; redeploy.
- [ ] Search console property verified; `sitemap.xml` submitted.
