import "server-only";
import { PAGES } from "./content";
import { searchPages } from "./search";

// GET /api/pages/search?q=<term>: the page search the browser Data Source
// (src/entities/page/remote/search.ts) reads.
export const GET = (request: Request): Response => {
  const term = new URL(request.url).searchParams.get("q") ?? "";
  return Response.json({ hits: searchPages(PAGES, term) });
};
