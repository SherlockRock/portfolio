// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  // Public URL; used for canonical and og:url tags. Update when a custom domain is set up.
  site: "https://portfolio-production-ca909c28.up.railway.app",
  // Links marked data-astro-prefetch (the Patch notes | Resume switch) load on hover,
  // so flipping between the two pages is near-instant.
  prefetch: true,
});
