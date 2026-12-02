import type { Metadata } from "next";
import { Suspense, use } from "react";
import type { PageDoc } from "@/entities/page";
import { PageBlocks } from "@/entities/page";
import { env } from "@/env";
import { pagePath } from "@/server/pages";
import { Missing, notFoundMetadata } from "../not-found";

interface PageContentProps {
  page: Promise<PageDoc | null>;
}

const PageContent = ({ page }: PageContentProps) => {
  const doc = use(page);
  return doc ? <PageBlocks page={doc} /> : <Missing />;
};

// A page's blocks, or the 404 page when no page has the slug. The read
// resolves at build time, so the prerendered HTML already holds the content.
export const PageTemplate = ({ page }: PageContentProps) => (
  <Suspense fallback={null}>
    <PageContent page={page} />
  </Suspense>
);

// The page title with the site name, and its description.
export const pageMetadata = (page: PageDoc | null): Metadata =>
  page
    ? {
        alternates: { canonical: pagePath(page.slug) },
        title: `${page.title} · ${env.NEXT_PUBLIC_APP_NAME}`,
        description: page.description,
      }
    : notFoundMetadata;
