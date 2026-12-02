import { createEnv } from "@t3-oss/env-nextjs";
import { type } from "arktype";

export const env = createEnv({
  server: {
    NO_INDEX: type("boolean"),
  },
  client: {
    NEXT_PUBLIC_FRONTEND_URL: type("string.url"),
    NEXT_PUBLIC_APP_NAME: type("string"),
  },
  runtimeEnv: {
    NO_INDEX: process.env.NO_INDEX === "true",
    // On Vercel, the production domain (custom once added) for every
    // environment: canonical URLs target production.
    NEXT_PUBLIC_FRONTEND_URL:
      process.env.NEXT_PUBLIC_FRONTEND_URL ??
      (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL === undefined
        ? "http://localhost:3000"
        : `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`),
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME ?? "Next Effect Starter",
  },
});
