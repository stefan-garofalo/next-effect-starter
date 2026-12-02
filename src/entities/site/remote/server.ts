import "server-only";
import type { SiteFooter, SiteHeader } from "@/server/site";
import { SITE_FOOTER, SITE_HEADER } from "@/server/site";

// The site-wide navigation readers. Like the page readers, they read content
// in code; a CMS or database read goes here, behind "use cache".

export const getHeader = async (): Promise<SiteHeader> => await Promise.resolve(SITE_HEADER);

export const getFooter = async (): Promise<SiteFooter> => await Promise.resolve(SITE_FOOTER);
