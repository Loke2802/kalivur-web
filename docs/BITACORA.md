# KAL-WEB | Kalivur Web — Bitácora

La entrada más reciente va arriba. Plantilla en `docs/PROTOCOLO_CLAUDIA_RAMON.md`, punto 7.

## 21/12/2026 — Correos e indexación — Claudia
- Correo `comercial@kalivur.com` creado el 18/12 (Angelo puso la contraseña); con él se abrió la nueva cuenta de Higgsfield.
- `atencion@kalivur.com` creado como alias de `administracion@` (los correos llegan a esa bandeja).
- Confirmado: la copia de la hoja de prueba 2026-000001 llegó a `administracion@`. A `administracion@` también llegan los reportes DMARC de Outlook (normales).
- Indexación: Google tiene 13 de 15 páginas; faltaban la portada (Google aún toma `www`) y `/privacidad`, se pidió indexarlas. Bing: portada indexada, se enviaron las 7 URL que faltaban. Pendiente de OK: descripción de la portada (167 caracteres, Bing pide hasta 160) y texto alternativo de la imagen de Luri.

## 17/12/2026 (noche) — Halcon fuera de Vercel y prueba del Libro — Claudia
- Borrado el proyecto `halcon-healthy-web` de Vercel (pedido de Angelo). El repositorio de GitHub se conserva. Después se borró el registro DNS `halconhealthy` en Cloudflare (era CNAME `2f3a4536f567aee5.vercel-dns-017.com`).
- Libro de Reclamaciones probado en kalivur.com: hoja **2026-000001 (PRUEBA, no atender)**, fecha límite calculada 11/01/2027, copia por correo enviada a `administracion@kalivur.com` y aviso a `kalivur.site@kalivur.com`.
- Borrados de Vercel los proyectos `kalivur-web` y `kalivur-pagina-retirada` (Angelo). Siguen las maquetas de prospectos y los clientes.
- Borrado el secreto `KALIVUR_FTP_PASSWORD` (vista previa retirada) de GitHub; queda solo `KALIVUR_PROD_FTP_PASSWORD`.
- Recordatorios programados: pedir las redes de Kalivur (18/12) y revisar la indexación en Google y Bing (21/12).

## 17/12/2026 — Imágenes para compartir — Claudia
- Nuevas imágenes de vista previa (1200×630) con el logo de `D:\Kalivur\Logos\Version Horizontal.png`: `og-kalivur.png` (portada y páginas generales), `og-luri.png` (Luri y sus legales) y `og-kali.png` (Kali; campana provisional hasta tener el personaje). Marketing Pro conserva la suya.
- `pageMetadata` acepta `image`; el JSON-LD usa el logo en alta (`brand/kalivur-logo-hd.png`).
- Corregido el título de respaldo para compartir (quitaba «Lima, Perú») y la configuración regional `es_LA`.
- Aprobado por Angelo y publicado.

## 2026-12-17 | Bing Webmaster Tools — Claudia

- Con OK de Angelo: sesión en Bing Webmaster Tools con su Google `angelo.echegaray.ayo2@gmail.com` y permiso de solo lectura de Bing a Search Console (se puede quitar en la cuenta de Google → Seguridad → Apps con acceso).
- Importado **solo kalivur.com** (no se importaron qocha.pe ni mundoquechua.pe, que también estaban en Search Console).
- Sitemap enviado (en proceso) y 8 URL enviadas por «URL Submission»: portada, marketing-pro, proyectos, luri, kali, nosotros, contacto y soluciones.
- Bing alimenta la búsqueda de ChatGPT y Copilot.

## 2026-12-17 | Search Console — Claudia

- **Propiedad de dominio `kalivur.com` verificada** en Search Console con la cuenta de Google de Angelo `angelo.echegaray.ayo2@gmail.com` (la misma de qocha.pe). Verificación por TXT nuevo en Cloudflare (`google-site-verification=mAA9…`, comentario en el registro); el TXT anterior de otra cuenta se dejó. No se usó la conexión automática con Cloudflare (no se dio acceso a Google a la cuenta de Cloudflare).
- **Sitemap** `https://kalivur.com/sitemap.xml` enviado: estado «Correcto».
- **Indexación solicitada:** portada (Google la tenía como duplicada de la `www` de Sites; la prueba en vivo dice «disponible para Google»), `/marketing-pro`, `/kali`, `/proyectos` (no la conocía) y `/luri` (ya indexada, se pidió volver a rastrear).
- Los informes de rendimiento e indexación tardan uno o dos días en llenarse.
- **Pendiente:** Bing Webmaster Tools (importar desde Search Console), imagen para compartir de Kalivur y perfiles de la marca.

## 2026-12-17 | Web sin precios — Claudia

- **Angelo:** ante la opción de pasar «desde S/250» a dólares, «saldría sin precio mejor».
- **Hecho:** se quitaron todos los precios: portada, franja de datos («Propuesta a tu medida»), Marketing Pro (el bloque de precio pasó a «Tu proyecto, a tu medida» con «Pedir mi propuesta»; ancla `#propuesta`), Servicios, Nosotros, pie («Pide tu propuesta»), descripciones para Google, datos estructurados (sin `priceRange` ni `priceSpecification`) y `llms.txt` (dice que los precios no se publican). Regla 2 de `AGENTS.md`/`CLAUDE.md` actualizada. Se mantiene «Monto reclamado en soles» del Libro de Reclamaciones (trámite peruano).

## 2026-12-17 | Kalivur como marca global de marketing y negocios — Claudia

- **Angelo:** «somos una empresa de marketing y negocios que nos apalancamos en la tecnología»; «al poner Lima, Perú limitas mucho»; «somos una marca global, no nacional».
- **Hecho:** portada («Marketing y negocios impulsados por tecnología» / «Hacemos crecer tu negocio con marketing y tecnología»), Nosotros, pie, Marketing Pro, títulos y descripciones para Google, datos estructurados (`areaServed`: países de habla hispana; OG `es_LA`) y `llms.txt` sin «empresa de tecnología» ni «Lima, Perú». El dato «Desde Lima, para todo el Perú» pasó a «Trabajamos a distancia».
- **Se mantiene:** el domicilio legal (pie, Libro de Reclamaciones, privacidad y legales de Luri), el RUC y los precios en soles. Los sectores del portafolio dicen dónde está cada cliente (dato del cliente, no de Kalivur).
- **Video de portada:** dos guiones en `Clientes Web\Kalivur\video\` (A «De la idea a tu negocio en línea»; B «Conectados en español», la Tierra de noche, sin ciudad ni país protagonista).

## 2026-12-16 | RUC de Kalivur — Claudia

- **Angelo:** RUC 10438411921 (dígito verificador correcto). Se muestra en el pie, en el Libro de Reclamaciones y en `llms.txt`, y va como `taxID` en los datos estructurados. También en `public/api/_reclamos-config.php`, para las hojas y sus copias por correo. Publicado en kalivur.com.

## 2026-12-16 | kalivur.com publicada en el VPS de Kalivur — Claudia

- **Pedido de Angelo:** terminar el paso de kalivur.com a su VPS «y que sea una página top». Nada en Vercel; `nueva` era temporal.
- **Kali:** textos cambiados a «tu agenda y recordatorios por WhatsApp» (Angelo, 16/12: no presentarla como asistente con IA; solo agenda y recordatorios). PR #5.
- **Respaldo DNS** (12/12): `Clientes Web\Kalivur\respaldos\dns-kalivur.com-2026-12-12.txt`. Renovación unida a `main` (PR #4).
- **Hestia:** dominio `kalivur.com` (alias `www`) con correo; cuenta FTP `kalivur_prod` (contraseña de Angelo, secreto `KALIVUR_PROD_FTP_PASSWORD`). Publicado con «Publicar kalivur.com (producción)» (153 archivos). Let's Encrypt + forzar SSL para la web, y para `mail`/`webmail`.
- **Cloudflare:** `kalivur.com` A → 85.208.159.1 (se quitó el segundo A de Sites); `www` pasó de CNAME a Sites a A → 85.208.159.1. Correo: A `mail` y `webmail`, MX `mail.kalivur.com` (10), SPF `v=spf1 a mx ip4:85.208.159.1 ~all` (antes `include:_spf.google.com`), DKIM `mail._domainkey`, DMARC `p=none`. **Email Routing de Cloudflare desactivado** (solo tenía una regla de descarte apagada, no reenviaba nada); al desactivarlo Cloudflare quitó sus MX y su DKIM `cf2024-1`. No se tocaron `staging-api`, `panel`, `halconhealthy` ni la verificación de Google.
- **Correos creados** (contraseñas puestas por Angelo): `administracion@kalivur.com` (privacidad de Luri, Meta) y `kalivur.site@kalivur.com` (Contacto y Libro de Reclamaciones).
- **Vista previa retirada:** dominio `nueva.kalivur.com` borrado en Hestia (con su cuenta FTP `kalivur_deploy`) y su registro en Cloudflare. El flujo pasó a `docs/historial/workflows/`. El secreto `KALIVUR_FTP_PASSWORD` ya no se usa.
- **Verificado en vivo:** las 22 páginas, 301 de `/site` y de `www`/`http`, 404, config del Libro 403, `robots.txt` sin bloqueo, webmail con certificado válido.
- **Único siguiente paso:** Search Console con la cuenta de Google de Angelo.

## 2026-12-12 | Libro de Reclamaciones, Kali, Portal de Luri, privacidad y SEO/GEO — Claudia

- **Pedido de Angelo:** «haz todo lo que puedas… falta libro de reclamaciones, no veo el conector al portal de Luri, Google Search Console y todo lo que sea necesario como SEO y GEO».
- **Libro de Reclamaciones** (`/libro-de-reclamaciones`): formulario según el D.S. 011-2011-PCM (modificado por D.S. 101-2022-PCM): consumidor, menor de edad con apoderado, bien contratado, reclamo o queja, detalle y pedido. Registro en PHP en el VPS (`public/api/reclamo.php`): número correlativo por año, plazo de 15 días hábiles sin fines de semana ni feriados nacionales, hoja en JSON en `private/reclamos/` (fuera de `public_html`), copia al consumidor y aviso a `kalivur.site@kalivur.com`, límite de 5 envíos por hora por IP y trampa para robots. Datos del proveedor en `src/content/empresa.ts` y `public/api/_reclamos-config.php` (el config no se sirve: 403). **Probado en la vista previa:** hoja `2026-000001` de prueba en `nueva.kalivur.com/private/reclamos/` (solo vista previa; producción empieza su propio correlativo).
- **Titular y domicilio:** los que ya publica la política de privacidad de Luri (Luis Angelo Echegaray Ayo, Av. Principal 727, Surquillo). **RUC: «Por confirmar»** (resaltado) hasta que Angelo lo pase.
- **Privacidad** (`/privacidad`): política de la web (WhatsApp, Libro de Reclamaciones, registros del servidor, derechos ARCO, Ley 29733).
- **Kali** (`/kali`): página propia con lo que hace (recordatorios por WhatsApp, cordial, sin publicidad por iniciativa propia). En menú, pie, servicios y nosotros. Ícono provisional hasta tener el personaje.
- **Portal de Luri** (`/intranet`): ahora siempre muestra el botón al portal (`staging-api.kalivur.com/portal`, verificado que carga el ingreso). Antes el botón se ocultaba en producción. Enlace «Portal Luri» en el encabezado y en el pie.
- **SEO/GEO:** Organization con dirección, fundador y marcas; SoftwareApplication para Luri y Kali; BreadcrumbList en las páginas internas; descripciones dentro de 70–170 caracteres; títulos ≤ 65; sitemap con `/kali`, `/libro-de-reclamaciones` y `/privacidad`; `llms.txt` con Kali, portal y datos legales.
- **Páginas legales de Luri:** estilo nuevo; mismas URL y mismos textos.
- **.htaccess:** sin listados de carpetas, cabeceras de seguridad, HTML sin caché (evita ver versiones viejas), `.txt` internos de Next sin indexar.
- **Limpieza:** componentes y estilos antiguos movidos a `docs/historial/codigo-anterior-2026-11/` (excluidos de la compilación). Manrope y Space Grotesk ya no se precargan.
- **Producción preparada (sin ejecutar):** `.github/workflows/publicar-produccion.yml` (manual, desde `main`, escribiendo `PUBLICAR`) y `docs/PASO_A_PRODUCCION_VPS.md` con el DNS actual leído de Cloudflare (sin cambios), pasos y reversión.
- **Verificado:** lint, typecheck y build (25 páginas); axe sin errores WCAG A/AA en todas las páginas de Kalivur (Echegaray es diseño del cliente); Lighthouse celular: portada 96/100/100/100, Marketing Pro, Kali y Libro 100/100/100/100; sin desborde a 390 y 1366 px; en vivo: páginas 200, `/site` 301, config del Libro 403, `/api/` 403.
- **Search Console:** necesita el inicio de sesión de Angelo con su cuenta de Google (el TXT de verificación ya está en Cloudflare). Se hace al pasar kalivur.com al VPS (paso 9 del plan).
- **Pendiente de Angelo:** RUC, números de Luri y Kali, personaje de Kali, OK para el paso a producción.

## 2026-12-12 | Luri y Kali con número propio (preparado) — Claudia

- **Angelo:** «Kali tendrá su propio número, al igual que Luri».
- **Hecho:** `contacts.luri` y `contacts.kali` en `src/content/kalivur.ts`, con `ownNumber: false` y el 912 provisional. Los botones de Luri y Kali (portada, /luri y chat flotante en las páginas de Luri) usan esos datos. La línea «WhatsApp +51…» de sus tarjetas solo aparece cuando `ownNumber` es `true`, para no mostrar el 912 como si fuera de ellas.
- **Pendiente:** los números de Luri y de Kali. Al llegar: poner `phone` y `number` y cambiar `ownNumber` a `true`.

## 2026-12-11 | Kali lanzada y un solo WhatsApp (912) — Claudia

- **Pedido de Angelo:** «pon como que Kali ya salió» y «el número de Luri ya no existe».
- **Kali:** sin «Próximamente»; lleva la etiqueta «Nuevo» y el botón «Quiero usar Kali». También en `/nosotros` y `llms.txt` como lanzada. Sigue con ícono provisional (falta el personaje). holakali.kalivur.com no carga todavía (11/12), por eso no se enlaza.
- **WhatsApp:** el 932 se quitó de toda la web. Todo va al **912**: tarjetas, Contacto, pie (una sola línea), chat flotante, datos estructurados y `llms.txt`. Regla 4 de `AGENTS.md`/`CLAUDE.md` actualizada.
- **Verificado:** build, lint y typecheck sin errores; ninguna página generada contiene «932»; sin desborde a 390 y 1440 px.
- **Pendiente:** número o enlace propio de Kali, si lo tiene; personaje de Kali.

## 2026-12-11 | Kali en la portada — Claudia

- **Pedido de Angelo:** «te falta Kali, aunque aún falta crear al personaje de Kali, pero deberíamos crear la sección».
- **Hecho:** la sección de la portada pasa a «Todo lo que hacemos en Kalivur», con tres tarjetas: Marketing Pro, Luri y **Kali** (secretaria con IA en WhatsApp), marcada **«Próximamente»** porque no está lanzada. Ícono provisional (campana) hasta que exista el personaje. Botón «Avísame cuando salga» al WhatsApp de Kalivur (932). Kali también en `/nosotros` y en `llms.txt`, siempre como en preparación.
- **Pendiente:** personaje de Kali; enlace a holakali.kalivur.com y a @holakali cuando estén en línea.
- **Único siguiente paso:** Angelo revisa https://nueva.kalivur.com y da su OK para pasar kalivur.com al VPS.

## 2026-12-11 | Vista previa en el VPS y portada de Kalivur — Claudia

- **Publicación en el VPS (HestiaCP, decisión de Angelo):** `.github/workflows/publicar-vps.yml` sube `out/` por FTPS a **https://nueva.kalivur.com** con cada push a `renovacion/02-rediseno`. Cuenta FTP `kalivur_deploy` (la creó Angelo; contraseña en el secreto `KALIVUR_FTP_PASSWORD`). Hestia encierra la cuenta en una carpeta con `home/kalivur_deploy/` → carpeta del dominio, por eso `server-dir: ./home/kalivur_deploy/public_html/`. La vista previa lleva `robots.txt` con `Disallow: /` y `X-Robots-Tag: noindex`.
- **Cloudflare:** registro `nueva` tipo A → 85.208.159.1, solo DNS (sin proxy). No se tocó ningún otro registro (`staging-api` intacto).
- **SSL:** Let's Encrypt activado en Hestia para `nueva.kalivur.com`, con redirección a HTTPS.
- **Portada (pedido de Angelo, por voz):** «Kalivur Marketing Pro está dentro de Kalivur». La portada presenta primero a Kalivur, con la sección «Una empresa, dos áreas» (Marketing Pro y Luri). Encabezado y pie con el logo de Kalivur (`public/brand/kalivur-logo*.png`, sacados de `kalivur.png`); en `/marketing-pro` el encabezado sigue con el logo de Marketing Pro. Menú: «Marketing Pro».
- **Video de portada:** se hará con Higgsfield **después** de que toda la web esté publicada (Angelo, 11/12). El espacio está marcado en `src/app/page.tsx`.
- **Verificado:** build, lint y typecheck sin errores; sin desborde a 390 y 1440 px; en vivo responden la portada, /marketing-pro, /proyectos, /nosotros, /contacto, /luri, /luri/privacidad, el 301 de /site y el 404.
- **Único siguiente paso:** Angelo revisa https://nueva.kalivur.com y da su OK para pasar kalivur.com al VPS.

## 2026-12-11 | Portafolio con los cinco clientes — Claudia

- **Pedido de Angelo (por voz):** «Voy a tener BRAID, Mundo Quechua, Qocha, acmotorsperu.com y Metalmecánica Echegaray, y todo lo quiero poner como si fuera un portafolio». Echegaray «todavía no está subida, pero va a tener su lugar».
- **Hecho:** nueva página `/proyectos` (Portafolio) con escritorio y celular de cada web; en la portada y en `/marketing-pro`, cuadrícula de tarjetas con enlace al portafolio completo. Echegaray va como «Próximamente», sin enlace. Menú y pie: «Portafolio». Sitemap y `llms.txt` actualizados.
- **Capturas:** Mundo Quechua, Qocha, A&C Motors y Echegaray salen de sus repositorios (solo lectura, sin avisos de vista previa); BRAID, de braidingenieria.com en el navegador integrado (resolución menor). acmotorsperu.com verificado en línea el 11/12.
- **Verificado:** `pnpm build` (22 páginas), `pnpm lint` y `pnpm typecheck` sin errores; sin desborde a 390 y 1440 px en portada y portafolio. Capturas en `docs/capturas/2026-12-04-rediseno/portafolio-*.png`.
- **No verificado / riesgos:** sin publicar. Angelo quiere publicar en su VPS (HestiaCP); falta la cuenta FTP y su OK.
- **Único siguiente paso:** Angelo crea la cuenta FTP del VPS para subir la web a un subdominio de prueba.

## 2026-12-04 | Qocha en Proyectos publicados — Claudia

- **Pedido de Angelo:** «Qocha.pe ya está colgada».
- **Hecho:** Qocha entra como segundo proyecto con imagen (escritorio y celular), alternado con Mundo Quechua. Las capturas salen de su propia compilación (`Loke2802/qocha-web`, solo lectura), sin el aviso de vista previa. Textos tomados de su estado y de qocha.pe.
- **Verificado:** `pnpm build` y `pnpm lint` sin errores; captura de la sección en `docs/capturas/2026-12-04-rediseno/proyectos.png`. qocha.pe responde con la web nueva (sin WordPress).
- **No verificado / riesgos:** ninguno nuevo. Sin publicar.
- **Único siguiente paso:** Angelo revisa el rediseño y da el OK o sus cambios.

## 2026-12-04 | Rediseño completo de la web — Claudia

- **Pedido de Angelo:** «¡Quiero rediseñar la web! ¿Por qué nos damos tanta vuelta?». Luego: «Avanza todo lo que se pueda, voy a descansar, tienes todos los permisos necesarios».
- **Hecho (rama `renovacion/02-rediseno`, sobre `renovacion/01-seo-geo`):**
  - Sistema visual nuevo en `src/app/kv.css`: colores del logo (navy #0F172A, azul #1B2F6B, turquesa #10BFA9), Sora para títulos e Inter para textos, foco visible y `prefers-reduced-motion`.
  - Menú nuevo con el logo de Kalivur Marketing Pro, menú para celular y botón «Cotizar por WhatsApp» (912). Pie nuevo con servicios, Kalivur, los dos WhatsApp, las páginas legales de Luri y «Acceso clientes» (la Intranet salió del menú).
  - Portada: Kalivur Marketing Pro al frente, con la web real de Mundo Quechua (captura de su propia compilación, escritorio y celular), compromisos, servicios, proyectos (Mundo Quechua y BRAID), proceso, Luri y llamado final.
  - `/marketing-pro` (y `/site`): servicios, precio desde S/250, proceso, proyectos y 9 preguntas frecuentes. Luri, Nosotros, Contacto, Servicios, Casos de uso y 404 rehechos con los mismos textos de antes. El formulario de registro de contactos se mantiene.
  - El WhatsApp flotante usa el 912 en toda la web y el 932 en Luri, Casos de uso e Intranet. La demo de Echegaray se muestra sin el menú, el pie ni el chat de Kalivur.
  - Contenido en `src/content/kalivur.ts`. Luri en WebP (1 MB → 49 KB).
- **Verificado:** `pnpm lint`, `pnpm typecheck` y `pnpm build` sin errores (21 páginas). Sin desborde horizontal a 390 y 1440 px en 10 páginas. Un H1 por página, canonical y datos estructurados intactos, las 3 URLs legales de Luri iguales. Capturas en `docs/capturas/2026-12-04-rediseno/`.
- **No verificado / riesgos:** fuentes del build de verificación tomadas de paquetes locales (la nube no llega a Google Fonts). No se publicó nada. Los correos @kalivur.com mostrados no funcionan.
- **Archivos y commits:** ver los commits de esta rama.
- **Único siguiente paso:** Angelo revisa el rediseño y da el OK o sus cambios.

## 2026-12-04 | Cambio 1: SEO y GEO base sin cambiar el diseño — Claudia

- **Pedido de Angelo:** «¿no lo puedes hacer todo tú? Quiero que me hagas un SEO y GEO top». Mantener Kalivur Marketing Pro, landing desde S/250, clientes con dominio propio y las tres URLs legales de Luri. URL de la división: `/marketing-pro`.
- **Hecho (rama `renovacion/01-seo-geo`):**
  - `/marketing-pro` nueva, con la misma página de Kalivur Marketing Pro. `/site` se mantiene con canonical a `/marketing-pro` (el 301 se hará con el hosting propio). Menú, pie, portada, `/soluciones`, chat y WhatsApp reconocen ambas rutas.
  - Precio fijo «desde S/250» (se quitó el interruptor `octoberOffer`). Sin «Kalivur Site» en textos visibles.
  - `src/lib/seo.ts`: canonical, título, descripción, Open Graph y Twitter propios por página, con imagen para compartir de 1200×630 (logo negativo sobre navy #0F172A). Favicon, `icon.png` y `apple-icon.png` con el ícono social.
  - Datos estructurados: Organization y WebSite en todas las páginas; ProfessionalService (912, Lima/Perú, desde S/250, Facebook) y FAQPage (las 9 preguntas de la página) en `/marketing-pro`. Sin dirección ni RUC.
  - `public/llms.txt`, 404 en español, sitemap con `/marketing-pro`, sin `/site` y sin fechas falsas.
  - Textos visibles: portada (identidad con «Lima, Perú»), una frase de `/marketing-pro` y «Lima, Perú» en el pie. Nada más del diseño cambió.
- **Verificado:** `pnpm lint` y `pnpm typecheck` sin errores; `pnpm build` correcto (21 páginas). En `out/`: un canonical por página (el de `/site` apunta a `/marketing-pro`); `og:image` en todas; JSON-LD válido; FAQPage con 9 preguntas; «desde S/250»; 0 textos «Kalivur Site»; las URLs legales de Luri siguen iguales. Capturas antes/después en `docs/capturas/2026-12-04/`: solo cambian el precio, las dos frases y el pie.
- **No verificado / riesgos:** el build de verificación usó las fuentes desde paquetes locales porque la nube no llega a Google Fonts (el build de Ramón usa las reales). Datos estructurados por confirmar en la Prueba de resultados enriquecidos después de publicar. El correo de `/marketing-pro` sigue sin funcionar.
- **Archivos y commits:** ver el commit de esta rama.
- **Único siguiente paso:** Angelo revisa las capturas y da el OK para publicar el Cambio 1.

## 2026-12-04 | Respaldo de las tres ramas locales — Ramón

- **Pedido de Angelo:** respaldar las ramas de la copia antigua con los commits exactos, sin desplegar.
- **Hecho:** subí `respaldo/local-luri-webchat-pilot` (`7f3327348d34120561853bdc21d46bb0b3083a5a`), `respaldo/local-luri-privacy-page` (`eb4782808b2c6266c03f40c387584b62903fc82d`) y `respaldo/local-master` (`3a059501fa82139372364f8891aabbe224acb476`). Vercel aceptó la actualización para desactivar sus vistas previas automáticas en el proyecto `kalivur-web`.
- **Verificado:** copia antigua limpia. Revisé nombres de archivos versionados y patrones de claves en el historial; no surgieron coincidencias de archivos sensibles ni claves. Los tres commits remotos coinciden con los locales. `main` seguía en `dd2ffa4` tras el respaldo. El listado de Vercel no mostró despliegues nuevos.
- **Archivos y commits:** el cierre en `main` solo actualiza `00_ESTADO_ACTUAL.md` y `docs/BITACORA.md`.
- **Único siguiente paso:** Angelo define el primer cambio de la renovación y asigna el turno.

## 2026-12-04 | Versión publicada pasa a main y se aplica el protocolo — Claudia

- **Pedido de Angelo:** renovar la web de Kalivur. Primero una revisión en modo lectura; luego, sobre el plan de Claudia: «1. Hazlo 2. Hazlo 3. Hazlo»: guardar la `main` de septiembre, pasar `a03e38b` a `main` sin forzar y crear `Clientes Web\Kalivur` con el protocolo. Decisiones: la división se llama **Kalivur Marketing Pro**; landing **desde S/250**; se muestran **todos los clientes con dominio propio**; contactos 932 (Kalivur) y 912 (Marketing Pro).
- **Hecho:**
  - La `main` anterior (`b82d899`, 16/09) quedó en la rama `historial/main-2026-09-16`. Se intentó como etiqueta, pero el proxy de la sesión rechazó el push de etiquetas (403).
  - Commit de unión `abde943` en `main`, con padres `b82d899` y `a03e38b` y contenido idéntico a `a03e38b`. Push normal, sin forzar.
  - Se agregaron `AGENTS.md`, `CLAUDE.md`, `00_ESTADO_ACTUAL.md`, esta bitácora, `docs/PROTOCOLO_CLAUDIA_RAMON.md`, `docs/REVISION_RENOVACION_2026-12-04.md`, `docs/AUDITORIA_SEO_GEO_2026-12-03.md` y `vercel.json` (desactiva despliegues automáticos en Vercel; kalivur.com no está en Vercel).
  - Se creó en la PC `Clientes Web\Kalivur\web\` con la copia del repositorio, y se agregó el proyecto a las tablas de `AGENTS.md`/`CLAUDE.md` maestros, `README.md` y `PROTOCOLO_CLAUDIA_RAMON.md` (punto 10) de Clientes Web.
- **Verificado:** `git diff a03e38b abde943` vacío; `a03e38b` tiene el mismo sitemap de 11 URLs que la web en vivo; la rama de respaldo de Ramón solo difiere en un `vercel.json`. No se compiló ni se publicó nada; kalivur.com no cambió.
- **No verificado / riesgos:** la rama `historial/main-2026-09-16` no tiene `vercel.json` y puede generar una vista previa protegida en Vercel (no afecta a kalivur.com). La rama local del chat de Luri sigue solo en la PC.
- **Archivos y commits:** `abde943` (unión) y el commit de protocolo que sigue.
- **Único siguiente paso:** Ramón sube a GitHub la rama `codex/luri-webchat-pilot` de `D:\Kalivur Web` como respaldo.
