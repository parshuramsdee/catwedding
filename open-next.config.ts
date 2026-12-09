import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// The homepage is prerendered and never revalidated, so the cache is read from the
// Worker's static assets. This avoids needing an R2 bucket or KV namespace.
export default {
  ...defineCloudflareConfig({
    incrementalCache: staticAssetsIncrementalCache,
  }),
  // `npm run build` runs the OpenNext build (so Cloudflare's default build command
  // works). OpenNext must therefore call Next directly, not `npm run build` again.
  buildCommand: "npx next build",
};
