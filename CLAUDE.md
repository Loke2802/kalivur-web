# CLAUDE.md | Kalivur Web (KAL-WEB) — reglas para Claudia y Ramón

Web de **Kalivur** (https://kalivur.com) y de su división **Kalivur Marketing Pro** (`/marketing-pro`). Responsable: **Angelo**.
Luri y el CRM tienen su propio repositorio: `Loke2802/BotWA-Starter` (no se tocan desde aquí).

## Protocolo
Este proyecto sigue `PROTOCOLO_CLAUDIA_RAMON.md` (en `D:\Kalivur Marketing Pro\Clientes Web`; copia en `docs/PROTOCOLO_CLAUDIA_RAMON.md`).
Antes de tocar nada: lee `00_ESTADO_ACTUAL.md` (turno y siguiente paso), las últimas entradas de `docs/BITACORA.md` y haz `git pull`. Al cerrar: bitácora, estado (turno en Libre), commit y push.

## Dónde está cada cosa
- **Fuente de verdad:** GitHub `Loke2802/kalivur-web`, rama `main` (renovación unida el 12/12/2026, PR #4). Lo que está en `main` es lo publicado en kalivur.com.
- **Copia local de Ramón:** `D:\Kalivur Marketing Pro\Clientes Web\Kalivur\web\` (este repositorio).
- **Historial (solo lectura, no se trabaja ahí):**
  - Rama `historial/main-2026-09-16`: la `main` anterior (sitio de septiembre en `kalivur/` + demo de Echegaray en la raíz).
  - Rama `codex/respaldo-kalivur-2026-11-21`: respaldo de Ramón de la versión publicada.
  - `D:\Kalivur Web`: copia antigua. Su rama local `codex/luri-webchat-pilot` (28/10) tiene el **chat duradero de Luri**, que todavía no está en `main`.
  - `D:\Kalivur Marketing Pro\Recuperacion-Kalivur-2026-11-21\`: recuperación de Ramón.

## Publicación
- **kalivur.com está en el VPS de Kalivur** (HestiaCP, panel.kalivur.com, IP 85.208.159.1) desde el **16/12/2026**. Sites ya no publica kalivur.com.
- **Cómo se publica:** `.github/workflows/publicar-produccion.yml`, solo a mano desde `main` y escribiendo `PUBLICAR` (cuenta FTP `kalivur_prod`, secreto `KALIVUR_PROD_FTP_PASSWORD`). **Solo con el OK de Angelo.** Un push a `main` no publica.
- La vista previa `nueva.kalivur.com` se retiró el 16/12/2026 (su flujo quedó en `docs/historial/workflows/`).
- DNS en Cloudflare (solo DNS, sin proxy). Respaldo de la zona anterior y reversión: `docs/PASO_A_PRODUCCION_VPS.md` y `Clientes Web\Kalivur\respaldos\`.
- **Correo @kalivur.com en el VPS** (Hestia, `mail.kalivur.com`, webmail en https://webmail.kalivur.com): `administracion@` (con el alias `atencion@`, 21/12/2026), `comercial@` (18/12/2026, cuenta de Higgsfield) y `kalivur.site@`. Las contraseñas no se escriben en este repositorio.
- El Libro de Reclamaciones usa PHP en el VPS (`public/api/reclamo.php`) y guarda las hojas en `private/reclamos/` del dominio, fuera de `public_html`.
- **Vercel:** ya no hay nada de kalivur.com en Vercel. Los proyectos `kalivur-web` y `kalivur-pagina-retirada` se borraron el 17/12/2026 (Angelo). `vercel.json` queda solo por si alguien vuelve a conectar el repositorio.

## Cómo se construye
`pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm typecheck`, `pnpm build` (genera `out/`). Para revisar: `pnpm dev`.

## Decisiones de Angelo (04/12/2026)
1. La división se llama **Kalivur Marketing Pro** (ya no "Kalivur Site").
2. **Sin precios en la web** (Angelo, 17/12/2026; antes «landing desde S/250»): cada proyecto se cotiza con una propuesta. Kalivur es marca global de marketing y negocios, sin «Lima, Perú» en los textos.
3. Se muestran **todos los clientes que tienen dominio propio**.
4. Contactos: un solo WhatsApp, **+51 912 896 722**, para Kalivur y Marketing Pro (el 932 ya no existe, Angelo 11/12/2026). **Luri y Kali tendrán su propio WhatsApp** (Angelo, 12/12/2026); mientras no lleguen, van al 912. Se cambian en `contacts.luri` y `contacts.kali` de `src/content/kalivur.ts`. Correo: kalivur.site@kalivur.com.

## Reglas
1. **Secretos:** nunca abrir, mostrar ni subir `.env.local`, `.env*`, claves ni tokens. `.env.example` solo documenta opciones públicas.
2. **No inventar** clientes, testimonios, cifras, direcciones, RUC ni redes. Lo que falta se marca como pendiente.
3. **No presentar productos futuros como terminados** (CRM, ERP, agentes). Luri se presenta con su estado real.
4. **No cambiar el diseño visual ni eliminar funciones sin autorización de Angelo.**
5. **Las páginas legales de Luri no cambian de URL** (`/luri/privacidad`, `/luri/eliminacion-de-datos`, `/luri/terminos`): las usan Meta/WhatsApp.
6. Textos públicos en español; documentos en español; commits en español con firma `— Ramón` o `— Claudia`.
7. Plan de la renovación: `docs/REVISION_RENOVACION_2026-12-04.md` y `docs/AUDITORIA_SEO_GEO_2026-12-03.md`.
