# 00 · Estado actual — Kalivur Web (KAL-WEB)

**Turno:** Libre (esperando a Angelo) — último turno: Claudia, asignado por Angelo el 04/12/2026
**Actualizado:** 04/12/2026 (hora de Lima), Claudia

## Qué es
Web de Kalivur (kalivur.com) y de su división **Kalivur Marketing Pro** (`/site`). Se va a **renovar**: el plan está en `docs/REVISION_RENOVACION_2026-12-04.md` y el diagnóstico SEO/GEO en `docs/AUDITORIA_SEO_GEO_2026-12-03.md`.

## Dónde está todo
- Código: GitHub `Loke2802/kalivur-web`, rama `main` (= versión publicada el 21/11/2026, `a03e38b`). Copia local: `Clientes Web\Kalivur\web\`.
- Publicación: Sites (no automática). Vercel desactivado con `vercel.json`. Detalle en `AGENTS.md`.
- Historial: rama `historial/main-2026-09-16` (main anterior) y rama `codex/respaldo-kalivur-2026-11-21` (respaldo de Ramón).

## Qué funciona (verificado el 03–04/12)
- kalivur.com en línea: 11 URLs en el sitemap (portada, nosotros, soluciones, casos de uso, contacto, /site, Luri y sus 3 páginas legales, /metalmecanica-echegaray). Google tiene indexadas 9.
- El contenido de `main` es idéntico al de `a03e38b` (lo que está publicado).

## Cambio 1 de la renovación: listo en la rama `renovacion/01-seo-geo` (sin publicar)
SEO y GEO base sin cambiar el diseño: precio fijo desde S/250; sin "Kalivur Site"; Kalivur Marketing Pro en `/marketing-pro` (`/site` muestra lo mismo con canonical a `/marketing-pro`); canonical, título, descripción e imagen para compartir propios en cada página; favicon; datos estructurados (Organization, WebSite, ProfessionalService, FAQPage); `llms.txt`; 404 en español; sitemap con `/marketing-pro` y sin fechas falsas. Detalle en `docs/BITACORA.md`.

## Qué falta
- **Publicar el Cambio 1** (con el OK de Angelo): unir la rama a `main`, compilar y publicar con Sites (Ramón). Después, Claudia verifica en vivo.
- **Correo `kalivur.site@kalivur.com`** (aparece en `/marketing-pro`): hoy no llega a nadie. Pendiente: reenvío en Cloudflare o quitarlo.
- **Hosting propio** (Angelo lo compra más adelante): entonces 301 de `/site` → `/marketing-pro` y de www → sin www, y correos @kalivur.com. No tocar el registro `staging-api` (Luri en DigitalOcean).
- **Search Console:** el dominio tiene un TXT de verificación de Google; Angelo busca con qué cuenta.
- **Chat de Luri activo** (decisión de Angelo): depende de unir y publicar el servidor del chat en BotWA-Starter (`codex/luri-webchat-pilot`, sin unir) y de la rama `respaldo/local-luri-webchat-pilot` de este repositorio.
- **Fase 2:** páginas por servicio (páginas web, redes, precios), proyectos de clientes con dominio propio, portada (por decidir), Intranet fuera del menú.

## Único siguiente paso
Angelo revisa las capturas de `docs/capturas/2026-12-04/` y da el OK para publicar el Cambio 1.
