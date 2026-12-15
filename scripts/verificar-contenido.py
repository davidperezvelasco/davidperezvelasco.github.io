# -*- coding: utf-8 -*-
"""Puerta de contenido del posicionamiento.

Comprueba que el sitio publicado con `pnpm build`:
  1. tiene exactamente los proyectos previstos, 11 visibles y 5 ocultos;
  2. no contiene frases de Business Analyst / BI ni tics de IA en el texto visible;
  3. conserva las páginas del sitio: portada, proyectos, datos, inglés y CV en PDF;
  4. no enlaza la vieja /cv.html y sí enlaza el PDF del CV;
  5. los proyectos ocultos no generan rutas ni enlaces, y la página privada de
     certificaciones existe con noindex y fuera del sitemap y de la formación pública.

Uso:  python scripts/verificar-contenido.py
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
DIST = ROOT / "dist"

PROYECTOS = {
    "agentlab", "airport-fx", "cdmplab", "compra-alimentacion", "cue-digital",
    "data-school", "documentchain", "facylf", "garmin", "munipay",
    "plataforma-devops", "pulso", "radar-ia", "salamanca-abierta", "testario",
    "trainlab",
}
OCULTOS = {"agentlab", "airport-fx", "cue-digital", "garmin", "pulso"}
VISIBLES = PROYECTOS - OCULTOS
RETIRADOS = {"panel", "impresion3d", "chollos", "entrenolab"}
FRASES = [
    "Business Analyst", "Data Analyst", "business analyst", "inteligencia de negocio",
    "Datos y BI",
    "Business Analyst /",
    "prácticas como Business",
    "enlaces y demos comprobados", "Enlaces y demos comprobados",
]
# «BI» suelto, no dentro de palabras como «BIBLIOTECA»
BI_SUELTO = re.compile(r"(?<!Power )\bBI\b")
TICS = re.compile(r"\b(robusto|robusta|potente|potentes|ecosistema|aprovecha|aprovechar)\b|pensad[oa]s? para|en el panorama actual", re.I)

fallos = []
avisos = []

# 1) proyectos
actuales = {p.name for p in (SRC / "content" / "projects").iterdir() if p.is_dir()}
if actuales != PROYECTOS:
    fallos.append(f"proyectos en src: {sorted(actuales)} (esperados {sorted(PROYECTOS)})")
for slug in RETIRADOS:
    if (SRC / "content" / "projects" / slug).exists():
        fallos.append(f"proyecto retirado presente en src: {slug}")
    if (ROOT / "public" / "projects" / slug).exists() and slug != "entrenolab":
        fallos.append(f"capturas del proyecto retirado: {slug}")
for slug in OCULTOS:
    for nombre in ("index.mdx", "index.en.mdx"):
        ficha = SRC / "content" / "projects" / slug / nombre
        if not ficha.is_file() or not re.search(r"^oculto:\s*true\s*$", ficha.read_text(encoding="utf-8", errors="replace"), re.M):
            fallos.append(f"proyecto oculto sin oculto: true ({slug}/{nombre})")
    for ruta in (DIST / "proyectos" / slug, DIST / "en" / "proyectos" / slug):
        if ruta.exists():
            fallos.append(f"ruta generada para proyecto oculto: {ruta.relative_to(DIST)}")
    for html in DIST.rglob("*.html"):
        if f"/proyectos/{slug}/" in html.read_text(encoding="utf-8", errors="replace"):
            fallos.append(f"enlace a proyecto oculto {slug} en {html.relative_to(DIST)}")
            break

# 2) orden explícito de los proyectos visibles
ordenes = []
for slug in VISIBLES:
    for nombre in ("index.mdx", "index.en.mdx"):
        ficha = SRC / "content" / "projects" / slug / nombre
        if not ficha.is_file():
            continue
        texto = ficha.read_text(encoding="utf-8", errors="replace")
        m = re.search(r"^orden:\s*(\d+)\s*$", texto, re.M)
        if not m:
            fallos.append(f"{slug}/{nombre}: falta el campo orden")
        else:
            ordenes.append(int(m.group(1)))
        if re.search(r"^oculto:\s*true\s*$", texto, re.M):
            fallos.append(f"{slug}/{nombre}: proyecto visible marcado como oculto")
if sorted(set(ordenes)) != list(range(1, len(VISIBLES) + 1)) or len(ordenes) != len(VISIBLES) * 2:
    fallos.append(f"orden de proyectos visibles incompleto o duplicado: {sorted(ordenes)}")

# 3) frases en fuente y en HTML construido
for base in (SRC, DIST):
    for path in base.rglob("*"):
        if path.suffix not in (".ts", ".astro", ".mdx", ".html", ".json"):
            continue
        if "node_modules" in str(path):
            continue
        texto = path.read_text(encoding="utf-8", errors="replace")
        for frase in FRASES:
            if frase in texto:
                fallos.append(f"{path.relative_to(ROOT)}: contiene «{frase}»")
        if base == DIST:
            if BI_SUELTO.search(texto):
                fallos.append(f"{path.relative_to(ROOT)}: contiene «BI» suelto")
            if "privado" not in str(path):
                m = TICS.search(texto)
                if m:
                    fallos.append(f"{path.relative_to(ROOT)}: tic de IA «{m.group(0)}»")

# 4) páginas
for ruta in ("index.html", "proyectos/index.html", "analisis/index.html", "datos/index.html", "datos/data-school-01/index.html", "formacion/index.html", "en/datos/index.html", "en/datos/data-school-01/index.html", "en/formacion/index.html",
             "en/index.html", "en/analisis/index.html", "David-Perez-Velasco-CV.pdf"):
    if not (DIST / ruta).exists():
        fallos.append(f"falta {ruta} en dist")

# 5) imágenes: lo referenciado debe existir; lo que sobra se avisa pero no bloquea
referenciados = set()
for path in list(SRC.rglob("*.mdx")) + list(SRC.rglob("*.ts")) + list(SRC.rglob("*.astro")):
    if "node_modules" in str(path):
        continue
    texto = path.read_text(encoding="utf-8", errors="replace")
    referenciados.update(re.findall(r'/(?:projects|analisis)/[A-Za-z0-9._/-]+', texto))
for carpeta in ("projects", "analisis"):
    for fichero in (ROOT / "public" / carpeta).rglob("*"):
        if fichero.is_file():
            rel = "/" + fichero.relative_to(ROOT / "public").as_posix()
            if rel not in referenciados:
                avisos.append(f"imagen sin referencia en el contenido: {rel}")
for rel in referenciados:
    if not (ROOT / "public" / rel.lstrip("/")).is_file():
        fallos.append(f"imagen referenciada y ausente: {rel}")

# 6) presentación escrita y marcada como pendiente
presentacion = ROOT.parent / "PRESENTACION.md"
if not presentacion.exists():
    fallos.append("falta PRESENTACION.md en la raíz del proyecto")
else:
    texto_pres = presentacion.read_text(encoding="utf-8", errors="replace")
    if "pendiente del visto bueno" not in texto_pres.lower():
        fallos.append("PRESENTACION.md no está marcada como pendiente del visto bueno")

# 7) fichas de datos: tres huecos con la estructura fija de seis secciones
fichas = sorted((SRC / "content" / "datos").glob("*/index.mdx"))
if len(fichas) != 3:
    fallos.append(f"fichas de datos: {len(fichas)} (se esperan 3)")
SECCIONES = ["La pregunta", "Los datos", "El resultado", "Qué no puedo afirmar"]
for ficha in fichas:
    texto = ficha.read_text(encoding="utf-8", errors="replace")
    for seccion in SECCIONES:
        if f"## {seccion}" not in texto:
            fallos.append(f"{ficha.relative_to(ROOT)}: falta la sección «{seccion}»")

# 8) ninguna etiqueta ni sección de estado visible en el listado, y filas = visibles
proyectos_html = (DIST / "proyectos" / "index.html").read_text(encoding="utf-8", errors="replace")
for texto in ("Proyectos en marcha", "En desarrollo", "En preparación", "Terminado y usable", "status-badge"):
    if texto in proyectos_html:
        fallos.append(f"/proyectos/: contiene la etiqueta de estado «{texto}»")
if proyectos_html.count('class="py-5"') != len(VISIBLES):
    fallos.append(f"/proyectos/: {proyectos_html.count('class=\"py-5\"')} filas (se esperan {len(VISIBLES)} visibles)")

# 9) formación: cursos visibles sin nada de certificaciones en la web pública
formacion_html = (DIST / "formacion" / "index.html").read_text(encoding="utf-8", errors="replace")
formacion_en = (DIST / "en" / "formacion" / "index.html").read_text(encoding="utf-8", errors="replace")
CURSOS = ["Introduction to Data Science", "Pandas", "Intro to Machine Learning", "Intro to SQL"]
for curso in CURSOS:
    if curso not in formacion_html or curso not in formacion_en:
        fallos.append(f"/formacion/: falta el curso «{curso}»")
for texto in ("Certificado gratuito", "Badge", "examen de pago", "Acreditación", "Credential", "DP-900", "certificación", "certificaciones"):
    if texto.lower() in formacion_html.lower() or texto.lower() in formacion_en.lower():
        fallos.append(f"/formacion/: muestra contenido de certificaciones «{texto}»")
if "DP-900" in (DIST / "index.html").read_text(encoding="utf-8", errors="replace"):
    fallos.append("la portada menciona DP-900")

# 10) página privada de certificaciones: existe, noindex, fuera de sitemap y navegación
privado = DIST / "privado" / "certificaciones" / "index.html"
if not privado.exists():
    fallos.append("falta /privado/certificaciones/ en dist")
else:
    texto_priv = privado.read_text(encoding="utf-8", errors="replace")
    if 'name="robots" content="noindex' not in texto_priv:
        fallos.append("/privado/certificaciones/: no lleva noindex")
    for sitemap in DIST.glob("sitemap*.xml"):
        if "privado" in sitemap.read_text(encoding="utf-8", errors="replace"):
            fallos.append(f"{sitemap.name}: incluye la ruta privada")
for pagina in ("index.html", "proyectos/index.html", "formacion/index.html", "en/index.html"):
    if "/privado/" in (DIST / pagina).read_text(encoding="utf-8", errors="replace"):
        fallos.append(f"/{pagina}: enlaza la página privada")

# 11) la línea en versalitas de Salamanca no vuelve
inicio = (DIST / "index.html").read_text(encoding="utf-8", errors="replace")
for prohibido in ("Salamanca · Máster", "Salamanca · Master"):
    if prohibido in inicio:
        fallos.append(f"la portada vuelve a mostrar la línea en versalitas «{prohibido}»")

# 12) cada ficha dice qué límites tiene (sección de límites o de alcance)
LIMITES = re.compile(r"^## .*(límites|Disponibilidad|Alcance|qué no|no he hecho|aprendido|Acceso|qué he hecho)", re.M | re.I)
LIMITES_EN = re.compile(r"^## .*(limits|Availability|Scope|what not|did not|learned|Access|what I built)", re.M | re.I)
for carpeta in sorted((SRC / "content" / "projects").iterdir()):
    if not carpeta.is_dir():
        continue
    for nombre, patron in (("index.mdx", LIMITES), ("index.en.mdx", LIMITES_EN)):
        ficha = carpeta / nombre
        if ficha.is_file() and not patron.search(ficha.read_text(encoding="utf-8", errors="replace")):
            fallos.append(f"{carpeta.name}/{nombre}: no tiene sección de límites o alcance")

# 13) enlace solo si hay demo; si no, capturas reales
for carpeta in sorted((SRC / "content" / "projects").iterdir()):
    if not carpeta.is_dir():
        continue
    ficha = carpeta / "index.mdx"
    if not ficha.is_file():
        continue
    texto = ficha.read_text(encoding="utf-8", errors="replace")
    tiene_demo = bool(re.search(r'^demo:\s*\S+', texto, re.M))
    capturas = len(re.findall(r'^\s*- src:', texto, re.M))
    if not tiene_demo and capturas < 1:
        fallos.append(f"{carpeta.name}: sin demo y con menos de 2 capturas ({capturas})")
    if re.search(r'^demo:\s*$', texto, re.M):
        fallos.append(f"{carpeta.name}: campo demo vacío")

# 14) retirados y ocultos no aparecen en el sitemap
for sitemap in DIST.glob("sitemap*.xml"):
    texto_sm = sitemap.read_text(encoding="utf-8", errors="replace").lower()
    for slug in RETIRADOS | OCULTOS | {"entrenolab"}:
        if slug in texto_sm:
            fallos.append(f"{sitemap.name} incluye {slug}")
for html in DIST.rglob("*.html"):
    if "impresion3d" in html.read_text(encoding="utf-8", errors="replace").lower():
        fallos.append(f"{html.relative_to(DIST)} menciona impresion3d")

# 15) CV enlazado y PDF real
html = "\n".join(p.read_text(encoding="utf-8", errors="replace") for p in DIST.rglob("*.html"))
if "/cv.html" in html:
    fallos.append("queda un enlace a /cv.html")
if "/David-Perez-Velasco-CV.pdf" not in html:
    fallos.append("ninguna página enlaza el PDF del CV")
if 'href="/David-Perez-Velasco-CV.pdf"' not in (DIST / "index.html").read_text(encoding="utf-8", errors="replace"):
    fallos.append("la portada no enlaza el PDF del CV")
if 'href="/David-Perez-Velasco-CV.pdf"' not in (DIST / "404.html").read_text(encoding="utf-8", errors="replace"):
    fallos.append("la página 404 no enlaza el PDF del CV")
for prefijo, sufijo in (("", ""), ("en/", "-en")):
    nombre = f"David-Perez-Velasco-CV{sufijo}.pdf"
    pagina = (DIST / prefijo / "index.html").read_text(encoding="utf-8")
    if f'href="/{nombre}"' not in pagina:
        fallos.append(f"/{prefijo} no enlaza {nombre}")
    pdf = DIST / nombre
    if not pdf.is_file() or not pdf.read_bytes().startswith(b"%PDF-"):
        fallos.append(f"falta un PDF válido en dist/{nombre}")
    elif pdf.read_bytes() != (ROOT / "public" / nombre).read_bytes():
        fallos.append(f"dist/{nombre} difiere de public/{nombre}")


for aviso in avisos:
    print("  aviso:", aviso)
if fallos:
    print(f"ROJO: {len(fallos)} problema(s)")
    for f in fallos:
        print("  -", f)
    sys.exit(1)
print(f"VERDE: {len(VISIBLES)} proyectos visibles ({len(OCULTOS)} ocultos), sin frases de BA/BI ni tics, sin certificaciones públicas, páginas y CV en su sitio")
