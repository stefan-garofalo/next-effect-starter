import type { PageDoc } from "./types";

// The site's pages, in code. Edit them here, or swap this module for a CMS or
// database read behind the readers in src/entities/page/remote/server.ts.
export const PAGES: readonly PageDoc[] = [
  {
    slug: "home",
    title: "Home",
    description: "A Next.js 16 starter with Effect, XState and TanStack Query.",
    updatedAt: "2026-12-03",
    blocks: [
      {
        blockType: "hero",
        title: "Build on a stack that stays tidy.",
        body: "Next.js 16 with Cache Components, shadcn/ui on Base UI and Tailwind 4. Client logic runs on Effect, XState and TanStack Query.",
        links: [
          { label: "About this starter", href: "/about" },
          { label: "Contact", href: "/contact" },
        ],
      },
      {
        blockType: "content",
        title: "What is inside",
        body: [
          "Every page is prerendered from the content in src/server/pages/content.ts.",
          "Press Cmd/Ctrl+K to search the pages: the search is the reference island for XState, TanStack Query and Effect working together.",
        ],
      },
    ],
  },
  {
    slug: "about",
    title: "About",
    description: "How the starter is organized.",
    updatedAt: "2026-12-03",
    blocks: [
      {
        blockType: "content",
        title: "About",
        body: [
          "The code follows a fixed frontend layer model: app, composition, features, entities, modules and ui, plus server.",
          "Managed oxlint enforces the layers and the async data rules; oxfmt formats every file.",
        ],
      },
    ],
  },
  {
    slug: "contact",
    title: "Contact",
    description: "Get in touch.",
    updatedAt: "2026-12-03",
    blocks: [
      {
        blockType: "content",
        title: "Contact",
        body: ["Replace this page with your own contact details."],
      },
    ],
  },
];
