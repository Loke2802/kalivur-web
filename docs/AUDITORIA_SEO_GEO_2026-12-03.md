# Auditoría SEO y GEO — kalivur.com

**Fecha:** 03/12/2026 (hora de Lima) · **Preparó:** Claudia · Diagnóstico: no se modificó nada.

Etiquetas: **[C] Comprobado** · **[H] Hipótesis** · **[P] Propuesta** (requiere aprobación de Angelo).

> El bloqueo inicial (no se encontraba el código publicado) quedó resuelto el 04/12: ver `docs/REVISION_RENOVACION_2026-12-04.md`, punto 1.

## 1. SEO técnico

| # | Hallazgo | Tipo | Prioridad |
|---|---|---|---|
| 1 | **Indexación:** Google tiene 9 URLs (`site:kalivur.com`): /site, /luri, portada, /nosotros, /soluciones, /contacto y las 3 legales de Luri. No aparecen /casos-de-uso ni /metalmecanica-echegaray. | C | — |
| 2 | **www duplicado:** `www.kalivur.com` responde con contenido (no redirige). Google indexó la portada como www y el resto sin www. Redirección 301 www → sin www en Cloudflare. | C | Alta |
| 3 | **Search Console no configurado:** Google muestra "¿Eres dueño de kalivur.com?". Verificar la propiedad de dominio (TXT en DNS) y enviar el sitemap. | C | Alta |
| 4 | **Canonical:** solo en /site, las 3 legales de Luri y Echegaray. Falta en portada, /soluciones, /casos-de-uso, /nosotros, /contacto y /luri. | C | Alta |
| 5 | **Datos estructurados:** 0 JSON-LD en 13 páginas. Faltan Organization/ProfessionalService, WebSite, Service, FAQPage y BreadcrumbList. | C | Alta |
| 6 | **Open Graph:** ninguna página tiene `og:image`; casi todas heredan el `og:title` genérico. | C | Media |
| 7 | **Favicon:** `/favicon.ico` da 404; el sitio principal no declara ícono. | C | Media |
| 8 | **Robots y sitemap:** correctos; el sitemap pone la misma fecha a todas las URLs. | C | Baja |
| 9 | **Titles y descripciones:** bien formados, pero la portada y /soluciones no tienen palabras que alguien busque ("páginas web", "Lima", "redes sociales"). | C | Alta |
| 10 | **H1:** uno por página, pero son frases de marca sin intención de búsqueda. | C | Alta |
| 11 | **URLs:** limpias; el servicio principal vive en `/site`, nombre heredado que no describe nada. | C | Media |
| 12 | **Renderizado:** exportación estática; contenido completo en el HTML. Bien. | C | — |
| 13 | **"Intranet" en el menú público** (la página tiene `noindex`). | C | Baja |
| 14 | **404** real, pero en inglés. | C | Baja |
| 15 | **Imágenes:** 2 sin `alt` en /site (parecen decorativas). | C | Baja |
| 16 | **Core Web Vitals:** sin medir (PageSpeed sin cuota). Probablemente bien por ser estático. | H | Media |

## 2. SEO comercial

- **[C]** Para "diseño de páginas web lima precios", Google muestra una visión general con IA armada con guías de precios de competidores (kom.pe, hosting.com.pe, urpiweb.com, macsen.pe, bigredes.com, bersoft.pe, paginasweblima.net.pe). Kalivur no aparece.
- **[C]** No hay **ninguna página dedicada** a un servicio: todo está en /site.
- **[C]** Precio: /site dice "desde S/350" (interruptor `octoberOffer` vencido). Decisión de Angelo: **desde S/250**.
- **[C]** Prueba social mínima: solo 2 proyectos "ilustrativos".
- **[P]** Palabras clave con intención de contratación: *diseño de páginas web en Lima*, *cuánto cuesta una página web en Perú*, *landing page económica*, *página web para emprendedores / empresas*, *catálogo digital con WhatsApp*, *tienda virtual Perú*, *gestión de redes sociales Lima*, y por sector (*salón de belleza*, *veterinaria*, *repuestos*, *industria*). Volúmenes por medir; no se inventan.

## 3. GEO (buscadores con IA)

- **[C]** Al buscar "Kalivur" en Google (Perú), lo corrige a "Kalibur" y ningún resultado es de Kalivur. Con "Kalivur Marketing Pro" entre comillas solo aparece una publicación de Facebook. No se encontraron menciones de terceros.
- **[C]** No hay Google Business Profile visible.
- **[C]** Identidad poco clara (Kalivur / Marketing Pro / rastro de "Kalivur Site"; dos WhatsApp sin explicar).
- **[C]** No hay datos verificables (razón social, RUC, ciudad, responsable).
- **[H]** Las IA recomiendan negocios con menciones consistentes en varias fuentes, páginas que responden la pregunta exacta y reseñas.
- **[P]** Frase de identidad única; página de precios; FAQ por servicio con schema; casos reales; crédito "Web por Kalivur Marketing Pro" en webs de clientes (con permiso); perfiles consistentes (Business Profile, LinkedIn, redes, directorios de agencias); `llms.txt` [H].

## 4. SEO local

- **[P]** Google Business Profile como negocio de área de servicio en Lima (sin mostrar la dirección de la casa); categorías "Diseñador de sitios web" y "Agencia de marketing".
- **[P]** Reseñas reales de clientes. "Lima, Perú" en el pie y en el schema (`areaServed`).

## 5. Plan por fases [P] (cada fase con el OK de Angelo)

0. **Orden:** hecho el 04/12 (código unificado en `main`, protocolo aplicado).
1. **Técnico rápido, sin cambiar el diseño:** www → sin www; Search Console; canonical; schema; og:image, favicon, og:title por página; 404 en español.
2. **Contenido comercial:** titles, descripciones y H1; páginas de diseño web, landing, redes y precios; FAQ con schema.
3. **Confianza y GEO:** proyectos reales, /nosotros con datos verificables, Business Profile, reseñas, créditos, directorios.
4. **Sectores y 2.ª prioridad:** páginas por sector; IA para empresas cuando haya oferta comercial.

Después de cada publicación: revisar en vivo title, canonical, schema, redirecciones e inspección de URL en Search Console.
