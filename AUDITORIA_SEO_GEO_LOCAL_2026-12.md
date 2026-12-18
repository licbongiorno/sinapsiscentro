# Auditoría SEO, GEO y local de Centro Sinapsis: por qué llegan más consultas de Florencio Varela que de Berazategui

**Fecha:** 18/12/2026 · **Sitio:** https://sinapsiscentro.com.ar · **Sede:** Calle 27 Nº3907 esq. 139, Berazategui, provincia de Buenos Aires, Argentina

> **Sobre "Villa España":** es un **barrio del partido de Berazategui** (Buenos Aires, Argentina), no el país. Así figura la dirección de la sede en OpenStreetMap, con el código postal B1884. Todo este informe se refiere a Berazategui y a la Zona Sur del Gran Buenos Aires.

Este informe complementa los anteriores (`ESTRATEGIA_VISIBILIDAD_ZONA_SUR.md`, `AUDITORIA_INTEGRAL_2026-11.md`, `SEGUIMIENTO_GEO.md`) y no repite lo que ya está resuelto ahí.

## Cómo leer este informe

Cada afirmación lleva una de estas marcas:

| Marca | Significado |
|---|---|
| **[H] Hecho** | Lo medí o lo verifiqué hoy. Se explica cómo |
| **[I] Indicio** | Hay evidencia parcial que apunta en esa dirección, pero no alcanza para darlo por probado |
| **[X] Hipótesis** | Explicación posible, sin evidencia todavía. Se indica cómo comprobarla |
| **[N] No medible desde acá** | Hace falta un acceso o un dato que no tengo |

### Qué pude hacer y qué no

| Prueba | Estado | Detalle |
|---|---|---|
| Inspección del sitio en producción (63 URL del sitemap) | ✅ Hecha | Títulos, H1, canonical, robots, datos estructurados, NAP, menciones geográficas |
| Geolocalización de la sede | ✅ Hecha | OpenStreetMap (Nominatim) y límites oficiales de los partidos en OSM |
| Rendimiento | ✅ Hecho con Lighthouse 12 en local (perfil móvil) | PageSpeed Insights no respondió: la cuota diaria de la API estaba agotada |
| Accesos de rastreadores (Googlebot, Bingbot, GPTBot, PerplexityBot) | ✅ Hecho | Todos reciben 200 y el mismo HTML |
| Búsquedas web | ✅ Hechas, con límites | El buscador disponible **no está localizado en Argentina**: sirve para saber qué fuentes existen, no para conocer posiciones |
| Doctoralia por localidad | ✅ Hecho | 6 páginas leídas (Berazategui vs. Florencio Varela) |
| Posiciones reales en Google y Bing | ❌ No medible | Sin ubicación argentina ni Search Console. Bing, además, sirve resultados degradados a pedidos automáticos: lo probé y devolvió resultados sin relación en consultas de control, así que **descarté esa medición** |
| Google Maps, Bing Maps y ficha de Google | ❌ No medible | La ficha se carga con JavaScript y no expone datos sin sesión |
| ChatGPT, Gemini, Copilot, Perplexity | ❌ No consultados | No tengo cuentas ni acceso a esas plataformas desde acá. **No informo resultados que no obtuve** |
| Claude con búsqueda web | ✅ Probado | Es el buscador que usé yo: ver §4 |

---

## 1. Diagnóstico ejecutivo

1. **El sitio no es la causa del fenómeno Florencio Varela.** [H] El sitio nombra Berazategui 271 veces, Quilmes 88 y Florencio Varela solo 20. Si el sitio "empujara" pacientes de alguna localidad vecina, sería Quilmes, no Florencio Varela. Además, el sitio casi no aparece en buscadores (punto 2), así que difícilmente sea el canal principal de esas consultas.
2. **El sitio tiene muy poca presencia en los índices.** [H] El buscador que usé no devolvió ninguna página de sinapsiscentro.com.ar, ni buscando "Centro Sinapsis" Berazategui ni buscando el dominio. Internet Archive no tiene ninguna captura del dominio. En noviembre se había observado lo mismo. [N] Cuántas páginas están indexadas en Google y en Bing solo lo dicen Search Console y Bing Webmaster Tools.
3. **La explicación más probable es una combinación de oferta, distancia y medición, no de SEO:**
   - [I] **Florencio Varela tiene muy poca oferta privada interdisciplinaria visible.** En Doctoralia, las 8 primeras fichas de "terapia ocupacional" y de "psicología" para Florencio Varela son todas de **otras** localidades; dos de ellas están en Berazategui (Promed y Mdl Consultorio). Quien busca desde Varela recibe opciones de afuera, y Sinapsis está entre las más cercanas.
   - [I] **En Berazategui, en cambio, Sinapsis compite con más oferta local:** Promed, Mdl Consultorio, Cardia, CETIB, GME y muchos profesionales independientes.
   - [H] **La sede está en el barrio Villa España de Berazategui (CP 1884), en el oeste del partido,** a 3,3 km del límite con Florencio Varela. Bosques (Varela) queda a 4,9 km y Zeballos a 5,4 km. Hudson está a unos 6 km, Gutiérrez a 6,5 km y El Pato a 13 km.
   - [X] **Florencio Varela es más grande** (496.433 habitantes en el censo 2022) y tiene más demanda de terapias infantiles.
   - [X] **Hay que revisar cómo se registra la localidad del paciente** antes de sacar conclusiones (§2, H1).
4. **El sitio se presenta como regional y no como un centro de barrio de Berazategui.** [H] "Zona Sur" aparece 170 veces. El H1 de la home no nombra ni el centro ni la localidad. Las dos páginas institucionales más fuertes tienen "Zona Sur" en el H1, no "Berazategui". Eso no explica a Varela, pero **sí debilita la asociación con Berazategui**.
5. **Para las IA, Sinapsis hoy prácticamente no existe como entidad.** [H] Claude con búsqueda web no lo encuentra. Hay homónimos que confunden: Instituto Sinapsis (Rosario), Sinapsis Consultora y Sinapsis Emergencias S.A. [N] Las otras IA no se pudieron consultar desde acá.
6. **No hay forma de medir de dónde viene cada paciente.** [H] El sitio tiene GA4, pero no tiene píxeles de anuncios, y los enlaces de WhatsApp no llevan ninguna marca de origen. Ningún formulario pregunta la localidad. **Esta es la corrección más urgente:** sin ese dato, cualquier explicación del fenómeno es una hipótesis.

---

## 2. El fenómeno Florencio Varela vs. Berazategui

### 2.1 Geografía medida

[H] Coordenadas del esquema del sitio: −34,77923, −58,20902. Según OpenStreetMap, corresponden a **Calle 27, barrio Villa España, Partido de Berazategui, provincia de Buenos Aires, CP B1884**. Las distancias son en línea recta:

| Lugar | Partido | Distancia |
|---|---|---|
| Estación Ranelagh | Berazategui | 1,2 km |
| Estación Berazategui (centro) | Berazategui | 1,8 km |
| Sourigues | Berazategui | 3,1 km |
| **Límite con Florencio Varela** | — | **3,3 km** |
| Límite con Quilmes | — | 3,4 km |
| Plátanos | Berazategui | 3,5 km |
| Ezpeleta | Quilmes | 3,8 km |
| **Bosques** | Florencio Varela | **4,9 km** |
| **Zeballos** | Florencio Varela | **5,4 km** |
| Hudson | Berazategui | ~6 km |
| Juan María Gutiérrez | Berazategui | 6,5 km |
| Centro de Florencio Varela | Florencio Varela | 6,9 km |
| Villa Vatteone | Florencio Varela | 7,1 km |
| Quilmes centro | Quilmes | 7,7 km |
| El Pato | Berazategui | 13,1 km |

[H] Superficie de cada partido dentro de cada radio de la sede (cálculo propio con los límites de OSM):

| Radio | Berazategui | Florencio Varela | Quilmes |
|---|---|---|---|
| 3 km | 28 km² | 0 | 0 |
| 5 km | 60 km² | 10 km² | 8 km² |
| 7 km | 83 km² | 34 km² | 26 km² |

**Conclusión:** la cercanía **no alcanza** para explicar el fenómeno. Dentro de 7 km hay 2,5 veces más superficie de Berazategui que de Florencio Varela. Superficie no es población: los barrios del norte de Varela son densos y parte del sur de Berazategui es periurbana. Aun así, solo con la distancia deberían llegar más pacientes de Berazategui. **Algo más está pasando.**

### 2.2 Hipótesis

Ordenadas de mayor a menor probabilidad. La probabilidad es mi estimación con la evidencia disponible hoy.

#### H1. Sesgo de medición: "Florencio Varela" incluye barrios que están a 5 km de la sede

| | |
|---|---|
| **Qué podría pasar** | Familias de Bosques, Zeballos o Villa Vatteone dicen "soy de Varela", y quizás se anotan como Varela pacientes que en realidad viven en el límite. También puede pasar al revés: pacientes de Berazategui que llegan caminando o por recomendación y nadie registra de dónde vienen. Si el dato sale de WhatsApp, depende de que la persona lo diga |
| **Evidencia** | [H] No hay ningún campo de localidad ni marca de origen en los contactos del sitio. [H] Bosques y Zeballos quedan a 5 km, más cerca que Hudson o Gutiérrez |
| **Probabilidad** | Media. No explica todo, pero puede inflar la diferencia |
| **Cómo comprobarlo** | Planilla de admisión con **barrio + partido + "¿cómo nos conociste?"** (Google Maps / búsqueda en Google / Instagram / Facebook / recomendación de un profesional / escuela / obra social / un familiar o conocido / otro). Revisar las fichas actuales por domicilio y no por lo que dijo la persona |
| **Acción** | Ver Prioridad 1.1 |

#### H2. Vacío de oferta en Florencio Varela: Google y los directorios amplían el radio

| | |
|---|---|
| **Qué podría pasar** | Cuando hay pocos negocios relevantes cerca de quien busca, Google Maps muestra opciones más lejanas. En Florencio Varela hay poca oferta privada interdisciplinaria con presencia digital, así que Sinapsis, a 5–7 km, entra en el mapa. En Berazategui, en cambio, compite con más centros a menos distancia del usuario |
| **Evidencia** | [I] Doctoralia, 18/12/2026: en "Centros de terapia ocupacional en Florencio Varela" y "Centros de psicología en Florencio Varela", **ninguna de las 8 primeras fichas está en Varela**. Son de Berazategui (Promed, Mdl), Quilmes, Lanús, Lomas y CABA. En "diagnóstico y tratamiento de TEA en Florencio Varela", las 8 primeras son de Quilmes, Banfield, Lanús y Lomas. En "psicología en Berazategui" sí aparecen centros locales (Promed, Mdl, Cardia). [I] Las búsquedas web para Varela devuelven sobre todo el centro **público** de rehabilitación inaugurado en noviembre de 2025 y un solo equipo privado (Rêves, Leandro N. Alem 209) |
| **Probabilidad** | **Alta**. Es la explicación más consistente con la evidencia |
| **Cómo comprobarlo** | (a) En la ficha de Google → Rendimiento → **"Búsquedas que mostraron tu perfil"**: ver si aparecen términos con "varela", "bosques" o "zeballos". (b) Medición manual en el celular, con ubicación real, desde el centro de Varela, Bosques, el centro de Berazategui y Hudson, para 4 consultas ("psicopedagoga", "terapia ocupacional", "fonoaudióloga infantil", "centro terapéutico"), anotando la posición en el mapa y los competidores (planilla `seguimiento-posiciones.csv`). (c) Alternativa paga: una grilla de Local Falcon o BrightLocal de 7×7 puntos con 1,5 km de separación, que muestra la posición en el mapa punto por punto |
| **Acción** | No hay que "corregir" nada para Varela: es una ventaja. Para Berazategui, ver Prioridad 2 |

#### H3. Demanda: Florencio Varela tiene más población y más necesidad no cubierta

| | |
|---|---|
| **Qué podría pasar** | Más habitantes, población más joven y menos centros privados hacen que más familias de Varela salgan de su partido a buscar terapias |
| **Evidencia** | [H] Florencio Varela: 496.433 habitantes (censo 2022, tabla de la SCBA basada en INDEC). [N] No pude confirmar con una fuente primaria el dato del partido de Berazategui. [X] El perfil etario y la cobertura de obras sociales, sin datos |
| **Probabilidad** | Media-alta como factor que se suma a H2 |
| **Cómo comprobarlo** | INDEC Redatam: población de 0 a 14 años por partido. Cruzarlo con la cantidad de pacientes por partido para obtener pacientes cada 10.000 niños |
| **Acción** | Ninguna en SEO. Es un dato para decidir dónde invertir |

#### H4. Coberturas: familias de Varela que no encuentran prestador con su obra social o con CUD

| | |
|---|---|
| **Qué podría pasar** | Sinapsis atiende con CUD y 30 coberturas por discapacidad. Si en Varela hay pocos prestadores de esas obras sociales, las familias llegan por la cartilla, por la obra social o por recomendación de otras familias con CUD |
| **Evidencia** | [X] Sin datos. [I] Doctoralia muestra pocos prestadores en Varela (H2) |
| **Probabilidad** | Media |
| **Cómo comprobarlo** | Tabla dinámica de pacientes por **partido × tiene CUD × obra social**. Si en Varela la proporción con CUD es claramente mayor, se confirma |
| **Acción** | Si se confirma, la página de coberturas y la de discapacidad son la puerta de entrada para Varela: hay que cuidarlas |

#### H5. Recomendaciones y redes de derivación (boca en boca, escuelas, pediatras, profesionales)

| | |
|---|---|
| **Qué podría pasar** | Uno o dos derivadores (un pediatra, un equipo de orientación escolar, un grupo de WhatsApp de familias con TEA, la cartera previa de un profesional del equipo) concentran la llegada desde Varela |
| **Evidencia** | [X] Ninguna verificable desde acá |
| **Probabilidad** | Media. En salud infantil, la recomendación suele pesar más que la búsqueda |
| **Cómo comprobarlo** | La pregunta "¿cómo nos conociste?" (H1). Preguntarle también a cada profesional del equipo si traía pacientes de Varela |
| **Acción** | Si se confirma, replicar esa red en Berazategui: escuelas, jardines y pediatras del partido (Prioridad 5) |

#### H6. Publicidad paga o publicaciones con segmentación por radio

| | |
|---|---|
| **Qué podría pasar** | Una campaña de Meta o Google Ads con radio alrededor de la sede llega de forma desproporcionada a Varela, por población, edad o costo por resultado |
| **Evidencia** | [H] El sitio no tiene píxel de Meta ni etiqueta de Google Ads. Si hay campañas, van directo a WhatsApp o Instagram y su efecto **no se ve en la web** |
| **Probabilidad** | Desconocida. Depende de si hubo campañas |
| **Cómo comprobarlo** | Administrador de anuncios de Meta → Desglose → **Región/Ciudad** de las campañas de los últimos 6 meses. Google Ads → Ubicaciones → Informe de ubicaciones de usuarios |
| **Acción** | Segmentar por ubicación con presupuesto separado: Berazategui por un lado y Varela/Quilmes por otro |

#### H7. Ficha de Google: pin, dirección o área de servicio mal configurados

| | |
|---|---|
| **Qué podría pasar** | Si el pin está corrido, si la dirección figura como "Villa España" sin "Berazategui" o si el área de servicio incluye Varela con mucho peso, Google puede asociar la ficha a otra zona |
| **Evidencia** | [N] La ficha no se pudo leer desde acá. [H] La descripción de la ficha preparada en `GUIA_PRODUCTOS_GOOGLE.md` nombra a Florencio Varela en segundo lugar, después de Quilmes. Es un detalle menor: la descripción no es factor de ranking |
| **Probabilidad** | Baja-media |
| **Cómo comprobarlo** | Desde business.google.com, revisar: (1) que el pin caiga exactamente sobre la puerta de Calle 27 y 139; (2) la dirección completa con "Berazategui" y CP 1884; (3) el área de servicio; (4) la categoría principal y las secundarias |
| **Acción** | Prioridad 1.3 |

#### H8. El sitio envía señales que favorecen a Florencio Varela

| | |
|---|---|
| **Evidencia** | [H] **Rechazada.** Berazategui tiene 271 menciones, Florencio Varela 20 y Quilmes 88. El esquema declara Berazategui como localidad. El NAP es consistente en las 63 páginas. Hay una sola contradicción: las metaetiquetas `geo.position`/`ICBM` decían −34,76 / −58,21, un punto **2,1 km** al norte de la sede (cerca de la estación), en las 63 páginas. Ya la corregí. Google ignora esas metaetiquetas; Bing las tuvo en cuenta en el pasado |
| **Probabilidad** | Baja |

### 2.3 Conclusión sobre el fenómeno

Con la evidencia disponible, Google y Bing **probablemente sí ubican a Sinapsis en Berazategui**: la dirección, las coordenadas y el contenido son consistentes. Lo que cambia es **contra quién compite en cada localidad**. En Varela es una de las pocas opciones interdisciplinarias privadas a menos de 7 km. En Berazategui es una más entre varias, y la más nueva (abrió en febrero de 2026), con menos reseñas y menos antigüedad que CETIB o Promed.

Esto es un **indicio fuerte, no un hecho**. Se confirma o se descarta en 30 días con H1, H2(a) y H6.

---

## 3. Google y Bing

| Aspecto | Google | Bing |
|---|---|---|
| Acceso del rastreador | [H] 200, HTML completo | [H] 200, HTML completo |
| Verificación | [I] GA4 presente (G-EMSJLNLRVJ). Search Console: [N] | [H] `BingSiteAuth.xml` publicado. [H] Clave de IndexNow publicada |
| Páginas indexadas | [N] Search Console → Páginas | [N] Bing WMT → Páginas. **Importante:** Bing alimenta a Copilot y a parte de la búsqueda de ChatGPT |
| Presencia en buscadores no localizados | [H] Ninguna página del sitio apareció en 7 búsquedas de marca, servicio y localidad | Medición descartada (Bing degrada los pedidos automáticos) |
| Mapa / paquete local | [N] | [N] ¿Existe la ficha de **Bing Places**? Si no, crearla importándola desde Google |

**Qué necesito para completar esta sección:**

1. Search Console: exportar "Rendimiento → Consultas" y "Países/Páginas" de los últimos 3 meses, y la captura de "Páginas → Indexadas / No indexadas".
2. Bing Webmaster Tools: la misma información, más "Inspección de URL" de la home.
3. Ficha de Google → Rendimiento: "Búsquedas que mostraron tu perfil", llamadas, clics al sitio y solicitudes de indicaciones (6 meses).
4. GA4 → Informes → Usuarios → **Ciudad**: si Varela aparece más que Berazategui en el sitio, se confirma que la búsqueda pesa; si no, el canal es otro.

---

## 4. Visibilidad en inteligencia artificial

Separo dos fenómenos distintos:

- **Aparecer en resultados:** que el sitio esté indexado.
- **Ser citado o recomendado:** que la IA nombre a Sinapsis en su respuesta.

| Plataforma | Fuente principal (hecho conocido de cada producto) | Resultado |
|---|---|---|
| **Claude** (con búsqueda web) | Su buscador | [H] 18/12/2026. "Centro Sinapsis" Berazategui: **no lo encuentra**. Devuelve resultados municipales sin relación. `sinapsiscentro.com.ar`: **no lo encuentra** y lo confunde con Instituto Sinapsis (Rosario), Sinapsis Consultora y Sinapsis Emergencias S.A. "Centro interdisciplinario Berazategui…": devuelve Doctoralia y Psychology Today. **Hoy Claude no recomienda ni cita a Sinapsis** |
| Claude (sin búsqueda) | Datos de entrenamiento | [H] El centro abrió en febrero de 2026 y no tiene menciones externas: no hay datos sobre Sinapsis en el modelo |
| ChatGPT | Búsqueda propia y de terceros, incluido Bing | [N] |
| Copilot | Bing | [N] Depende de la indexación en Bing |
| Gemini / AI Overviews | Índice de Google y Google Maps | [N] Probablemente la mejor oportunidad, porque la ficha de Google existe |
| Perplexity | Índice propio y de terceros | [N] |

**Por qué hoy no lo recomiendan.** No es un problema técnico del sitio:

- [H] `robots.txt` permite explícitamente a GPTBot, ClaudeBot, PerplexityBot, Google-Extended y otros.
- [H] Hay `llms.txt` y `llms-full.txt`.
- [H] El esquema `MedicalClinic` es válido (0 bloques JSON-LD con errores en 63 páginas), con 53 FAQPage y 9 personas con matrícula.

El problema es que **ninguna fuente externa confirma que Sinapsis existe**:

- [H] Ningún directorio: Doctoralia no tiene ninguna ficha en Calle 27.
- [H] Ninguna nota de prensa.
- [H] Ninguna captura en Internet Archive.

Los motores de respuesta recomiendan entidades confirmadas por varias fuentes independientes. Un sitio solo, por bueno que sea, no alcanza.

**Medición pendiente:** el protocolo ya está armado en `SEGUIMIENTO_GEO.md` (20 consultas × 5 plataformas). Recomiendo hacer la ronda reducida (8 consultas) **antes** y **90 días después** de las acciones de la Prioridad 4.

---

## 5. Auditoría técnica SEO

| Punto | Estado | Efecto en la visibilidad |
|---|---|---|
| Indexabilidad | [H] 63/63 URL del sitemap con 200, `index, follow`, canonical propio y un solo H1. 404 real en URL inexistentes | Correcto |
| `robots.txt` y sitemap | [H] Correctos. El validador del repo da 0 errores y avisos de `lastmod` desactualizado | Bajo. Conviene actualizar los `lastmod` para que Bing (IndexNow) recrawlee |
| Redirección www → sin www | [H] **307 (temporal)** | Medio. Una 307 no consolida señales. Pasarla a 308 en Vercel (ya figuraba como X1 en `DATOS_PENDIENTES`) |
| Títulos y descripciones | [H] Sin duplicados. Títulos de 29 a 65 caracteres | Correcto |
| **H1 de la home** | [H] "¿Te preocupa el desarrollo o el bienestar de alguien que querés?" | **Medio-alto para lo local.** La página con más autoridad no dice, en su encabezado principal, qué es ni dónde está |
| H1 de los servicios | [H] Psicología y Fonoaudiología dicen "en Berazategui". Terapia Ocupacional y Psicopedagogía, no | Medio. Son dos de las especialidades que pediste medir |
| "Zona Sur" vs. "Berazategui" | [H] 170 vs. 271 menciones. Los H1 de centro terapéutico y discapacidad dicen "Zona Sur" | Medio. Posiciona al centro como regional |
| Datos estructurados | [H] `MedicalClinic` con dirección, coordenadas, horarios, `hasMap`, `sameAs`. Faltaba el `postalCode` (**agregado**: B1884). El `areaServed` lista 8 ciudades con el mismo peso | Bajo-medio |
| NAP | [H] Consistente: "Calle 27 Nº3907 esq. 139" en el 95 % de los casos; teléfono único | Correcto |
| Coordenadas contradictorias | [H] `geo.position`/`ICBM` a 2,1 km de la sede en 63 páginas | **Corregido** en este cambio, también en los generadores `scripts/seo_geo.py` y `scripts/plantilla_paginas.py` |
| Rendimiento (Lighthouse, móvil, laboratorio) | [H] Home: rendimiento 84, SEO 100, accesibilidad 97, LCP 1,6 s, **TBT 630 ms**, CLS 0, 495 KiB. Psicología: rendimiento 86, **LCP 3,1 s**, TBT 320 ms | Bajo para el ranking. El TBT alto de la home anticipa un INP mediocre en celulares de gama baja. El HTML de la home pesa 215 KB |
| Datos de campo (CrUX) | [N] Probablemente no hay suficiente tráfico para tenerlos | — |
| Canibalización | [I] "Centro terapéutico/interdisciplinario Berazategui" lo pueden responder la home, `centro-terapeutico-zona-sur` y `centro-discapacidad-zona-sur` | Medio. Definir la home como única página para "centro interdisciplinario en Berazategui" |
| Contenido duplicado | [H] Sin títulos ni descripciones duplicadas. Las páginas comparten bloques de NAP y CTA (normal) | Bajo |
| Enlaces externos entrantes | [H] No se encontró ninguno indexado | **Alto.** Es la principal debilidad del dominio |
| Medición | [H] GA4 sí. Sin UTM en WhatsApp, sin píxeles de anuncios, sin campo de localidad | **Alto** para decidir |

---

## 6. SEO local

| Aspecto | Estado |
|---|---|
| Ubicación interpretada | [H] Barrio Villa España, partido de Berazategui (Buenos Aires), CP 1884. Dentro del partido, a 3,3 km del límite con Varela |
| Ficha de Google | [I] Existe (cid 5930275738289020809). [N] Categorías, reseñas, pin, fotos, preguntas y respuestas |
| Bing Places | [N] Verificar si existe |
| Directorios | [H] No figura en Doctoralia, que es el directorio que domina las búsquedas por especialidad y localidad |
| Competidores en Berazategui con presencia | [H] Promed Berazategui, Mdl Consultorio, Cardia (Doctoralia); CETIB (cartilla OSPOCE). [I] GME Salud Integral aparece en las páginas de Berazategui, pero su dirección es de Lanús |
| Competidores locales en Varela | [I] Equipo Rêves (L. N. Alem 209) y el centro provincial de rehabilitación (público) |
| Reseñas | [N] Comparar la cantidad y la frecuencia contra Promed y CETIB |

**¿Google nos interpreta como centro de Berazategui o regional?** Por la ficha y la dirección, como centro de Berazategui. Por el sitio, como centro regional de Zona Sur. La posición en el mapa depende sobre todo de la distancia, la relevancia de las categorías y la prominencia (reseñas y menciones). En Berazategui hoy se pierde por **prominencia** (centro nuevo, sin menciones externas), no por ubicación.

---

## 7. GEO: lo que el sitio ya tiene y lo que falta

| Lo que una IA necesita saber | ¿Está en el sitio? | ¿Lo confirma una fuente externa? |
|---|---|---|
| Qué es | ✅ `llms.txt`, esquema, home | ❌ |
| Dónde está | ✅ Dirección, coordenadas y mapa | ⚠️ Solo la ficha de Google |
| Profesionales y especialidades | ✅ 9 personas con matrícula | ❌ No figuran en directorios profesionales |
| Localidades que atiende | ✅ `areaServed` y la página de centro terapéutico | ❌ |
| Cómo pedir turno | ✅ WhatsApp | ⚠️ Ficha de Google |
| Diferencial | ⚠️ Implícito (interdisciplina, CUD, evaluaciones ADOS-2) | ❌ |
| Desambiguación del nombre | ⚠️ El esquema usa "Centro Sinapsis" y "Sinapsis – Centro de Salud Integral" | ❌ Hay 3 homónimos más visibles |

---

## 8. Competencia

| Competidor | Localidad real | Dónde aparece | Ventaja sobre Sinapsis | Oportunidad |
|---|---|---|---|---|
| Promed Berazategui | Calle 148 Nº1015, Berazategui | Doctoralia: psicología en Berazategui **y en Florencio Varela** | Ficha de centro en Doctoralia, antigüedad | Sinapsis ofrece más especialidades de desarrollo infantil |
| CETIB | Calle 15 Nº5125, Berazategui | Cartilla de OSPOCE, Registro Nacional de Prestadores | Inscripción como prestador desde 2008 | Contenido web: Sinapsis tiene mucho más |
| Mdl Consultorio | Av. 21 e/144 y 144a, Berazategui | Doctoralia: psicología, fonoaudiología y psicopedagogía, en Berazategui y Varela | Ficha de centro | Ídem |
| Cardia | Calle 11 Nº4586, Berazategui | Doctoralia, psicología | Ficha de centro | Ídem |
| Equipo Rêves | L. N. Alem 209, Florencio Varela | Doctoralia, TEA en Varela | Único equipo privado local visible para TEA | Sinapsis tiene ADOS-2/ADI-R (pendiente de confirmar quién lo administra) |
| Atención Terapéutica Pediátrica, Centro Ciqo, Equipo Interdisciplinario en Trastornos de la Infancia | Quilmes | Doctoralia en Berazategui y en Varela | Presencia en directorios | — |

[N] La autoridad de dominio, los backlinks y las reseñas de cada competidor requieren herramientas pagas (Ahrefs o Semrush) o revisar las fichas a mano.

**Lo que hacen mejor:** estar en Doctoralia y en las cartillas. **Lo que hace mejor Sinapsis:** contenido propio por servicio y por problema, preguntas frecuentes, matrículas publicadas y fuentes citadas. Ningún competidor observado tiene algo comparable.

---

## 9. Problemas y oportunidades

| # | Problema | Tipo | Impacto |
|---|---|---|---|
| P1 | No se registra la localidad ni el canal de llegada | Medición | Alto |
| P2 | Sin menciones ni enlaces externos; no figura en Doctoralia | Autoridad / GEO | Alto |
| P3 | El H1 de la home no dice qué es ni dónde está | On-page local | Medio-alto |
| P4 | Mensaje regional ("Zona Sur") por encima de "Berazategui" en las páginas institucionales | On-page local | Medio |
| P5 | Indexación sin verificar en Google y Bing | Técnico | Alto hasta verificarla |
| P6 | Redirección www 307 | Técnico | Medio |
| P7 | Coordenadas meta contradictorias | Técnico | Bajo (**corregido**) |
| P8 | Homónimos (Instituto Sinapsis, Sinapsis Consultora) | GEO | Medio |
| P9 | TBT de 630 ms en la home | Rendimiento | Bajo |
| O1 | Varela tiene poca oferta local: es un mercado a cuidar, no un error | Negocio | Alto |
| O2 | Doctoralia muestra centros de Berazategui en sus páginas de Varela: estar ahí sirve para las dos localidades | Local | Alto |

---

## 10. Plan de acción priorizado

### Ya implementado en el sitio (PR #42)

| Acción del plan | Qué se hizo |
|---|---|
| 1.1 y 1.2 (medición, en la web) | El formulario de consulta y el asistente de turno ahora tienen un campo opcional **"Barrio o localidad"**, que se agrega al mensaje de WhatsApp ("Barrio / localidad: …"). Así la secretaría ve de dónde escribe cada familia que llega por la web. La pregunta "¿cómo nos conociste?" sigue pendiente en la admisión |
| 1.6 | Coordenadas `geo.position`/`ICBM` alineadas con la sede en las 63 páginas y en los generadores |
| 2.1 | Nuevo H1 de la home: "Centro Sinapsis · Centro interdisciplinario en Berazategui". La pregunta "¿Te preocupa el desarrollo…?" queda igual a la vista, como título visual |
| 2.2 | H1 con "en Berazategui" en Terapia ocupacional y Psicopedagogía |
| 2.3 | H1 de centro terapéutico y discapacidad: "en Berazategui (Zona Sur)". Código postal B1884 y "Provincia de Buenos Aires" en el esquema |
| 4.1 (en la web) | Esquema y `llms.txt` con el nombre "Centro Sinapsis Berazategui", ubicación "Berazategui, provincia de Buenos Aires, Argentina" y aclaración de que no es el Instituto Sinapsis de Rosario ni Sinapsis Consultora |

**Segunda tanda (PR siguiente):**

| Mejora | Qué se hizo |
|---|---|
| Títulos institucionales | "Equipo profesional", "Nuestra historia" y "Obras sociales y prepagas" ahora nombran Berazategui en el H1 (y en el título de las dos primeras) |
| Dirección completa | Pie de página de 56 páginas: "Calle 27 Nº3907 esq. 139, Berazategui (B1884), Provincia de Buenos Aires". En la home se suma "Argentina" |
| Barrio en todos los WhatsApp | Los enlaces fijos de WhatsApp agregan al final una línea "Barrio / localidad: " para completar (por JavaScript, en las 54 páginas con `js/consulta.js`) |
| Enlaces internos | El pie de cada servicio enlaza a la home con el texto "Centro interdisciplinario en Berazategui" y a la nueva sección "Cómo llegar" |
| Cómo llegar | Nueva sección en `centro-terapeutico-zona-sur.html` con distancias medidas desde 9 barrios y estaciones (Berazategui, Quilmes, Florencio Varela) y enlaces de Google Maps al recorrido en transporte público. No nombra líneas de colectivo hasta que el centro las confirme (DATOS #67) |
| Velocidad | Google Analytics se carga cuando el navegador está libre (`requestIdleCallback`), en las 68 páginas y en los generadores. Se mantiene la carga en todas las visitas para no perder datos de ciudad en GA4 |
| Sitemap | Fechas `lastmod` actualizadas: 0 avisos del validador |
| Autoría y transporte | Quedaron como preguntas #67 a #69 en `DATOS_PENDIENTES_CENTRO_SINAPSIS.md` |

**Tercera tanda (GEO y autoridad):**

| Mejora | Qué se hizo |
|---|---|
| Aviso a Bing (IndexNow) | Enviadas las 65 URLs publicadas el 18/12/2026, después del merge del PR #43. Respuesta 200 (aviso recibido, no indexación garantizada) |
| Página de datos clave | `centro-sinapsis-berazategui.html`: qué es el centro, dónde está, servicios, coberturas, qué no hace y que no es el Instituto Sinapsis de Rosario. Enlazada desde el pie de 55 páginas, "Nuestra historia", "Equipo", `llms.txt` y sitemap |
| Guía de recursos públicos | `recursos-discapacidad-berazategui.html`: derechos del CUD, trámite en el Centro Municipal de Salud Dr. J. Sábatto, Hospital Evita Pueblo y Centro de Rehabilitación de Florencio Varela, con fuentes oficiales citadas. Enlazada desde guías, CUD y discapacidad |
| Perfiles externos | `google-perfil/TEXTOS_PERFILES_EXTERNOS.md`: Doctoralia (centro y profesionales), nota de prensa para medios de Berazategui y Varela, bios de Instagram y Facebook, todo con los mismos datos y enlaces con UTM |

**Cuarta tanda (medición y contenidos):**

| Mejora | Qué se hizo |
|---|---|
| Zona de cada consulta en Analytics | El formulario y el asistente de turno envían a GA4 un parámetro `zona` (berazategui, quilmes, florencio-varela, almirante-brown, otra o sin-dato) en el evento `generate_lead`, a partir del barrio escrito. Nunca se envía el texto. La política de privacidad lo explica. **Falta en GA4:** crear la dimensión personalizada "zona" (Administrar → Definiciones personalizadas → parámetro de evento `zona`) para verla en los informes |
| Guías para adultos y adolescentes | `ansiedad-ataques-de-panico-adultos.html`, `depresion-adultos.html` y `salud-mental-adolescentes.html`, con fuentes de MedlinePlus y la OMS y líneas de ayuda verificadas en el sitio del Centro de Asistencia al Suicida (135, (011) 5275-1135, 0800 345 1435). Enlazadas desde guías (con el filtro "Adolescentes"), psicología, primera consulta, TDAH en adultos, ansiedad en niños y orientación vocacional |
| Imagen para compartir | Imágenes nuevas para las 3 guías; las 4 fichas imprimibles muestran la imagen de su guía al compartirse |
| Carga de Analytics | Los generadores de páginas, fichas y talleres usan la misma carga diferida que el resto del sitio |

Lo demás requiere cuentas, datos o decisiones del centro: ficha de Google, Doctoralia, Bing Places, Search Console, redirección www en Vercel, reseñas y menciones externas.


Plazos contados desde la fecha de inicio. "Dificultad" incluye quién tiene que hacerlo.

### Prioridad 1: correcciones críticas (semanas 1 y 2)

| # | Qué hacer | Cómo | Resultado esperado | Impacto | Dificultad | Plazo |
|---|---|---|---|---|---|---|
| 1.1 | **Registrar barrio, partido y canal de llegada de cada consulta** | Planilla de admisión con "barrio", "partido" y "¿cómo nos conociste?" (opciones cerradas, ver H1). Revisar las fichas de los últimos 6 meses por domicilio | Saber si el fenómeno Varela es real y de dónde viene | Alto | Baja (secretaría) | 1 semana, y 60 días de datos |
| 1.2 | **Marcar el origen de los WhatsApp** | Texto distinto por fuente: web ("Hola, vi la web…"), ficha de Google (agregar `?text=Hola, los encontré en Google Maps`), Instagram. Así se sabe de dónde viene cada chat sin herramientas | Atribución por canal | Alto | Baja | 2 días |
| 1.3 | **Auditar la ficha de Google** | Pin exacto sobre la puerta; dirección con "Berazategui" y CP 1884; categoría principal "Centro de salud mental" o "Psicólogo" (la que mejor describa el servicio principal) y secundarias que existan en el listado de Google para cada servicio (por ejemplo Psicopedagogo, Fonoaudiólogo, Terapeuta ocupacional, Kinesiólogo: los nombres exactos los da el buscador de categorías de la ficha, que en Argentina a veces usa otras palabras); área de servicio solo si se atiende a domicilio | Descartar H7; mejorar la relevancia | Alto | Baja | 1 día |
| 1.4 | **Verificar la indexación** | Search Console y Bing WMT: enviar el sitemap, inspeccionar la home y 5 servicios, pedir indexación. Mandarme los datos de §3 | Saber si el sitio existe para Google y Bing | Alto | Baja | 1 día |
| 1.5 | Redirección www → 308 | Vercel → Domains | Consolidar señales | Medio | Baja | 10 minutos |
| 1.6 | Coordenadas meta | **Hecho en este cambio** | Señal geográfica coherente | Bajo | — | — |

### Prioridad 2: posicionamiento local en Berazategui sin perder Varela

| # | Qué hacer | Cómo | Resultado | Impacto | Dificultad | Plazo |
|---|---|---|---|---|---|---|
| 2.1 | **H1 de la home con entidad y localidad** | Mantener la pregunta emocional como subtítulo y usar como H1 "Centro Sinapsis: centro interdisciplinario en Berazategui" o similar | La página principal se asocia a Berazategui | Medio-alto | Baja | 1 día |
| 2.2 | H1 con "en Berazategui" en Terapia Ocupacional y Psicopedagogía | "Terapia ocupacional e integración sensorial en Berazategui", "Psicopedagogía en Berazategui" | Relevancia local de las dos especialidades | Medio | Baja | 1 día |
| 2.3 | Anclar lo institucional en Berazategui | Cambiar "Zona Sur" a "Berazategui (Zona Sur)" en los H1 de centro terapéutico y discapacidad. Sumar el código postal al esquema (`postalCode` B1884) | Menos ambigüedad regional | Medio | Baja | 1 día |
| 2.4 | **Reseñas con ritmo constante** | Pedir la reseña al final de la 3.ª sesión, con el QR que ya existe (`google-perfil/qr-resenas`). Objetivo: 4 a 6 por mes. Responder todas. Nunca incentivar ni pedir que mencionen una localidad | Prominencia: es donde hoy se pierde contra centros más antiguos | Alto | Media (constancia) | Continuo; efecto en 3–6 meses |
| 2.5 | **Doctoralia: ficha de centro y fichas de cada profesional** | Mismo nombre, dirección y teléfono. Servicios con los nombres que usa Doctoralia ("diagnóstico y tratamiento de niños con TEA", "estimulación temprana del lenguaje") | Aparecer en las páginas de Berazategui **y** de Varela, donde hoy aparecen Promed y Mdl | Alto | Media (versión gratis o paga) | 2 semanas |
| 2.6 | Bing Places | Importar desde la ficha de Google | Presencia en Bing Maps, Copilot y parte de ChatGPT | Medio | Baja | 1 día |
| 2.7 | **No** crear páginas puerta por localidad | Ya está justificado en `ESTRATEGIA_VISIBILIDAD_ZONA_SUR.md` §6 | Evitar penalizaciones | — | — | — |
| 2.8 | Para Varela: una sección real de "cómo llegar" | En `centro-terapeutico-zona-sur`: colectivos y tiempos desde Bosques, Zeballos y el centro de Varela, **verificados por el centro** | Mantener las consultas de Varela con contenido útil, no con relleno | Medio | Baja (datos del centro) | 2 semanas |

### Prioridad 3: contenidos

| # | Contenido | Por qué | Impacto | Dificultad | Plazo |
|---|---|---|---|---|---|
| 3.1 | "Junta evaluadora del CUD en Berazategui: dirección, turnos y qué llevar", con fuente municipal | Contenido local único que nadie más tiene | Medio | Baja | 1 mes |
| 3.2 | "Escuelas y equipos de orientación: cómo trabajamos con la escuela en Berazategui" | Acerca a los derivadores locales (H5) | Medio | Media (datos del centro) | 2 meses |
| 3.3 | Página "Sobre el centro" con dirección, equipo, año de apertura, habilitación y diferencial | Ficha de entidad para las IA | Medio | Baja | 1 mes |
| 3.4 | Seguir el calendario de `ESTRATEGIA_VISIBILIDAD_ZONA_SUR.md` §7 | Ya está priorizado | Medio | — | 6 meses |

### Prioridad 4: GEO e inteligencia artificial

| # | Qué hacer | Cómo | Resultado | Impacto | Dificultad | Plazo |
|---|---|---|---|---|---|---|
| 4.1 | **Nombre canónico único** | Usar siempre "Centro Sinapsis Berazategui" en la ficha de Google, Instagram, Facebook, Doctoralia, firmas y prensa | Desambiguar de los otros "Sinapsis" | Alto | Baja | 2 semanas |
| 4.2 | Ampliar `sameAs` | Agregar Doctoralia, Bing Places y cada directorio nuevo al esquema y a `llms.txt` | Que las IA unan las fuentes | Medio | Baja | Al crear cada perfil |
| 4.3 | **Menciones en fuentes independientes** | Medios locales (Berazategui y Varela), notas sobre TEA y desarrollo infantil, charlas en escuelas o en el municipio, colegios profesionales | Lo que hoy falta para que una IA lo recomiende | Alto | Media-alta | 3–6 meses |
| 4.4 | Autoría con nombre y matrícula en las guías | Requiere aprobación de cada profesional | Mejora la confianza en contenido de salud | Medio | Media | 2 meses |
| 4.5 | Medir | Ronda reducida de `SEGUIMIENTO_GEO.md` hoy y a los 90 días | Saber si funciona | — | Baja | Trimestral |

### Prioridad 5: autoridad digital

| # | Qué hacer | Impacto | Dificultad | Plazo |
|---|---|---|---|---|
| 5.1 | Directorios con NAP idéntico: Doctoralia, Psychology Today (psicólogos), Páginas Amarillas, Cylex, cartillas de obras sociales con convenio | Alto | Media | 1–2 meses |
| 5.2 | Red de derivación en Berazategui: jardines, escuelas, pediatras, centros de salud. Material impreso con QR | Alto (pacientes, no solo SEO) | Media | Continuo |
| 5.3 | Evaluar la inscripción en el Registro Nacional de Prestadores (DATOS #53) | Alto para el CUD y las cartillas | Alta (trámite) | 3–6 meses |
| 5.4 | Enlaces institucionales reales: municipio (guía de servicios), asociaciones de familias con TEA, universidades donde se formaron los profesionales | Medio | Media | 3–6 meses |

---

## Datos que necesito para cerrar la investigación

1. Planilla de pacientes de los últimos 6 meses: barrio, partido, servicio, CUD sí/no, obra social, canal de llegada (sin nombres).
2. Search Console y Bing Webmaster Tools (ver §3).
3. Ficha de Google: captura de categorías, cantidad de reseñas y "Búsquedas que mostraron tu perfil".
4. GA4: usuarios por ciudad y canal (6 meses).
5. Si hubo campañas pagas: desglose por región o ciudad.
6. ¿Algún profesional del equipo trabajaba antes en Florencio Varela o recibe derivaciones de allá?

## Fuentes consultadas

- OpenStreetMap / Nominatim (geocodificación y límites de partidos): https://nominatim.openstreetmap.org
- Población de Florencio Varela, censo 2022 (SCBA, con datos de INDEC): https://www.scba.gov.ar/planificacion/poblacion%20sup%20dens%20x%20partido%202022%20laboral.pdf · https://www.citypopulation.de/en/argentina/buenosaires/06274__florencio_varela
- Doctoralia: https://www.doctoraliar.com/clinicas/terapia-ocupacional/florencio-varela · https://www.doctoraliar.com/clinicas/terapia-ocupacional/berazategui · https://www.doctoraliar.com/clinicas/psicologia/florencio-varela · https://www.doctoraliar.com/clinicas/psicologia/berazategui · https://www.doctoraliar.com/tratamientos-servicios/diagnostico-y-tratamiento-de-ninos-con-tea-espectro-autista/florencio-varela · https://www.doctoraliar.com/tratamientos-servicios/diagnostico-y-tratamiento-de-ninos-con-tea-espectro-autista/berazategui
- Centro provincial de rehabilitación de Florencio Varela: https://gba.gob.ar/comunicacion_publica/gacetillas/kicillof_inaugur%C3%B3_un_centro_de_atenci%C3%B3n_integral_de_rehabilitaci%C3%B3n
- Red de discapacidad de OSPOCE (CETIB): https://ospoce.com.ar/images/discapacidad/redesdiscapacidad122024.pdf
- Internet Archive (sin capturas del dominio): http://archive.org/wayback/available?url=sinapsiscentro.com.ar
