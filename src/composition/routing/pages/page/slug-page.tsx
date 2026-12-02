import type { Metadata } from "next";
import { getPageBySlug, getPublishedPages } from "@/entities/page/remote/server";
import { atLeastOneSlug, HOME_SLUG } from "@/server/pages";
import { PageTemplate, pageMetadata } from "./page-template";

interface SlugPageProps {
  params: Promise<{ slug: string }>;
}

// Every page is prerendered (/about, /contact…); an unknown slug renders the
// 404 page. "/home" redirects to "/" in next.config.ts.
export const generateSlugParams = async (): Promise<{ slug: string }[]> => {
  const pages = await getPublishedPages();
  return atLeastOneSlug(pages.flatMap((page) => (page.slug === HOME_SLUG ? [] : [page.slug])));
};

export const generateSlugMetadata = async ({ params }: SlugPageProps): Promise<Metadata> => {
  const { slug } = await params;
  return pageMetadata(await getPageBySlug(slug));
};

const pageFor = async (params: SlugPageProps["params"]) => {
  const { slug } = await params;
  return await getPageBySlug(slug);
};

export const SlugPage = ({ params }: SlugPageProps) => <PageTemplate page={pageFor(params)} />;
