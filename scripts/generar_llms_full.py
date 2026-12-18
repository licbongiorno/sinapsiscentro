#!/usr/bin/env python3
"""
GENERAR_LLMS_FULL.PY — arma /llms-full.txt: todo el contenido útil del sitio
en texto plano, para buscadores y asistentes con IA (ChatGPT, Claude,
Perplexity, Google AI Overviews).

Sale siempre del HTML publicado (no se escribe a mano), así no se desfasa:
  ficha del centro (de la sección #ficha de la home) · cómo empezar ·
  enfoque · cada servicio con su contenido y preguntas frecuentes ·
  preguntas generales · guías · contacto.

Correrlo de nuevo cada vez que cambie una página de servicio o la home:
  python3 scripts/generar_llms_full.py
"""
import glob
import json
import os
import re
from html import unescape
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SITIO = "https://sinapsiscentro.com.ar/"
LD_RE = re.compile(r'<script type="application/ld\+json">(.*?)</script>', re.S)


class Texto(HTMLParser):
    """Recorre un fragmento y devuelve líneas: títulos con ##/###, ítems con "- "."""
    BLOQUES = {"p", "li", "h2", "h3", "dt", "dd", "summary", "blockquote", "figcaption"}
    SALTEAR = {"script", "style", "svg", "button", "form", "noscript"}

    def __init__(self):
        super().__init__()
        self.lineas, self.buf, self.pila, self.saltar = [], [], [], 0

    def handle_starttag(self, tag, attrs):
        if tag in self.SALTEAR:
            self.saltar += 1
        elif tag in self.BLOQUES:
            self.cerrar()
            self.pila.append(tag)
        elif tag == "br":
            self.buf.append(" ")

    def handle_endtag(self, tag):
        if tag == "b":  # cifras de la ficha: "9" + "profesionales..."
            self.buf.append(" ")
        if tag in self.SALTEAR:
            self.saltar = max(0, self.saltar - 1)
        elif tag in self.BLOQUES:
            self.cerrar()
            if self.pila:
                self.pila.pop()

    def handle_data(self, data):
        if not self.saltar:
            self.buf.append(data)

    def cerrar(self):
        t = re.sub(r"\s+", " ", "".join(self.buf)).strip()
        self.buf = []
        if not t:
            return
        tag = self.pila[-1] if self.pila else "p"
        prefijo = {"h2": "\n### ", "h3": "\n#### ", "li": "- ", "dt": "\n", "dd": "  "}.get(tag, "")
        self.lineas.append(prefijo + t)


def texto(html):
    p = Texto()
    p.feed(html)
    p.cerrar()
    return "\n".join(p.lineas).strip()


def leer(f):
    return open(f, encoding="utf-8").read()


def ld(s):
    out = []
    for m in LD_RE.finditer(s):
        d = json.loads(m.group(1))
        out.extend(d.get("@graph", [d]) if isinstance(d, dict) else d)
    return out


def meta(s, nombre):
    m = re.search(r'<meta name="%s" content="([^"]*)"' % nombre, s)
    return unescape(m.group(1)) if m else ""


def seccion(s, ident):
    m = re.search(r'<section id="%s"[^>]*>(.*?)</section>' % ident, s, re.S)
    return m.group(1) if m else ""


def servicios_de_la_home(home):
    for it in ld(home):
        for o in it.get("hasOfferCatalog", {}).get("itemListElement", []):
            yield o["itemOffered"]["name"], o["itemOffered"]["url"].replace(SITIO, "")


def contenido_servicio(f):
    s = leer(f)
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", s, re.S)
    lead = re.search(r'<p class="svc-lead">(.*?)</p>', s, re.S)
    main = re.search(r"<main[^>]*>(.*?)</main>", s, re.S).group(1)
    # fuera: el formulario, los "relacionados" y el cierre con botón
    main = re.sub(r'<section class="svc-section svc-relacionados">.*?</section>', "", main, flags=re.S)
    main = re.sub(r'<section class="svc-section" id="consulta">.*?</section>', "", main, flags=re.S)
    main = re.sub(r'<section class="svc-cta-final">.*?</section>', "", main, flags=re.S)
    partes = ["## " + texto(h1.group(1)), "URL: " + SITIO + f]
    if lead:
        partes.append(texto(lead.group(1)))
    partes.append(texto(main))
    return "\n".join(partes)


def main():
    home = leer("index.html")
    salida = [
        "# Centro Sinapsis — contenido completo",
        "",
        "> " + meta(home, "description"),
        "",
        "Versión en texto plano de " + SITIO + " para buscadores y asistentes con IA. "
        "Resumen breve: " + SITIO + "llms.txt. Se genera desde las páginas publicadas "
        "(scripts/generar_llms_full.py).",
        "",
        "## Ficha del centro",
        texto(seccion(home, "ficha")),
        "",
        "## Cómo empezar",
        texto(seccion(home, "como-funciona")),
        "",
        "## Enfoque",
        texto(re.search(r"<main[^>]*>(.*?)</main>", leer("nuestra-historia.html"), re.S).group(1)),
        "",
        "## Equipo y matrículas",
        texto(re.search(r'<ul class="matriculas-lista".*?</ul>', home, re.S).group(0)),
        "Cada matrícula se puede verificar en el buscador de profesionales del REFEPS (sisa.msal.gov.ar). "
        "Detalle: " + SITIO + "equipo-profesional.html",
        "",
        "# Servicios",
    ]
    vistos = set()
    for _nombre, f in servicios_de_la_home(home):
        if f in vistos or not os.path.exists(f):
            continue
        vistos.add(f)
        salida += ["", contenido_servicio(f)]
    for f in ("psicoanalisis-berazategui.html", "terapia-gestalt-berazategui.html",
              "terapia-cognitivo-conductual-berazategui.html", "terapia-sistemica-familiar-berazategui.html",
              "terapia-junguiana-berazategui.html"):
        vistos.add(f)
        salida += ["", contenido_servicio(f)]

    salida += ["", "# Preguntas frecuentes generales"]
    for it in ld(home):
        if it.get("@type") == "FAQPage":
            for q in it["mainEntity"]:
                salida += ["", "### " + q["name"], q["acceptedAnswer"]["text"]]

    salida += ["", "# Guías para familias", ""]
    for f in sorted(glob.glob("*.html")):
        s = leer(f)
        if f in vistos or "MedicalWebPage" not in {i.get("@type") for i in ld(s)}:
            continue
        t = re.search(r"<title>(.*?)</title>", s, re.S).group(1).split(" | ")[0]
        salida.append("- " + unescape(t) + ": " + meta(s, "description") + " " + SITIO + f)

    # mismos datos que la ficha y el JSON-LD de la home
    salida += ["", "# Contacto",
               "- WhatsApp y teléfono: +54 9 11 6856-7160 (https://wa.me/5491168567160). La primera entrevista se coordina por WhatsApp.",
               "- Email: sinapsisdatos@gmail.com",
               "- Dirección: Calle 27 Nº3907 esq. 139, Berazategui, provincia de Buenos Aires, Argentina.",
               "- Horario: lunes a viernes de 9 a 20; sábados de 9 a 13.",
               "- Google Maps: https://maps.google.com/?cid=5930275738289020809",
               "- Instagram: https://www.instagram.com/sinapsiscentro/ · Facebook: https://www.facebook.com/centrosinapsis.bera",
               "- No es un servicio de urgencias: ante una emergencia, acudir a la guardia del hospital más cercano.", ""]
    out = re.sub(r"\n{3,}", "\n\n", "\n".join(salida))
    open("llms-full.txt", "w", encoding="utf-8").write(out)
    print(f"llms-full.txt: {len(out):,} caracteres, {len(vistos)} páginas de servicio.")


if __name__ == "__main__":
    main()
