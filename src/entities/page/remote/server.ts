import "server-only";
import type { PageDoc } from "@/server/pages";
import { findPage, PAGES } from "@/server/pages";

// The server readers of page content. They read the pages in code
// (src/server/pages/content.ts), so every route prerenders. To read a CMS or
// database instead, make each reader a "use cache" function with cacheLife
// and cacheTag, and revalidate the tags when the content changes.

export const getPageBySlug = async (slug: string): Promise<PageDoc | null> =>
  await Promise.resolve(findPage(PAGES, slug));

export interface PublishedPage {
  slug: string;
  updatedAt: string;
}

// Slugs and dates only: static params and the sitemap.
export const getPublishedPages = async (): Promise<PublishedPage[]> =>
  await Promise.resolve(PAGES.map(({ slug, updatedAt }) => ({ slug, updatedAt })));
