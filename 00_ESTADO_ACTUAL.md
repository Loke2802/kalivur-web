# 00 · Estado actual — Kalivur Web (KAL-WEB)

**Turno:** Libre (esperando a Angelo) — último turno: Claudia, asignado por Angelo el 04/12/2026
**Actualizado:** 12/12/2026 (hora de Lima), Claudia

## Qué es
Web de Kalivur (kalivur.com) y de su división **Kalivur Marketing Pro** (`/site`). Se va a **renovar**: el plan está en `docs/REVISION_RENOVACION_2026-12-04.md` y el diagnóstico SEO/GEO en `docs/AUDITORIA_SEO_GEO_2026-12-03.md`.

## Dónde está todo
- Código: GitHub `Loke2802/kalivur-web`, rama `main` (= versión publicada el 21/11/2026, `a03e38b`). Copia local: `Clientes Web\Kalivur\web\`.
- Publicación: Sites (no automática). Vercel desactivado con `vercel.json`. Detalle en `AGENTS.md`.
- Historial: rama `historial/main-2026-09-16` (main anterior) y rama `codex/respaldo-kalivur-2026-11-21` (respaldo de Ramón).

## Qué funciona (verificado el 03–04/12)
- kalivur.com en línea: 11 URLs en el sitemap (portada, nosotros, soluciones, casos de uso, contacto, /site, Luri y sus 3 páginas legales, /metalmecanica-echegaray). Google tiene indexadas 9.
- El contenido de `main` es idéntico al de `a03e38b` (lo que está publicado).

## Rediseño: rama `renovacion/02-rediseno`, en vista previa en https://nueva.kalivur.com (VPS, sin indexar)
Incluye el Cambio 1 (SEO y GEO base, rama `renovacion/01-seo-geo`) y el rediseño completo pedido por Angelo el 04/12: sistema visual nuevo (`src/app/kv.css`, navy #0F172A + turquesa #10BFA9, títulos en Sora y textos en Inter), menú y pie nuevos, portada con Mundo Quechua como proyecto real, `/marketing-pro` con servicios, precio desde S/250, proceso, proyectos y preguntas frecuentes, y Luri, Nosotros, Contacto, Servicios, Casos de uso y 404 rehechos. La demo de Echegaray se muestra sin el menú ni el chat de Kalivur. Capturas en `docs/capturas/2026-12-04-rediseno/`. Detalle en `docs/BITACORA.md`.

## Qué falta
- **RUC** de Kalivur para el pie y el Libro de Reclamaciones (hoy «Por confirmar»): `src/content/empresa.ts` y `public/api/_reclamos-config.php`.
- **Search Console** con la cuenta de Google de Angelo, al pasar a producción (paso 9 de `docs/PASO_A_PRODUCCION_VPS.md`).
- **Revisión de Angelo** del rediseño y OK para publicar: unir a `main`, compilar y publicar con Sites (Ramón). Después, Claudia verifica en vivo.
- **Correos @kalivur.com no existen:** `kalivur.site@kalivur.com` (Contacto) y `administracion@kalivur.com` (Política de privacidad de Luri, la usa Meta). Recuperarlos con el hosting o reenviarlos desde Cloudflare.
- **Portafolio:** Echegaray va como «Próximamente»; poner su enlace cuando tenga dominio.
- **Pasar kalivur.com al VPS (HestiaCP)** con el OK de Angelo: dominio en Hestia, DNS en Cloudflare (sin tocar `staging-api`), publicación desde `main` sin el noindex, y correos `administracion@` y `kalivur.site@`. La vista previa ya publica sola en `nueva.kalivur.com` (ver bitácora del 11/12). También mover halconhealthy.kalivur.com al VPS (formulario en PHP).
- **Kali:** en la portada como lanzada («Nuevo»), con ícono provisional; falta el personaje y su enlace (holakali.kalivur.com) cuando esté en línea.
- **WhatsApp:** Kalivur y Marketing Pro usan el 912 (el 932 ya no existe, 11/12). Luri y Kali tendrán número propio; mientras tanto van al 912 (`contacts.luri` / `contacts.kali`).
- **Video de portada** con Higgsfield: después de publicar toda la web (Angelo, 11/12).
- **Search Console:** el dominio tiene un TXT de verificación de Google; Angelo busca con qué cuenta.
- **Chat de Luri activo:** depende del servidor del chat en BotWA-Starter (`codex/luri-webchat-pilot`, sin unir) y de `respaldo/local-luri-webchat-pilot` de este repositorio.

## Único siguiente paso
Angelo revisa https://nueva.kalivur.com, pasa el RUC y da su OK para pasar kalivur.com al VPS siguiendo `docs/PASO_A_PRODUCCION_VPS.md`.
