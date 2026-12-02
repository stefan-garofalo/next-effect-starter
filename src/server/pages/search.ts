import type { PageDoc, PageSummary } from "./types";

export const SEARCH_LIMIT = 8;

export const findPage = (pages: readonly PageDoc[], slug: string): PageDoc | null =>
  pages.find((page) => page.slug === slug) ?? null;

// Pages whose title contains the term, ignoring case; at most SEARCH_LIMIT.
export const searchPages = (pages: readonly PageDoc[], term: string): PageSummary[] => {
  const needle = term.trim().toLocaleLowerCase();
  if (needle === "") {
    return [];
  }
  return pages
    .filter((page) => page.title.toLocaleLowerCase().includes(needle))
    .slice(0, SEARCH_LIMIT)
    .map(({ title, slug }) => ({ title, slug }));
};
