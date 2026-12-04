# KAL-WEB | Kalivur Web — Bitácora

La entrada más reciente va arriba. Plantilla en `docs/PROTOCOLO_CLAUDIA_RAMON.md`, punto 7.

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
