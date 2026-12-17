# Paso de kalivur.com al VPS de Kalivur — plan y reversión

Preparado por Claudia el 12/12/2026. **Ejecutado el 16/12/2026** con el OK de Angelo (pasos 1 a 8; falta el 9, Search Console). Detalle en la bitácora del 16/12. La tabla de abajo sigue sirviendo para volver a Sites si hiciera falta.

## Estado de partida (DNS en Cloudflare, leído el 12/12/2026 a las 00:40, hora de Lima)

| Tipo | Nombre | Contenido | Proxy |
|---|---|---|---|
| A | kalivur.com | 172.66.3.26 | solo DNS |
| A | kalivur.com | 162.159.143.30 | solo DNS |
| CNAME | www | custom-domains.chatgpt.site | solo DNS |
| A | nueva | 85.208.159.1 | solo DNS |
| A | panel | 85.208.159.1 | solo DNS |
| CNAME | halconhealthy | 2f3a4536f567aee5.vercel-dns-017.com | solo DNS |
| CNAME | staging-api | luri-staging-lmfuf.ondigitalocean.app | solo DNS — **no tocar (Luri)** |
| MX | kalivur.com | route1/2/3.mx.cloudflare.net (61/39/84) | — Cloudflare Email Routing |
| TXT | kalivur.com | v=spf1 include:_spf.google.com ~all | — |
| TXT | kalivur.com | google-site-verification=jnPuC5Pr4poaL2pJhVFp2Nw1Xh4cHYLsfAl1K4RadNs | — Search Console |
| TXT | cf2024-1._domainkey | DKIM de Cloudflare Email Routing | — |
| TXT | _cf-custom-hostname y _cf-custom-hostname.www | verificación de Sites | — |
| TXT | _openai-site-verification y .www | verificación de Sites | — |

Esta tabla es el **plan de reversión**: para volver a Sites basta con dejar los registros A y el CNAME de `www` como están aquí.

## Pasos (en este orden)

1. **Respaldo:** exportar la zona DNS desde Cloudflare (DNS → Registros → Exportar) y guardarla en `Clientes Web\Kalivur\respaldos\` (fuera del repositorio).
2. **Unir el rediseño a `main`:** Pull Request de `renovacion/02-rediseno` a `main`, revisado por Angelo.
3. **Hestia (usuario `kalivur`):**
   - Web → Agregar dominio `kalivur.com` con alias `www.kalivur.com`. Sin plantilla especial (Apache + nginx). Activar «Usar Let's Encrypt» **después** del paso 5.
   - Crear la cuenta FTP del dominio: usuario `prod` (Hestia le antepone el usuario del panel y queda `kalivur_prod`), contraseña creada por Angelo.
   - Correo → Agregar dominio `kalivur.com` (con DKIM) y los buzones `administracion@` (lo usa la política de privacidad de Luri, que revisa Meta) y `kalivur.site@` (Contacto y Libro de Reclamaciones). Contraseñas: las pone Angelo.
4. **GitHub:** secreto `KALIVUR_PROD_FTP_PASSWORD` con la contraseña de `kalivur_prod`. Revisar en `.github/workflows/publicar-produccion.yml` que el usuario y la carpeta (`./home/kalivur_prod/public_html/`) coincidan con lo que muestre Hestia (Hestia encierra la cuenta FTP en una carpeta con `home/<usuario_ftp>/`).
5. **Publicar:** Actions → «Publicar kalivur.com (producción)» → Run workflow en `main`, escribiendo `PUBLICAR`. La web queda en el VPS, todavía sin tráfico.
6. **Cloudflare (cambio real):**
   - A `kalivur.com` → borrar los dos A de Sites y crear uno: `85.208.159.1`, solo DNS.
   - CNAME `www` → cambiar a `kalivur.com` (o A `85.208.159.1`), solo DNS.
   - Correo en el VPS: MX `kalivur.com` → `mail.kalivur.com` (prioridad 10) y A `mail` → `85.208.159.1`; quitar los MX de Cloudflare Email Routing y desactivar Email Routing. SPF: `v=spf1 a mx ip4:85.208.159.1 ~all` (quitar Google si ya no se usa). DKIM: el que muestre Hestia. DMARC: `v=DMARC1; p=none; rua=mailto:administracion@kalivur.com`.
   - **No tocar** `staging-api`, `panel`, `halconhealthy`, `google-site-verification`.
7. **SSL:** en Hestia, activar Let's Encrypt para `kalivur.com` + `www` y «Forzar SSL».
8. **Verificar:** https://kalivur.com, www → sin www, `/site` → `/marketing-pro` (301), las 3 páginas legales de Luri, el Libro de Reclamaciones (enviar una hoja de prueba y comprobar el correo), `robots.txt` sin `Disallow: /`, `sitemap.xml`.
9. **Search Console:** con la cuenta de Google de Angelo, propiedad de dominio `kalivur.com` (el TXT ya existe; si la cuenta no es la que verificó, agregar el TXT nuevo que pida Google). Enviar `https://kalivur.com/sitemap.xml` y pedir indexación de la portada, `/marketing-pro`, `/luri` y `/kali`.
10. **Bitácora y estado**, y avisar a Angelo.

## Reversión

Si algo falla después del paso 6: en Cloudflare, volver a poner los dos A (`172.66.3.26` y `162.159.143.30`) y el CNAME `www` → `custom-domains.chatgpt.site` de la tabla de arriba. Sites sigue sirviendo la versión del 21/11/2026 mientras sus TXT de verificación sigan en la zona (no se borran en este plan). El correo vuelve a Cloudflare Email Routing restaurando sus tres MX.

## Datos pendientes de Angelo

- RUC (se muestra «Por confirmar» en el pie y en el Libro de Reclamaciones). Se cambia en `src/content/empresa.ts` y `public/api/_reclamos-config.php`.
- Números de WhatsApp de Luri y de Kali (`contacts.luri` / `contacts.kali` en `src/content/kalivur.ts`).
- Personaje de Kali.
