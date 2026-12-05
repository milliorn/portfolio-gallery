import { AstroPWAIntegration as AstroPWA } from "@vite-pwa/astro";

import netlify from "@astrojs/netlify";
import sitemap from "@astrojs/sitemap";

import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://milliorn-portfolio.netlify.app", // ← helpful for meta helpers, RSS, SEO
  output: "server",
  adapter: netlify({
    // https://docs.astro.build/en/guides/integrations-guide/netlify/#caching-pages
    cacheOnDemandPages: true,
  }),
  // https://docs.astro.build/en/guides/integrations-guide/netlify/#netlify-image-cdn-support
  image: {
    domains: ["picsum.photos"],
  },
  integrations: [
    AstroPWA({
      registerType: "autoUpdate",
      // Pages are server-rendered, so there is no precached "/" to fall back to
      workbox: { navigateFallback: null },
      manifest: {
        name: "Scott Milliorn Portfolio",
        short_name: "Milliorn",
        description: "My Professional Portfolio, Scott Milliorn",
        theme_color: "#000000",
        background_color: "#ffffff",
        icons: [
          {
            src: "/pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/nintendo2.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any",
          },
        ],
      },
    }),
    sitemap({
      i18n: {
        // https://docs.astro.build/en/guides/integrations-guide/sitemap/#i18n
        defaultLocale: "en", // All urls that don't contain `es` or `fr` after `https://website.com/` will be treated as default locale, i.e. `en`
        locales: {
          en: "en-US", // The `defaultLocale` value must present in `locales` keys
        },
      },
    }),
  ],
});
