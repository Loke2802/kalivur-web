# 00 · Estado actual — Kalivur Web (KAL-WEB)

**Turno:** Libre (esperando a Angelo) — último turno: Ramón, asignado por Angelo el 04/12/2026
**Actualizado:** 04/12/2026 (hora de Lima), Ramón

## Qué es
Web de Kalivur (kalivur.com) y de su división **Kalivur Marketing Pro** (`/site`). Se va a **renovar**: el plan está en `docs/REVISION_RENOVACION_2026-12-04.md` y el diagnóstico SEO/GEO en `docs/AUDITORIA_SEO_GEO_2026-12-03.md`.

## Dónde está todo
- Código: GitHub `Loke2802/kalivur-web`, rama `main` (= versión publicada el 21/11/2026, `a03e38b`). Copia local: `Clientes Web\Kalivur\web\`.
- Publicación: Sites (no automática). Vercel desactivado con `vercel.json`. Detalle en `AGENTS.md`.
- Historial: rama `historial/main-2026-09-16` (main anterior) y rama `codex/respaldo-kalivur-2026-11-21` (respaldo de Ramón).

## Qué funciona (verificado el 03–04/12)
- kalivur.com en línea: 11 URLs en el sitemap (portada, nosotros, soluciones, casos de uso, contacto, /site, Luri y sus 3 páginas legales, /metalmecanica-echegaray). Google tiene indexadas 9.
- El contenido de `main` es idéntico al de `a03e38b` (lo que está publicado).

## Qué falta
- **Chat duradero de Luri:** respaldado en GitHub en `respaldo/local-luri-webchat-pilot` (`7f33273`). También quedaron respaldadas `respaldo/local-luri-privacy-page` (`eb47828`) y `respaldo/local-master` (`3a05950`). El piloto aún está pendiente de integración.
- **Precio:** `src/components/site/site-landing.tsx` tiene el interruptor `octoberOffer` (S/250 hasta el 31/10 → S/350). Hay que dejar "desde S/250" fijo.
- **Nombre:** el código aún dice "Kalivur Site" en varios lugares; la división se llama Kalivur Marketing Pro.
- **Decisiones pendientes de Angelo:** (1) ¿seguimos publicando con Sites? (2) ¿`/site` se queda o pasa a `/marketing-pro` con redirección? (3) ¿Luri se presenta "en piloto" y cuándo se activa el chat? (4) ¿Se mantiene la estética actual o hay rediseño? (5) Lista final de clientes con dominio propio y crédito "Web por Kalivur" en sus webs. (6) ¿Se muestran razón social y RUC?
- **SEO técnico** (sin cambiar el diseño): canonical, schema, og:image, favicon, og:title por página, 404 en español, www → sin www, Search Console.

## Único siguiente paso
Angelo define el primer cambio de la renovación y asigna el turno.
