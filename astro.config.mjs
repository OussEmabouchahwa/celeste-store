import process from "node:process";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { site } from "./src/data/site";

export default defineConfig({
  site: process.env.ASTRO_SITE || site.url,
  base: process.env.ASTRO_BASE || "/",
  output: "static",
  integrations: [sitemap()],
  image: {
    responsiveStyles: false,
  },
});
