#!/usr/bin/env python3
"""GENERAR_PAGINAS_LOCALES.PY — Páginas de entidad y de recursos locales
(auditoría SEO/GEO de diciembre 2026, ver AUDITORIA_SEO_GEO_LOCAL_2026-12.md).

- centro-sinapsis-berazategui.html: ficha con los datos clave del centro,
  pensada para que buscadores y asistentes con IA tengan una sola fuente clara.
- recursos-discapacidad-berazategui.html: guía de recursos públicos para
  familias con CUD en Berazategui, solo con datos de fuentes oficiales.

Genera únicamente estas dos páginas: no toca las demás.
Uso: python3 scripts/generar_paginas_locales.py
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import plantilla_paginas as P
from plantilla_paginas import sec, ul, card

FECHA = "2026-12-18"

P.FUENTES.update({
    "cud_derechos": ("Argentina.gob.ar — Cómo obtener el Certificado Único de Discapacidad (CUD): derechos", "https://www.argentina.gob.ar/cud"),
    "bera_cud": ("Municipio de Berazategui (eRegulations) — Certificado de Discapacidad, Centro Municipal de Salud Dr. J. Sábatto", "https://berazategui.eregulations.org/procedure/191/147?l=es"),
    "bera_contactos": ("Municipio de Berazategui (eRegulations) — Entidades: Hospital Evita Pueblo", "https://berazategui.eregulations.org/Contacts/17?l=es"),
    "pba_rehab_fv": ("Provincia de Buenos Aires — Inauguración del Centro de Atención Integral de Rehabilitación de Florencio Varela", "https://gba.gob.ar/comunicacion_publica/gacetillas/kicillof_inaugur%C3%B3_un_centro_de_atenci%C3%B3n_integral_de_rehabilitaci%C3%B3n"),
})
P.REL.update({
    "entidad": ("centro-sinapsis-berazategui.html", "Centro Sinapsis en datos", "Quiénes somos"),
    "recursos_bera": ("recursos-discapacidad-berazategui.html", "Recursos públicos con CUD", "Berazategui"),
})

PAGINAS = []

# ───────────── 1. DATOS CLAVE DEL CENTRO (entidad) ─────────────
PAGINAS.append(dict(
    slug="centro-sinapsis-berazategui.html", ilu="historia",
    title="Centro Sinapsis Berazategui: datos clave del centro",
    desc="Qué es Centro Sinapsis, dónde está en Berazategui (Buenos Aires), qué servicios ofrece, cómo atiende con y sin CUD y cómo pedir turno. Datos verificados.",
    crumb_parent=("Nosotros", "nuestra-historia.html"), crumb="Datos del centro", tag="Quiénes somos",
    h1="Centro Sinapsis, Berazategui: datos clave del centro",
    lead="Un resumen verificado de qué es el centro, dónde está, qué hace y cómo se pide un turno.",
    cta="Pedir una primera entrevista", motivo="",
    wa="Hola! Quisiera pedir una primera consulta.",
    about={"@id": P.BASE + "#organization"},
    body=
    sec("En pocas palabras",
        "<p><strong>Centro Sinapsis</strong> (también \"Centro Sinapsis Berazategui\" o \"Sinapsis – Centro de Salud Integral\") es un centro de salud interdisciplinario con sede única en <strong>Berazategui, provincia de Buenos Aires, Argentina</strong>. Abrió en febrero de 2026. Atiende a bebés, niños, adolescentes, adultos y adultos mayores con psicología, psicopedagogía, fonoaudiología, terapia ocupacional, kinesiología, estimulación temprana y cognitiva, y evaluaciones del desarrollo. No hace falta derivación médica. Atiende con y sin CUD.</p>")
    + sec("Datos de contacto",
          ul(["<b>Dirección:</b> Calle 27 Nº3907 esquina 139, barrio Villa España, Berazategui (CP B1884), Provincia de Buenos Aires, Argentina. <a href=\"centro-terapeutico-zona-sur.html#como-llegar\">Cómo llegar</a>.",
              "<b>Teléfono y WhatsApp:</b> <a href=\"tel:+5491168567160\">11 6856-7160</a> (+54 9 11 6856-7160).",
              "<b>Email:</b> <a href=\"mailto:sinapsisdatos@gmail.com\">sinapsisdatos@gmail.com</a>.",
              "<b>Horario:</b> lunes a viernes de 9 a 20 hs; sábados de 9 a 13 hs.",
              "<b>Sitio web oficial:</b> sinapsiscentro.com.ar. <b>Redes:</b> <a href=\"https://www.instagram.com/sinapsiscentro/\" target=\"_blank\" rel=\"noopener\">Instagram @sinapsiscentro</a> y <a href=\"https://www.facebook.com/centrosinapsis.bera\" target=\"_blank\" rel=\"noopener\">Facebook</a>.",
              "<b>Ubicación en Google Maps:</b> <a href=\"https://maps.google.com/?cid=5930275738289020809\" target=\"_blank\" rel=\"noopener\">ver la ficha del centro</a>."]))
    + sec("Qué servicios ofrece",
          ul(["<a href=\"psicologia-berazategui.html\">Psicología</a> para niños, adolescentes y adultos, con distintos enfoques (psicoanálisis, Gestalt, cognitivo conductual, sistémica y junguiana).",
              "<a href=\"psicopedagogia-dificultades-aprendizaje.html\">Psicopedagogía</a> y <a href=\"alfabetizacion-berazategui.html\">alfabetización</a>.",
              "<a href=\"fonoaudiologia-berazategui.html\">Fonoaudiología</a>: lenguaje, habla, voz y deglución.",
              "<a href=\"terapia-ocupacional-integracion-sensorial.html\">Terapia ocupacional</a> e integración sensorial.",
              "<a href=\"estimulacion-temprana-berazategui.html\">Estimulación temprana</a> y <a href=\"estimulacion-cognitiva-berazategui.html\">estimulación cognitiva</a>.",
              "<a href=\"kinesiologia-adultos-mayores-berazategui.html\">Kinesiología para adultos mayores</a>, con gimnasio terapéutico.",
              "Evaluaciones: <a href=\"evaluacion-ados-2-adi-r-berazategui.html\">ADOS-2 y ADI-R</a> como parte de la evaluación del autismo (TEA), <a href=\"evaluacion-neurocognitiva-berazategui.html\">evaluación neurocognitiva</a>, <a href=\"psicodiagnostico-berazategui.html\">psicodiagnóstico</a> y <a href=\"aptos-psicologicos-psicotecnicos-berazategui.html\">aptos psicológicos</a>.",
              "<a href=\"orientacion-vocacional-ocupacional-berazategui.html\">Orientación vocacional y ocupacional</a> y <a href=\"talleres.html\">talleres</a>."]))
    + sec("Cómo se cubre la atención",
          "<p><b>Con CUD:</b> por prestaciones de discapacidad, según la cobertura de cada obra social (ver <a href=\"obras-sociales-prepagas.html\">coberturas</a> y <a href=\"prestaciones-discapacidad-ley-24901.html\">Ley 24.901</a>). <b>Sin CUD:</b> la persona abona la consulta y pide el reintegro a su obra social o prepaga según su plan. Listar una cobertura no implica un convenio directo.</p>")
    + sec("Qué no hace el centro",
          ul(["No receta medicación: cuando hace falta, se trabaja junto con el médico de la persona.",
              "No atiende urgencias ni guardias. Ante una urgencia, acudí a la guardia más cercana o llamá al 107.",
              "No tiene otras sedes: toda la atención presencial es en Berazategui; la psicología también puede hacerse online.",
              "No es el Instituto Sinapsis de Rosario ni Sinapsis Consultora: son organizaciones distintas."]))
    + sec("Desde dónde llegan los pacientes",
          "<p>Recibimos familias de todo Berazategui (Villa España, Ranelagh, centro, Plátanos, Sourigues, Hudson y más) y de los partidos vecinos de <a href=\"centro-terapeutico-zona-sur.html\">Quilmes y Florencio Varela</a>. Bosques y Zeballos, en Florencio Varela, quedan a unos 5 km de la sede.</p>")
    + sec("Equipo",
          "<p>El equipo está formado por profesionales con matrícula, publicada junto a cada nombre en la página del <a href=\"equipo-profesional.html\">equipo profesional</a>. La historia del centro está en <a href=\"nuestra-historia.html\">Nuestra historia</a>.</p>"),
    faqs=[
        ("¿Dónde queda Centro Sinapsis?", "En Calle 27 Nº3907 esquina 139, barrio Villa España, Berazategui (CP B1884), Provincia de Buenos Aires, Argentina. Es la única sede."),
        ("¿Qué es Centro Sinapsis?", "Un centro de salud interdisciplinario de Berazategui que reúne psicología, psicopedagogía, fonoaudiología, terapia ocupacional, kinesiología y evaluaciones del desarrollo en un mismo lugar. Abrió en febrero de 2026."),
        ("¿Cómo pido un turno?", "Por WhatsApp al 11 6856-7160. Coordinamos una primera entrevista sin necesidad de derivación médica."),
        ("¿Atienden con CUD?", "Sí. Con CUD, por prestaciones de discapacidad según la cobertura; sin CUD, por reintegro de la obra social o prepaga."),
        ("¿Atienden a familias de Florencio Varela y Quilmes?", "Sí. Recibimos familias de todo Berazategui y de los partidos vecinos, en la sede de Berazategui."),
    ],
    sources=[],
    related=["zona", "obras", "disc", "guias"],
))

# ───────────── 2. RECURSOS PÚBLICOS CON CUD EN BERAZATEGUI ─────────────
PAGINAS.append(dict(
    slug="recursos-discapacidad-berazategui.html", ilu="discapacidad", articulo=True,
    title="Recursos públicos con CUD en Berazategui: guía | Sinapsis",
    desc="Qué derechos da el CUD, dónde se tramita en Berazategui, qué documentación piden y a qué servicios públicos de la zona acudir. Con fuentes oficiales.",
    crumb_parent=("Guías para familias", "guias.html"), crumb="Recursos públicos con CUD", tag="Guía · Discapacidad",
    h1="Recursos públicos para personas con discapacidad en Berazategui",
    lead="Derechos del CUD, dónde se tramita en Berazategui y qué servicios públicos hay en la zona, con la fuente oficial de cada dato.",
    cta="Consultar por prestaciones con CUD", motivo="cud",
    wa="Hola! Tengo CUD (o estoy por tramitarlo) y quisiera orientación.",
    about={"@type": "Thing", "name": "Certificado Único de Discapacidad (CUD) en Berazategui"},
    body=
    sec("La respuesta corta",
        "<p>En Berazategui, el Certificado Único de Discapacidad (CUD) se tramita en el <strong>Centro Municipal de Salud Dr. J. Sábatto</strong>, con DNI con domicilio en Berazategui, una planilla y la documentación médica que corresponda. El trámite es gratuito. Con el CUD, la persona tiene derecho, entre otras cosas, a la cobertura del 100% de las prestaciones de rehabilitación relacionadas con lo certificado y a viajar gratis en el transporte público terrestre.</p>")
    + sec("Qué derechos da el CUD",
          "<p>Según el sitio oficial del Estado nacional (argentina.gob.ar), el CUD es un documento público válido en todo el país y da derecho a:</p>"
          + ul(["<b>Salud:</b> cobertura del 100% en las prestaciones de rehabilitación (medicamentos, equipamiento, tratamientos), en relación con lo que fue certificado como discapacidad.",
                "<b>Transporte:</b> traslados gratuitos en el transporte público terrestre.",
                "<b>Asignaciones familiares:</b> ayuda escolar anual por hijo con discapacidad, asignación familiar por hijo con discapacidad y asignación por cónyuge con discapacidad.",
                "<b>Exenciones:</b> de peajes e impuestos (municipales, patentes, entre otros). Cada exención se pide ante el organismo que corresponde.",
                "<b>Símbolo Internacional de Acceso:</b> libre estacionamiento en los lugares permitidos, independientemente del vehículo en el que se traslade la persona. Es un trámite aparte del CUD."])
          + "<p>El trámite del CUD es voluntario y gratuito. Para mayores de 13 años con perfil validado en Mi Argentina, también está disponible en formato digital.</p>")
    + sec("Dónde se tramita en Berazategui",
          "<p>Según la guía de trámites del Municipio de Berazategui, el certificado se gestiona en el <strong>Centro Municipal de Salud Dr. J. Sábatto</strong> (Unidad Sanitaria Dr. Sábatto), en cuatro pasos:</p>"
          + ul(["Solicitar la planilla.", "Presentar la documentación.", "Presentarse a la junta médica, con turno.", "Retirar el certificado."])
          + "<p><b>Qué piden:</b> último DNI legible, con domicilio en Berazategui; la planilla; y la documentación médica según la condición (por ejemplo, para trastornos del desarrollo en la infancia, discapacidad mental, auditiva, visual o motora). El trámite es gratuito.</p>"
          + "<p>Para ver el paso a paso completo, la documentación de los profesionales y qué hacer si el domicilio del DNI no es de Berazategui, leé la guía <a href=\"como-tramitar-cud-berazategui.html\">cómo tramitar el CUD en Berazategui</a>.</p>")
    + '  <div class="svc-callout">Días, horarios y forma de pedir turno pueden cambiar. <strong>Antes de ir, confirmalos</strong> en la consulta oficial de argentina.gob.ar o con el área de salud del Municipio de Berazategui.</div>\n'
    + sec("Servicios públicos de salud en la zona",
          card("Hospital Zonal General de Agudos Evita Pueblo (Berazategui)", "Calle 136 Nº 2905, Berazategui. Teléfonos 4258-4333 y 0800-333-4552. Turnos en el salón principal de lunes a viernes de 8 a 19 hs, según el directorio del Municipio de Berazategui.")
          + card("Centro de Atención Integral de Rehabilitación (Florencio Varela)", "Centro público de rehabilitación para personas con discapacidad, inaugurado por la Provincia de Buenos Aires y el municipio de Florencio Varela en noviembre de 2025.")
          + "<p>Para urgencias, la guardia del hospital más cercano o el 107.</p>")
    + sec("Si la obra social no cubre",
          "<p>Con CUD, la obra social tiene que cubrir las prestaciones básicas de la Ley 24.901 vinculadas a lo certificado. Qué cubre, qué suele pedir y cómo reclamar ante la Superintendencia de Servicios de Salud está explicado en <a href=\"prestaciones-discapacidad-ley-24901.html\">qué cubre tu obra social con CUD</a>.</p>")
    + sec("Cómo acompañamos en Centro Sinapsis",
          "<p>Si la persona se atiende con nuestro equipo, podemos orientarte sobre qué informes hacen falta para la junta y prepararlos desde las áreas que la acompañan. También atendemos <a href=\"centro-discapacidad-zona-sur.html\">prestaciones con CUD</a> en nuestra sede de Berazategui. El trámite del CUD es personal y gratuito: no hace falta pagar a ningún gestor.</p>"),
    faqs=[
        ("¿Dónde se tramita el CUD en Berazategui?", "Según el Municipio de Berazategui, en el Centro Municipal de Salud Dr. J. Sábatto. Hace falta DNI con domicilio en Berazategui, la planilla, la documentación médica y un turno para la junta. Confirmá días y horarios antes de ir."),
        ("¿Cuánto cuesta el CUD?", "Nada: el trámite es gratuito y voluntario. No hace falta pagar gestores."),
        ("¿Con el CUD viajo gratis en colectivo y tren?", "El sitio oficial indica que el CUD da derecho a traslados gratuitos en el transporte público terrestre."),
        ("¿El CUD sirve para estacionar?", "No directamente: el libre estacionamiento en lugares permitidos se obtiene con el Símbolo Internacional de Acceso, que es un trámite aparte."),
        ("¿Qué cubre la obra social con CUD?", "El 100% de las prestaciones de rehabilitación relacionadas con lo certificado como discapacidad, según el sitio oficial. Los detalles están en la guía de la Ley 24.901."),
    ],
    sources=["cud_derechos", "bera_cud", "bera_contactos", "pba_rehab_fv", "sss_reclamo"],
    related=["cud_guia", "ley24901", "disc", "obras", "tea", "guias"],
))


if __name__ == "__main__":
    P.FECHA = FECHA
    for a in PAGINAS:
        with open(os.path.join(P.ROOT, a["slug"]), "w", encoding="utf-8") as f:
            f.write(P.page(a))
        print("ok", a["slug"], len(a["title"]), len(a["desc"]))
