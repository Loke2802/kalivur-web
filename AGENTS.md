# AGENTS.md | Kalivur Web (KAL-WEB) — reglas para Ramón y Claudia

Web de **Kalivur** (https://kalivur.com) y de su división **Kalivur Marketing Pro** (hoy en `/site`). Responsable: **Angelo**.
Luri y el CRM tienen su propio repositorio: `Loke2802/BotWA-Starter` (no se tocan desde aquí).

## Protocolo
Este proyecto sigue `PROTOCOLO_CLAUDIA_RAMON.md` (en `D:\Kalivur Marketing Pro\Clientes Web`; copia en `docs/PROTOCOLO_CLAUDIA_RAMON.md`).
Antes de tocar nada: lee `00_ESTADO_ACTUAL.md` (turno y siguiente paso), las últimas entradas de `docs/BITACORA.md` y haz `git pull`. Al cerrar: bitácora, estado (turno en Libre), commit y push.

## Dónde está cada cosa
- **Fuente de verdad:** GitHub `Loke2802/kalivur-web`, rama `main`. Desde el 04/12/2026, `main` es la versión que Sites publicó el 21/11/2026 (commit `a03e38b`).
- **Copia local de Ramón:** `D:\Kalivur Marketing Pro\Clientes Web\Kalivur\web\` (este repositorio).
- **Historial (solo lectura, no se trabaja ahí):**
  - Rama `historial/main-2026-09-16`: la `main` anterior (sitio de septiembre en `kalivur/` + demo de Echegaray en la raíz).
  - Rama `codex/respaldo-kalivur-2026-11-21`: respaldo de Ramón de la versión publicada.
  - `D:\Kalivur Web`: copia antigua. Su rama local `codex/luri-webchat-pilot` (28/10) tiene el **chat duradero de Luri**, que todavía no está en `main`.
  - `D:\Kalivur Marketing Pro\Recuperacion-Kalivur-2026-11-21\`: recuperación de Ramón.

## Publicación
- **Hoy:** kalivur.com sigue publicada con **Sites** (versión del 21/11/2026; identificador en `.openai/hosting.json`).
- **Vista previa en el VPS de Kalivur (HestiaCP, panel.kalivur.com):** cada push a `renovacion/02-rediseno` publica en https://nueva.kalivur.com (sin indexar) con `.github/workflows/publicar-vps.yml` (cuenta FTP `kalivur_deploy`, secreto `KALIVUR_FTP_PASSWORD`).
- **Producción en el VPS (decisión de Angelo, 11/12/2026):** `.github/workflows/publicar-produccion.yml`, solo a mano desde `main` y escribiendo `PUBLICAR`. Pasos, DNS de partida y reversión en `docs/PASO_A_PRODUCCION_VPS.md`. **Solo con el OK de Angelo.**
- El Libro de Reclamaciones usa PHP en el VPS (`public/api/reclamo.php`) y guarda las hojas en `private/reclamos/` del dominio, fuera de `public_html`.
- **Vercel:** el proyecto `kalivur-web` está conectado al repositorio, pero kalivur.com **no** está en Vercel. `vercel.json` desactiva los despliegues automáticos de todas las ramas.

## Cómo se construye
`pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm typecheck`, `pnpm build` (genera `out/`). Para revisar: `pnpm dev`.

## Decisiones de Angelo (04/12/2026)
1. La división se llama **Kalivur Marketing Pro** (ya no "Kalivur Site").
2. Precio de entrada: **landing desde S/250**, fijo (sin interruptores de promoción por fecha).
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
