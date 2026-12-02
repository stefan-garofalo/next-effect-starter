import { describe, expect, it } from "vitest";
import { findPage, SEARCH_LIMIT, searchPages } from "./search";
import type { PageDoc } from "./types";

const page = (slug: string, title: string): PageDoc => ({
  slug,
  title,
  updatedAt: "2026-12-03",
  blocks: [],
});

const PAGES = [page("home", "Home"), page("about", "About us"), page("contact", "Contact")];

describe(findPage, () => {
  it("finds a page by slug, or null", () => {
    expect(findPage(PAGES, "about")?.title).toBe("About us");
    expect(findPage(PAGES, "missing")).toBeNull();
  });
});

describe(searchPages, () => {
  it("matches titles containing the term, ignoring case", () => {
    expect(searchPages(PAGES, " ABOUT ")).toStrictEqual([{ title: "About us", slug: "about" }]);
  });

  it("finds nothing for a blank term", () => {
    expect(searchPages(PAGES, "  ")).toStrictEqual([]);
  });

  it("returns at most the limit", () => {
    const many = Array.from({ length: SEARCH_LIMIT + 2 }, (_, index) =>
      page(`p${index}`, `Page ${index}`),
    );
    expect(searchPages(many, "page")).toHaveLength(SEARCH_LIMIT);
  });
});
