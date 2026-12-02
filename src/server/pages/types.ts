// The content model of a page: its blocks, top to bottom. A CMS or database
// that replaces src/server/pages/content.ts returns documents of this shape.

export interface PageLink {
  readonly label: string;
  readonly href: string;
}

// The page opening: the h1, its intro and up to two links.
export interface HeroBlock {
  readonly blockType: "hero";
  readonly title: string;
  readonly body?: string;
  readonly links?: readonly PageLink[];
}

// A text section, one string per paragraph.
export interface ContentBlock {
  readonly blockType: "content";
  readonly title?: string;
  readonly anchor?: string;
  readonly body: readonly string[];
}

export type PageBlock = HeroBlock | ContentBlock;

export interface PageDoc {
  readonly slug: string;
  readonly title: string;
  readonly description?: string;
  // ISO date of the last edit: the sitemap's lastModified.
  readonly updatedAt: string;
  readonly blocks: readonly PageBlock[];
}

// A page found by title search.
export interface PageSummary {
  readonly title: string;
  readonly slug: string;
}
