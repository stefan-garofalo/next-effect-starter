export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export interface SiteHeader {
  readonly nav: readonly NavLink[];
}

export interface SiteFooter {
  // Shown instead of the app name when set.
  readonly note?: string;
  readonly links: readonly NavLink[];
}

// The site-wide navigation, in code. Swap it for a CMS or database read behind
// the readers in src/entities/site/remote/server.ts.
export const SITE_HEADER: SiteHeader = {
  nav: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};

export const SITE_FOOTER: SiteFooter = {
  links: [{ label: "Contact", href: "/contact" }],
};
