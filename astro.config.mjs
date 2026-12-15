// @ts-check
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://davidperezvelasco.github.io",
  // Salida 100% estática -> apta para GitHub Pages (gratis).
  output: "static",
  trailingSlash: "always",
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    // El español vive en la raíz (/ y /proyectos/) y el inglés con prefijo (/en/).
    routing: { prefixDefaultLocale: false },
  },
  redirects: {
    "/proyectos/opofuente/": "/proyectos/testario/",
    "/en/proyectos/opofuente/": "/en/proyectos/testario/",
    "/proyectos/entrenolab/": "/proyectos/trainlab/",
    "/en/proyectos/entrenolab/": "/en/proyectos/trainlab/",
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => {
        const ruta = new URL(page).pathname;
        const ocultas = ["/privado/", "/proyectos/airport-fx/", "/proyectos/agentlab/", "/proyectos/pulso/", "/proyectos/cue-digital/", "/proyectos/garmin/", "/proyectos/opofuente/", "/proyectos/entrenolab/"];
        return !ocultas.some((r) => ruta === r || ruta.startsWith(r) || ruta === `/en${r}`);
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: { assetsInlineLimit: 0 },
  },
});
