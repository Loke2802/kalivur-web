# 00 · Estado actual — Kalivur Web (KAL-WEB)

**Turno:** Libre (esperando a Angelo) — último turno: Claudia, asignado por Angelo
**Actualizado:** 16/12/2026 (hora de Lima), Claudia

## Qué es
Web de Kalivur (https://kalivur.com), marca global de marketing y negocios impulsada por tecnología (sin «Lima, Perú» en los textos, Angelo 17/12): la empresa y sus áreas **Kalivur Marketing Pro** (`/marketing-pro`), **Luri** (`/luri`) y **Kali** (`/kali`). Renovación completa publicada el 16/12/2026.

## Dónde está todo
- Código: GitHub `Loke2802/kalivur-web`, rama `main` (= lo publicado). Copia local: `Clientes Web\Kalivur\web\`.
- **Publicación: VPS de Kalivur** (HestiaCP, panel.kalivur.com, 85.208.159.1), a mano con `.github/workflows/publicar-produccion.yml` (`PUBLICAR`). Detalle en `AGENTS.md`.
- **Correo:** `administracion@kalivur.com` y `kalivur.site@kalivur.com` en el VPS; webmail https://webmail.kalivur.com. Contraseñas: no van en el repositorio.
- DNS en Cloudflare. Respaldo de la zona anterior (Sites + Email Routing de Cloudflare): `Clientes Web\Kalivur\respaldos\dns-kalivur.com-2026-12-12.txt`.

## Qué funciona (verificado el 16/12/2026)
- https://kalivur.com con Let's Encrypt; `http://` y `www` redirigen a `https://kalivur.com`; `/site` → `/marketing-pro` (301); 404 propio.
- Las 22 páginas responden 200, incluidas las 3 legales de Luri (mismas URL). `robots.txt` permite todo y apunta al sitemap.
- Correo: MX → `mail.kalivur.com`, SPF, DKIM (`mail._domainkey`) y DMARC (`p=none`); certificado para mail y webmail.

## Qué falta
- **Search Console:** hecho el 17/12 (cuenta `angelo.echegaray.ayo2@gmail.com`). Bing Webmaster Tools hecho el 17/12. Imágenes para compartir publicadas el 17/12. Falta: perfiles de redes de la marca (Angelo los pasa; recordatorio programado) y revisar la indexación el 21/12.
- **Vercel:** Angelo no quiere nada ahí. El proyecto `halcon-healthy-web` se borró de Vercel el 17/12 (Angelo). El registro DNS `halconhealthy` (CNAME `2f3a4536f567aee5.vercel-dns-017.com`) se borró de Cloudflare el 17/12. Los proyectos `kalivur-web` y `kalivur-pagina-retirada` también se borraron de Vercel el 17/12: ya no queda nada de Kalivur ahí.
- **Números de WhatsApp de Luri y Kali** (`contacts.luri` / `contacts.kali`) y **personaje de Kali**.
- **Video de portada** con Higgsfield: guion y script listos en `Clientes Web\Kalivur\video\` (`GUION_VIDEO_PORTADA.md`, `kalivur_video.py` opción A y `kalivur_video_b.py` opción B); Angelo elige tras ver las imágenes clave.
- **Portafolio:** enlace de Echegaray cuando tenga dominio.
- **Chat de Luri activo:** depende de BotWA-Starter (`codex/luri-webchat-pilot`).
- Libro de Reclamaciones probado en producción el 17/12: la hoja **2026-000001 es de PRUEBA** (Kalivur, no atender). La primera hoja real será la 2026-000002. Falta confirmar que llegaron los correos a `administracion@` y `kalivur.site@`.

## Único siguiente paso
Angelo elige el video de portada (genera las imágenes clave de las opciones A y B).
