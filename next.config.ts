import type { NextConfig } from "next";
import { HOME_SLUG } from "./src/server/pages";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: { root: import.meta.dirname },
  typedRoutes: true,
  // The home page lives at "/" only; its slug as a path is an old address.
  redirects: () =>
    Promise.resolve([{ source: `/${HOME_SLUG}`, destination: "/", permanent: true }]),
  images: {
    formats: ["image/webp", "image/avif"],
  },
};

export default nextConfig;
