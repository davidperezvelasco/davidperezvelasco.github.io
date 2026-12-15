// Verificación de la portada actual: presentación personal, habilidades, secciones y proyectos visibles.
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const page = (p) => (existsSync(join(dist, p)) ? readFileSync(join(dist, p), "utf8") : "");
const checks = [];
const add = (name, ok) => checks.push({ name, ok });

const home = page("index.html");
const en = page("en/index.html");
const section = (id) => (home.split(`id="${id}"`)[1] ?? "").split("</section>")[0];

add("home construida", home.length > 0);
add("hero: nombre y presentación", home.includes("David Pérez Velasco") && home.includes("Ingeniero Informático"));
add("hero: enlace al CV", home.includes('href="/David-Perez-Velasco-CV.pdf"'));
add("portada: secciones principales", ["sobre-mi", "habilidades", "experiencia", "formacion", "proyectos"].every((id) => home.includes(`id="${id}"`)));
add("portada: contacto en el pie", home.includes('id="contacto"'));
add("habilidades: cuatro grupos como en el CV", ["Lenguajes", "Tecnologías", "Herramientas", "Conocimientos"].every((name) => section("habilidades").includes(name)));
add("proyectos: selección ordenada de más a menos completo", (() => {
  const bloque = section("proyectos");
  const slugs = ["facylf", "radar-ia", "cdmplab", "testario", "compra-alimentacion", "documentchain"];
  const pos = slugs.map((slug) => bloque.indexOf(`/proyectos/${slug}/`));
  return pos.every((x) => x >= 0) && pos.every((x, k) => k === 0 || x > pos[k - 1]);
})());
add("portada: sin proyectos ocultos ni retirados", !["agentlab", "airport-fx", "cue-digital", "garmin", "pulso", "RadioPV", "chollos", "genealog"].some((slug) => home.includes(`/proyectos/${slug}/`)));
add("portada: sin etiquetas de estado", !["Proyectos en marcha", "En desarrollo", "Terminado y usable", "status-badge"].some((texto) => home.includes(texto)));
add("portada: sin sección Método genérica", !home.includes('id="metodo"'));
add("agent-first: llms.txt", existsSync(join(dist, "llms.txt")));
add("agent-first: JSON-LD", home.includes("application/ld+json"));
add("EN: portada traducida", en.includes("David Pérez Velasco") && en.includes("Computer Engineer") && en.includes('href="/David-Perez-Velasco-CV-en.pdf"') && en.includes("Technical skills"));

const failed = checks.filter((c) => !c.ok);
for (const c of checks) console.log(`${c.ok ? "PASS" : "FAIL"}  ${c.name}`);
console.log(`\n${checks.length - failed.length}/${checks.length} comprobaciones`);
process.exit(failed.length === 0 ? 0 : 1);
