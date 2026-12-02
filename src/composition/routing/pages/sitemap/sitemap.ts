import type { MetadataRoute } from "next";
import { getPublishedPages } from "@/entities/page/remote/server";
import { env } from "@/env";
import { pagePath } from "@/server/pages";

const toAbsoluteUrl = (path: string): string =>
  new URL(path, env.NEXT_PUBLIC_FRONTEND_URL).toString();

// Prerendered with the pages. With content from a CMS or database, add
// `await connection()` (next/server) so new pages appear without a deploy.
export const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const pages = await getPublishedPages();
  return pages.map((page) => ({
    url: toAbsoluteUrl(pagePath(page.slug)),
    lastModified: page.updatedAt,
  }));
};
