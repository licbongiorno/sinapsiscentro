#!/usr/bin/env python3
"""GENERAR_GUIAS_ADULTOS.PY — Guías de salud mental para adultos y adolescentes
(auditoría SEO/GEO de diciembre 2026, ver AUDITORIA_SEO_GEO_LOCAL_2026-12.md).

Casi todas las guías del sitio son de infancia. Estas tres cubren consultas
frecuentes de adultos y adolescentes, con datos tomados solo de MedlinePlus,
la OMS y el Centro de Asistencia al Suicida (líneas de ayuda).

Genera únicamente estas tres páginas: no toca las demás.
Uso: python3 scripts/generar_guias_adultos.py
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import plantilla_paginas as P
from plantilla_paginas import sec, ul

FECHA = "2026-12-18"

P.FUENTES.update({
    "medline_panico": ("MedlinePlus — Trastorno de pánico", "https://medlineplus.gov/spanish/panicdisorder.html"),
    "medline_depresion": ("MedlinePlus — Depresión", "https://medlineplus.gov/spanish/depression.html"),
    "oms_depresion": ("Organización Mundial de la Salud — Trastorno depresivo (depresión)", "https://www.who.int/es/news-room/fact-sheets/detail/depression"),
    "oms_adolescentes": ("Organización Mundial de la Salud — La salud mental de los adolescentes", "https://www.who.int/es/news-room/fact-sheets/detail/adolescent-mental-health"),
    "cas": ("Centro de Asistencia al Suicida — Línea de prevención del suicidio", "https://www.asistenciaalsuicida.org.ar/"),
})
P.REL.update({
    "panico": ("ansiedad-ataques-de-panico-adultos.html", "Ansiedad y ataques de pánico", "Adultos"),
    "depresion": ("depresion-adultos.html", "Depresión en adultos", "Señales y ayuda"),
    "adolescentes": ("salud-mental-adolescentes.html", "Salud mental en la adolescencia", "Familias"),
})

AYUDA_YA = ('  <div class="svc-callout"><strong>Si vos o alguien cercano piensa en hacerse daño, pedí ayuda ahora.</strong> '
            'Línea de prevención del suicidio: <a href="tel:135">135</a> (gratuita) o '
            '<a href="tel:+541152751135">(011) 5275-1135</a> / <a href="tel:08003451435">0800 345 1435</a> desde todo el país '
            '(Centro de Asistencia al Suicida). Ante una emergencia, acudí a la guardia más cercana o llamá al '
            '<a href="tel:107">107</a>. Centro Sinapsis no atiende urgencias.</div>\n')

COMO_SINAPSIS = ("Cómo trabajamos en Centro Sinapsis",
    "<p>En nuestra sede de Berazategui (Calle 27 Nº3907 esq. 139) atendemos a adolescentes y adultos con "
    "<a href=\"psicologia-berazategui.html\">psicología</a>, en forma presencial y también online. La primera entrevista sirve "
    "para escuchar qué te pasa y acordar un plan. Hay distintos enfoques: "
    "<a href=\"terapia-cognitivo-conductual-berazategui.html\">cognitivo conductual</a>, "
    "<a href=\"psicoanalisis-berazategui.html\">psicoanálisis</a>, "
    "<a href=\"terapia-gestalt-berazategui.html\">Gestalt</a> y "
    "<a href=\"terapia-sistemica-familiar-berazategui.html\">sistémica</a>. "
    "No recetamos medicación: si hace falta, trabajamos junto con tu médico o psiquiatra.</p>"
    "<p>Recibimos personas de todo Berazategui y de Quilmes y Florencio Varela. Atendemos con obra social, prepaga o de forma particular: "
    "<a href=\"obras-sociales-prepagas.html\">ver coberturas</a>.</p>")

PAGINAS = []

# ───────────── 1. ANSIEDAD Y ATAQUES DE PÁNICO ─────────────
PAGINAS.append(dict(
    slug="ansiedad-ataques-de-panico-adultos.html", ilu="ansiedad", articulo=True,
    title="Ataques de pánico y ansiedad en adultos: señales y ayuda",
    desc="Qué es un ataque de pánico, qué se siente, cuándo es un trastorno de pánico y qué tratamientos funcionan. Guía con fuentes, desde Berazategui.",
    crumb_parent=("Guías para familias", "guias.html"), crumb="Ataques de pánico", tag="Guía · Adultos",
    h1="Ataques de pánico y ansiedad en adultos: qué son y cómo se tratan",
    lead="Qué pasa en el cuerpo durante un ataque de pánico, cuándo conviene consultar y qué tratamientos tienen respaldo.",
    cta="Consultar con un psicólogo", motivo="emocional",
    wa="Hola! Quisiera consultar por ansiedad o ataques de pánico.",
    about={"@type": "MedicalCondition", "name": "Trastorno de pánico"},
    body=
    sec("Qué es un ataque de pánico",
        "<p>Un ataque de pánico es un episodio de <strong>miedo intenso y repentino</strong>, con sensación de perder el control, aunque no haya un peligro real. "
        "Cuando los ataques se repiten y la persona empieza a vivir con miedo a tener otro, se habla de <strong>trastorno de pánico</strong>, un tipo de trastorno de ansiedad.</p>"
        "<p>Según MedlinePlus, el trastorno de pánico <strong>no pone en peligro la vida</strong>, pero puede afectar mucho la calidad de vida: hay personas que dejan de salir, de viajar o de ir a lugares donde tuvieron un ataque.</p>")
    + sec("Qué se siente durante un ataque",
          ul(["Latidos rápidos o fuertes.", "Sudor o escalofríos, temblores.", "Falta de aire o sensación de ahogo.",
              "Mareo o debilidad.", "Dolor de pecho, dolor de estómago o náuseas.", "Miedo a morir o a \"volverse loco\"."])
          + "<p>Como varios síntomas se parecen a los de un problema del corazón, <strong>la primera vez conviene una consulta médica</strong> para descartar otras causas. "
            "Si hay dolor de pecho fuerte o falta de aire que no cede, andá a la guardia.</p>")
    + sec("Señales para pedir ayuda",
          ul(["Los ataques se repiten.", "Pasás mucho tiempo preocupado por tener otro ataque.",
              "Empezaste a evitar lugares, transportes o situaciones por miedo.",
              "La preocupación o los nervios te cuestan el sueño, el trabajo o la vida familiar.",
              "Usás alcohol u otras sustancias para calmarte."]))
    + sec("Qué tratamientos funcionan",
          "<p>MedlinePlus menciona la <strong>psicoterapia</strong> (en especial la <a href=\"terapia-cognitivo-conductual-berazategui.html\">terapia cognitivo-conductual</a>), "
          "la medicación indicada por un médico (por ejemplo, algunos antidepresivos), los grupos de apoyo y hábitos que ayudan: "
          "evitar el alcohol, reducir la cafeína, dormir bien y hacer actividad física.</p>"
          "<p>En terapia se trabaja en entender qué dispara los ataques, aprender a atravesarlos sin escapar y volver de a poco a los lugares que se dejaron de frecuentar.</p>")
    + sec("Qué podés hacer durante un ataque",
          ul(["Recordar que el ataque sube, llega a un pico y baja: no es peligroso en sí mismo.",
              "Respirar lento, alargando la exhalación.",
              "Nombrar lo que ves y escuchás alrededor para volver al presente.",
              "No huir de inmediato si es posible: quedarse ayuda a que el cuerpo aprenda que no pasa nada grave."])
          + "<p>Estas ideas no reemplazan un tratamiento: si los ataques se repiten, consultá.</p>")
    + AYUDA_YA
    + sec(*COMO_SINAPSIS),
    faqs=[
        ("¿Un ataque de pánico puede matarme?", "No. Según MedlinePlus, el trastorno de pánico no pone en peligro la vida, aunque los síntomas se sienten muy intensos. La primera vez conviene una consulta médica para descartar otras causas."),
        ("¿Cuál es la diferencia entre ansiedad y ataque de pánico?", "La ansiedad suele ser una preocupación o tensión más sostenida; el ataque de pánico es un pico repentino de miedo intenso con síntomas físicos fuertes, que llega a su máximo en pocos minutos."),
        ("¿Se cura el trastorno de pánico?", "Tiene tratamientos eficaces. La psicoterapia, en especial la cognitivo-conductual, y en algunos casos la medicación indicada por un médico ayudan a que los ataques disminuyan o desaparezcan."),
        ("¿Necesito derivación para consultar en Centro Sinapsis?", "No. Podés pedir una primera entrevista por WhatsApp al 11 6856-7160. Atendemos en Berazategui y también online."),
    ],
    sources=["medline_panico", "medline_ansiedad", "cas"],
    related=["depresion", "tcc", "psico", "primera", "guias"],
))

# ───────────── 2. DEPRESIÓN EN ADULTOS ─────────────
PAGINAS.append(dict(
    slug="depresion-adultos.html", ilu="primera-consulta", articulo=True,
    title="Depresión en adultos: señales, tratamiento y dónde pedir ayuda",
    desc="Cómo reconocer la depresión, cuánto tienen que durar los síntomas, qué tratamientos funcionan y a quién llamar si hay riesgo. Guía con fuentes de la OMS.",
    crumb_parent=("Guías para familias", "guias.html"), crumb="Depresión en adultos", tag="Guía · Adultos",
    h1="Depresión en adultos: cómo reconocerla y qué hacer",
    lead="La diferencia entre un mal momento y una depresión, qué tratamientos tienen respaldo y dónde pedir ayuda.",
    cta="Consultar con un psicólogo", motivo="emocional",
    wa="Hola! Quisiera consultar con un psicólogo por cómo me estoy sintiendo.",
    about={"@type": "MedicalCondition", "name": "Depresión"},
    body=
    AYUDA_YA
    + sec("Tristeza o depresión",
          "<p>Todas las personas atraviesan días tristes. La depresión es distinta: según MedlinePlus, para hablar de depresión los síntomas tienen que estar "
          "<strong>la mayor parte del día, casi todos los días, durante al menos dos semanas</strong>, y uno de ellos tiene que ser el ánimo bajo o la pérdida de interés en lo que antes gustaba.</p>"
          "<p>Es frecuente: la Organización Mundial de la Salud estima que afecta a alrededor del <strong>5% de los adultos</strong> en el mundo, más a mujeres que a hombres. Y es tratable.</p>")
    + sec("Señales frecuentes",
          ul(["Tristeza o sensación de vacío.", "Perder el interés por actividades que antes gustaban.",
              "Cambios en el apetito; dormir mucho o muy poco.", "Cansancio extremo.",
              "Desesperanza, irritabilidad, ansiedad o culpa.", "Dolores sin causa clara.",
              "Aislarse de los demás.", "Más consumo de alcohol u otras sustancias.",
              "Pensamientos de muerte o de suicidio."]))
    + sec("Qué tratamientos funcionan",
          "<p>La OMS indica que hay tratamientos eficaces y que los <strong>tratamientos psicológicos son el primer paso</strong>: entre ellos menciona la terapia cognitivo-conductual, "
          "la activación conductual, la psicoterapia interpersonal y el entrenamiento en resolución de problemas. "
          "En los casos moderados y graves pueden combinarse con antidepresivos indicados por un médico; en la depresión leve no suelen ser necesarios.</p>"
          "<p>Pedir ayuda no es exagerar: cuanto antes se empieza, más fácil es salir.</p>")
    + sec("Cómo acompañar a alguien con depresión",
          ul(["Escuchar sin juzgar ni minimizar (\"poné de tu parte\" no ayuda).",
              "Animar a consultar y ofrecerse a acompañar a la primera entrevista.",
              "Mantener el contacto aunque la persona se aísle.",
              "Si habla de morir o de hacerse daño, tomarlo en serio y buscar ayuda en el momento."]))
    + sec(*COMO_SINAPSIS),
    faqs=[
        ("¿Cuánto tiempo tienen que durar los síntomas para que sea depresión?", "Según MedlinePlus, al menos dos semanas, la mayor parte del día y casi todos los días, con ánimo bajo o pérdida de interés como uno de los síntomas."),
        ("¿La depresión se trata solo con medicación?", "No. La OMS indica que los tratamientos psicológicos son el primer tratamiento; la medicación puede sumarse en casos moderados o graves, indicada por un médico."),
        ("¿A quién llamo si alguien piensa en suicidarse?", "A la línea de prevención del suicidio: 135 (gratuita) o (011) 5275-1135 / 0800 345 1435 desde todo el país. Ante una emergencia, guardia más cercana o 107."),
        ("¿Puedo hacer terapia online?", "Sí. En Centro Sinapsis la psicología se puede hacer en la sede de Berazategui o de forma online."),
    ],
    sources=["medline_depresion", "oms_depresion", "cas"],
    related=["panico", "adolescentes", "psico", "tcc", "primera", "guias"],
))

# ───────────── 3. SALUD MENTAL EN LA ADOLESCENCIA ─────────────
PAGINAS.append(dict(
    slug="salud-mental-adolescentes.html", ilu="habilidades-sociales", articulo=True,
    title="Salud mental en adolescentes: señales para consultar",
    desc="Ansiedad, depresión y cambios de conducta en la adolescencia: qué es esperable, qué señales piden consulta y cómo hablar con tu hijo. Guía con datos de la OMS.",
    crumb_parent=("Guías para familias", "guias.html"), crumb="Salud mental adolescente", tag="Guía · Adolescentes",
    h1="Salud mental en la adolescencia: cuándo preocuparse y cómo ayudar",
    lead="Qué cambios son parte de crecer, cuáles piden una consulta y cómo acompañar sin invadir.",
    cta="Consultar por mi hijo o hija adolescente", motivo="emocional",
    wa="Hola! Quisiera consultar por mi hijo/a adolescente.",
    about={"@type": "Thing", "name": "Salud mental de los adolescentes"},
    body=
    sec("Por qué prestar atención",
        "<p>La Organización Mundial de la Salud estima que <strong>uno de cada siete adolescentes</strong> de 10 a 19 años tiene algún trastorno mental. "
        "La ansiedad y la depresión están entre los más frecuentes, y aumentan entre los 15 y los 19 años. Muchos casos no se detectan ni se tratan.</p>"
        "<p>Los cambios de humor, la necesidad de privacidad o pasar más tiempo con amigos son parte de crecer. "
        "Lo que conviene mirar es <strong>cuánto duran los cambios, qué tan intensos son y cuánto afectan su vida</strong>.</p>")
    + sec("Señales para consultar",
          ul(["Tristeza, irritabilidad o enojo que duran semanas.",
              "Dejar de ver a amigos o de hacer lo que le gustaba.",
              "Cambios fuertes en el sueño o en la alimentación.",
              "Caída marcada en la escuela o faltar seguido.",
              "Miedos o nervios que le impiden salir, ir a clase o dormir.",
              "Consumo de alcohol u otras sustancias.",
              "Lastimarse a propósito, o hablar de morir o de no querer vivir."]))
    + AYUDA_YA
    + sec("Qué puede aumentar el riesgo",
          "<p>Según la OMS, influyen situaciones adversas y la presión social, la violencia (incluido el acoso escolar y la violencia sexual), "
          "una crianza muy severa, los problemas económicos graves en la familia y el consumo de alcohol. "
          "Sobre las pantallas y las redes sociales, la OMS señala que los medios digitales pueden ayudar o perjudicar; "
          "más que prohibir, sirve saber qué hace, con quién habla y cómo se siente después.</p>")
    + sec("Cómo hablar con tu hijo o hija",
          ul(["Elegir un momento tranquilo y preguntar con curiosidad, no en tono de reproche.",
              "Escuchar más de lo que se habla y no minimizar (\"ya se te va a pasar\").",
              "Decir lo que notaste con hechos concretos: \"te veo dejar el fútbol y comer menos\".",
              "Proponer la consulta como un espacio para él o ella, no como un castigo.",
              "Respetar la confidencialidad de la terapia: el profesional avisa a la familia si hay un riesgo."]))
    + sec("Cómo trabajamos en Centro Sinapsis",
          "<p>En Berazategui atendemos adolescentes con <a href=\"psicologia-berazategui.html\">psicología</a> y, cuando hay dificultades escolares, con "
          "<a href=\"psicopedagogia-dificultades-aprendizaje.html\">psicopedagogía</a> y <a href=\"orientacion-vocacional-ocupacional-berazategui.html\">orientación vocacional</a>. "
          "La primera entrevista puede ser con la familia, con el adolescente o con ambos. "
          "No recetamos medicación: si hace falta, trabajamos junto con el médico o psiquiatra.</p>"
          "<p>Recibimos familias de todo Berazategui y de Quilmes y Florencio Varela. <a href=\"obras-sociales-prepagas.html\">Ver coberturas</a>.</p>"),
    faqs=[
        ("¿Cuántos adolescentes tienen problemas de salud mental?", "La OMS estima que uno de cada siete adolescentes de 10 a 19 años tiene algún trastorno mental; la ansiedad y la depresión están entre los más frecuentes."),
        ("¿Cómo sé si es una etapa o algo para consultar?", "Mirá cuánto duran los cambios, qué tan intensos son y si afectan la escuela, los amigos, el sueño o la comida. Si duran semanas o hay señales de riesgo, consultá."),
        ("¿Qué hago si mi hijo habla de no querer vivir?", "Tomalo en serio y buscá ayuda en el momento: línea 135 (gratuita) o (011) 5275-1135 / 0800 345 1435, guardia más cercana o 107."),
        ("¿Mi hijo tiene que querer ir al psicólogo?", "Ayuda que esté de acuerdo, pero no es imprescindible al principio. Muchas veces la primera entrevista es con la familia, para pensar juntos cómo plantearlo."),
    ],
    sources=["oms_adolescentes", "medline_depresion", "cas"],
    related=["depresion", "panico", "psico", "vocacional", "psicoped", "guias"],
))


if __name__ == "__main__":
    P.FECHA = FECHA
    for a in PAGINAS:
        with open(os.path.join(P.ROOT, a["slug"]), "w", encoding="utf-8") as f:
            f.write(P.page(a))
        print("ok", a["slug"], len(a["title"]), len(a["desc"]))
