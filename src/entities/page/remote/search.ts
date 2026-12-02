import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";
import type { PageSource } from "../contract";
import { PageHitSchema, PageSearchError } from "../contract";

const PageHitsJson = Schema.fromJsonString(Schema.Struct({ hits: Schema.Array(PageHitSchema) }));
const decodeHits = Schema.decodeEffect(PageHitsJson);

export type Fetch = (url: string, init: RequestInit) => Promise<Response>;

// Pages whose title contains the term, from the site's search route
// (GET /api/pages/search, src/server/pages/server.ts). Raw fetch, not the
// unstable effect/http client: the fiber's signal still reaches the request.
export const makeRemotePageSource = (fetchPages: Fetch): PageSource => ({
  search: Effect.fn("PageSource.search")(function* searchPages(term: string) {
    const params = new URLSearchParams({ q: term });
    const response = yield* Effect.tryPromise({
      try: async (signal) =>
        await fetchPages(`/api/pages/search?${params}`, {
          signal,
          headers: { accept: "application/json" },
        }),
      catch: () => new PageSearchError({ reason: "request" }),
    });
    if (!response.ok) {
      return yield* new PageSearchError({ reason: "request", status: response.status });
    }
    const body = yield* Effect.tryPromise({
      try: async () => await response.text(),
      catch: () => new PageSearchError({ reason: "decode" }),
    });
    const { hits } = yield* decodeHits(body).pipe(
      Effect.mapError(() => new PageSearchError({ reason: "decode" })),
    );
    return hits;
  }),
});

export const remotePageSource = makeRemotePageSource(async (url, init) => await fetch(url, init));
