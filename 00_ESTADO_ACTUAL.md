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
- **Search Console** con la cuenta de Google de Angelo: propiedad de dominio `kalivur.com`, enviar `sitemap.xml` y pedir indexación de portada, `/marketing-pro`, `/luri` y `/kali`.
- **Vercel:** Angelo no quiere nada ahí. Pendiente: desconectar el proyecto `kalivur-web` y pasar **halconhealthy.kalivur.com** al VPS (rama `vps/estatico` de `Loke2802/halcon-healthy-web` lista; falta cuenta FTP y secreto) o borrarlo.
- **Números de WhatsApp de Luri y Kali** (`contacts.luri` / `contacts.kali`) y **personaje de Kali**.
- **Video de portada** con Higgsfield: guion y script listos en `Clientes Web\Kalivur\video\` (`GUION_VIDEO_PORTADA.md`, `kalivur_video.py` opción A y `kalivur_video_b.py` opción B); Angelo elige tras ver las imágenes clave.
- **Portafolio:** enlace de Echegaray cuando tenga dominio.
- **Chat de Luri activo:** depende de BotWA-Starter (`codex/luri-webchat-pilot`).
- Probar el Libro de Reclamaciones en producción con una hoja de prueba avisada (para no gastar un correlativo real sin dejar nota).

## Único siguiente paso
Angelo entra a Search Console con su cuenta de Google para registrar kalivur.com y enviar el sitemap.
