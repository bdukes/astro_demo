// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import remarkDescription from "./description-plugin";

const site = "https://engagesoftware.com";

// https://astro.build/config
export default defineConfig({
  integrations: [
    mdx(),
    sitemap({
      filter: (page) =>
        !page.startsWith(site + "/home/") &&
        !page.startsWith(site + "/news/post/") &&
        !page.startsWith(site + "/news/blog/") &&
        !page.startsWith(site + "/news/term/"),
    }),
  ],
  markdown: {
    remarkPlugins: [remarkDescription],
  },
  site,
  output: "static",
  trailingSlash: "always",
  cacheDir: process.env.ASTRO_CACHE_DIR || "./.caches/astro",
  image: {
    responsiveStyles: true,
    layout: "constrained",
  },
  prefetch: {
    prefetchAll: true,
  },
  experimental: {
    failOnPrerenderConflict: true,
    headingIdCompat: true,
    preserveScriptOrder: true,
    staticImportMetaEnv: true,
    clientPrerender: true,
    fonts: [
      {
        provider: fontProviders.google(),
        name: "Roboto",
        cssVariable: "--font__roboto",
        display: "swap",
        fallbacks: ["sans-serif"],
        styles: ["normal", "italic"],
        weights: [100, 300, 400, 500, 600, 700, 900],
      },
    ],
  },
});
