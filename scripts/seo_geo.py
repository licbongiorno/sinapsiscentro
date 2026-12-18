#!/usr/bin/env python3
"""
SEO_GEO.PY — aplica en todo el sitio las piezas de SEO local y GEO que se
repiten página por página. Se puede correr las veces que haga falta: no
duplica nada (cada paso mira si ya está hecho).

  1. <head> de cada página indexable: meta geo (a nivel ciudad, sin la
     dirección) y enlaces a /llms.txt y /llms-full.txt.
  2. Páginas de servicio: un nodo Service propio (#servicio) conectado con
     el centro (#organization) y con su MedicalWebPage (#webpage).
  3. Toda MedicalWebPage: @id, author y lastReviewed (= dateModified si no
     tenía) y speakable con los selectores que existen en la página.
  4. sitemap.xml: imagen de cada página (la de Open Graph y la ilustración).

No inventa datos: reviewedBy solo queda donde ya estaba cargado.

Uso: python3 scripts/seo_geo.py
"""
import glob
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SITIO = "https://sinapsiscentro.com.ar/"
ORG = {"@id": SITIO + "#organization"}

# Berazategui, redondeado a 2 decimales (~1 km): ubica la ciudad, no el local.
GEO = """  <meta name="geo.region" content="AR-B">
  <meta name="geo.placename" content="Berazategui, Buenos Aires">
  <meta name="geo.position" content="-34.7792;-58.2090">
  <meta name="ICBM" content="-34.7792, -58.2090">
  <link rel="alternate" type="text/plain" href="https://sinapsiscentro.com.ar/llms.txt" title="Resumen del sitio para modelos de lenguaje (llms.txt)">
  <link rel="alternate" type="text/plain" href="https://sinapsiscentro.com.ar/llms-full.txt" title="Contenido completo del sitio en texto plano (llms-full.txt)">
"""

ZONA = [
    {"@type": "City", "name": "Berazategui"},
    {"@type": "City", "name": "Quilmes"},
    {"@type": "City", "name": "Florencio Varela"},
    {"@type": "City", "name": "Avellaneda"},
    {"@type": "AdministrativeArea", "name": "Zona Sur del Gran Buenos Aires"},
]

# Enfoques de psicología: son servicios aunque no estén en el catálogo de la home.
ENFOQUES = {
    "psicoanalisis-berazategui.html": "Psicoanálisis",
    "terapia-gestalt-berazategui.html": "Terapia Gestalt",
    "terapia-cognitivo-conductual-berazategui.html": "Terapia cognitivo conductual (TCC)",
    "terapia-sistemica-familiar-berazategui.html": "Terapia sistémica y familiar",
    "terapia-junguiana-berazategui.html": "Terapia junguiana",
}

LD_RE = re.compile(r'(<script type="application/ld\+json">)(.*?)(</script>)', re.S)


def catalogo():
    """Servicios del OfferCatalog de la home: {archivo: nombre}."""
    s = open("index.html", encoding="utf-8").read()
    out = {}
    for m in LD_RE.finditer(s):
        d = json.loads(m.group(2))
        for it in d.get("hasOfferCatalog", {}).get("itemListElement", []):
            srv = it["itemOffered"]
            out[srv["url"].replace(SITIO, "")] = srv["name"]
    out.update(ENFOQUES)
    return out


def indexables():
    for f in sorted(glob.glob("*.html")):
        s = open(f, encoding="utf-8").read()
        if 'rel="canonical"' in s and "noindex" not in s:
            yield f, s


def bloque(d):
    return "\n" + json.dumps(d, ensure_ascii=False, indent=2) + "\n  "


def paso_head(f, s):
    if 'name="geo.region"' in s:
        return s
    m = re.search(r'[ \t]*<link rel="canonical"[^>]*>\n', s)
    return s[: m.end()] + GEO + s[m.end():]


def paso_jsonld(f, s, servicios):
    url = SITIO + f
    selectores = [sel for sel, patron in ((".svc-title", 'class="svc-title'), (".svc-lead", 'class="svc-lead'))
                  if patron in s]
    nuevo_servicio = None

    def cambiar(m):
        nonlocal nuevo_servicio
        d = json.loads(m.group(2))
        if d.get("@type") != "MedicalWebPage":
            return m.group(0)
        d.setdefault("@id", url + "#webpage")
        d.setdefault("author", ORG)
        if "dateModified" in d:
            d.setdefault("lastReviewed", d["dateModified"])
        if selectores:
            d.setdefault("speakable", {"@type": "SpeakableSpecification", "cssSelector": selectores})
        if f in servicios:
            d.setdefault("mainEntity", {"@id": url + "#servicio"})
            if url + "#servicio" not in s:
                nuevo_servicio = {
                    "@context": "https://schema.org",
                    "@type": "Service",
                    "@id": url + "#servicio",
                    "name": servicios[f],
                    "serviceType": servicios[f],
                    "description": d.get("description", ""),
                    "url": url,
                    "provider": ORG,
                    "areaServed": ZONA,
                    "availableChannel": {
                        "@type": "ServiceChannel",
                        "serviceUrl": url,
                        "servicePhone": {"@type": "ContactPoint", "telephone": "+5491168567160",
                                         "contactType": "turnos por WhatsApp"},
                        "serviceLocation": ORG,
                    },
                    "subjectOf": {"@id": url + "#webpage"},
                }
        return m.group(1) + bloque(d) + m.group(3)

    s = LD_RE.sub(cambiar, s)
    if nuevo_servicio:
        cierre = s.index("</head>")
        s = (s[:cierre] + '<script type="application/ld+json">' + bloque(nuevo_servicio) + "</script>\n" + s[cierre:])
    return s


def paso_sitemap():
    ruta = "sitemap.xml"
    xml = open(ruta, encoding="utf-8").read()

    def url(m):
        bloque_url = m.group(0)
        if "<image:image>" in bloque_url:
            return bloque_url
        loc = re.search(r"<loc>(.*?)</loc>", bloque_url).group(1).strip()
        archivo = loc.replace(SITIO, "") or "index.html"
        imgs = []
        slug = archivo[:-5]
        if os.path.exists(f"img/og/{slug}.jpg"):
            imgs.append(f"{SITIO}img/og/{slug}.jpg")
        if os.path.exists(archivo):
            arte = re.search(r'class="svc-hero-art" src="([^"?]+)', open(archivo, encoding="utf-8").read())
            if arte and os.path.exists(arte.group(1)):
                imgs.append(SITIO + arte.group(1))
        if not imgs:
            return bloque_url
        extra = "".join(f"\n    <image:image><image:loc>{i}</image:loc></image:image>" for i in imgs)
        return bloque_url.replace("\n  </url>", extra + "\n  </url>")

    nuevo = re.sub(r"  <url>.*?\n  </url>", url, xml, flags=re.S)
    if nuevo != xml:
        open(ruta, "w", encoding="utf-8").write(nuevo)


def main():
    servicios = catalogo()
    cambiadas = 0
    for f, s in indexables():
        nuevo = paso_jsonld(f, paso_head(f, s), servicios)
        if nuevo != s:
            open(f, "w", encoding="utf-8").write(nuevo)
            cambiadas += 1
    paso_sitemap()
    print(f"{cambiadas} páginas actualizadas; {len(servicios)} servicios con nodo Service.")


if __name__ == "__main__":
    main()
