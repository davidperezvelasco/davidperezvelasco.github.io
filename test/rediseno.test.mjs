// Verificación del tema actual: claro y oscuro en papel, tipografía y estructura sobria.
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const read = (p) => (existsSync(join(dist, p)) ? readFileSync(join(dist, p), "utf8") : "");
const checks = [];
const add = (name, ok) => checks.push({ name, ok });

const home = read("index.html");
const enHome = read("en/index.html");

const cssDir = join(dist, "_astro");
const css = existsSync(cssDir)
  ? readdirSync(cssDir).filter((f) => f.endsWith(".css")).map((f) => readFileSync(join(cssDir, f), "utf8")).join("\n")
  : "";

add("tema: fondo claro en los tokens", css.includes("#faf9f5"));
add("tema: fondo oscuro en los tokens", css.includes("#111317"));
add("tema: acentos claro y oscuro", css.includes("#8c2d2d") && css.includes("#e58a84"));
add("tema: fuera Arial Black", !css.includes("Arial Black"));
add("tipografía: Space Grotesk cargada", css.includes("Space Grotesk"));
add("layout: theme-color claro y oscuro", home.includes('name="theme-color" media="(prefers-color-scheme: light)" content="#faf9f5"') && home.includes('name="theme-color" media="(prefers-color-scheme: dark)" content="#111317"'));
add("home: presentación personal primero", home.includes('id="sobre-mi"') && home.indexOf('id="sobre-mi"') < home.indexOf('id="proyectos"'));
add("home: sin efectos de la versión anterior", !["marquee-track", "bento", "aurora", "hero-line", "progress-bar", "spotlight"].some((clase) => home.includes(clase)));
add("home: lista de proyectos compacta", (home.match(/<li class="py-4">/g) || []).length === 6);
add("EN: misma estructura", enHome.includes("David Pérez Velasco") && enHome.includes('id="habilidades"') && enHome.includes('id="proyectos"'));
add("a11y: respeta prefers-reduced-motion", css.includes("prefers-reduced-motion"));

const failed = checks.filter((c) => !c.ok);
for (const c of checks) console.log(`${c.ok ? "PASS" : "FAIL"}  ${c.name}`);
console.log(`\n${checks.length - failed.length}/${checks.length} comprobaciones`);
process.exit(failed.length === 0 ? 0 : 1);
