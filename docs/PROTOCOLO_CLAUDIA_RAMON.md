# Protocolo de trabajo Claudia ↔ Ramón

**Kalivur Marketing Pro** · Versión 1.1 · 20/11/2026 · Aprobado por Angelo

Este protocolo vale para **todos los proyectos** de `D:\Kalivur Marketing Pro\Clientes Web`. En la raíz de esa carpeta hay un `AGENTS.md` / `CLAUDE.md` maestro (desde el 20/11/2026) con la lista de proyectos y las reglas comunes; Codex lo lee al abrir el proyecto «Clientes Web». Las reglas propias de cada cliente están en el `AGENTS.md` / `CLAUDE.md` de su carpeta y prevalecen sobre este documento cuando son más estrictas.

## Quiénes

| Nombre | Qué es | Dónde trabaja |
|---|---|---|
| **Angelo** | Responsable de Kalivur. Decide alcance, precios, entregas y **asigna el turno**. | — |
| **Claudia** | Claude (chat de claude.ai, Claude Code o Cowork). | En la nube, con acceso a esta PC y a GitHub. |
| **Ramón** | GPT / Codex. | En esta PC: proyecto de Codex «Clientes Web», un hilo por cliente o tarea (ej. «MQ · imágenes»). |

## 1. Fuente de verdad

- Lo que cuenta es lo que está escrito **en la carpeta del proyecto** (y en su repositorio de GitHub, si tiene). La memoria de cada IA y el historial de chats **no** son fuente de verdad: si algo importa, se escribe en los archivos.
- **Proyectos con GitHub** (ej. Mundo Quechua): el repositorio es la fuente de verdad. Ramón trabaja en la copia local `<Proyecto>\web\` y Claudia en su propia copia; los dos se sincronizan **siempre** con `git pull` al empezar y `git push` al terminar.
- **Proyectos sin GitHub** (ej. BRAID): la carpeta de la PC es la fuente de verdad.

## 2. Archivos obligatorios en cada proyecto

En la raíz del proyecto (o del repositorio):

| Archivo | Para qué | Tamaño |
|---|---|---|
| `AGENTS.md` | Reglas del proyecto para Ramón (Codex lo lee solo al abrir la carpeta). | Corto |
| `CLAUDE.md` | Las mismas reglas para Claudia (mismo contenido que `AGENTS.md`). | Corto |
| `00_ESTADO_ACTUAL.md` | Punto de entrada: qué es, dónde está todo, qué funciona, qué falta, **turno** y **único siguiente paso**. | Máximo ~60 líneas |
| Bitácora (`docs/BITACORA.md`, o la que ya use el proyecto) | Historial de sesiones, **la más reciente arriba**. | Crece |

- Los estados viejos no se borran: se guardan en `docs/historial/` con fecha antes de reemplazarlos.
- Los documentos técnicos largos van en `docs/` y el estado solo los enlaza.

## 3. El turno

- `00_ESTADO_ACTUAL.md` tiene siempre esta línea:
  `**Turno:** Claudia | Ramón | Libre — asignado por Angelo el dd/mm/aaaa`
- **Solo Angelo asigna el turno**, con un mensaje (ver punto 8). Ese mensaje es la autorización: quien lo recibe actualiza la línea del turno antes de empezar.
- Quien **no** tiene el turno puede leer y opinar, pero **no modifica** archivos del proyecto.
- Al cerrar la sesión, el turno queda en **Libre (esperando a Angelo)**, salvo que Angelo haya dicho otra cosa.

## 4. Al empezar una sesión

1. Leer `AGENTS.md` (o `CLAUDE.md`) y `00_ESTADO_ACTUAL.md`.
2. Leer las últimas 2 o 3 entradas de la bitácora.
3. Si hay GitHub: `git pull`. Si `git status` muestra cambios sin guardar que no son tuyos, **detente y avisa a Angelo**: puede ser trabajo a medias del otro.
4. Confirmar que el turno es tuyo y escribirlo en el estado.
5. Si el estado y la bitácora no coinciden, manda la entrada más reciente de la bitácora. Ante la duda, preguntar a Angelo.

## 5. Durante la sesión

- Cambios pequeños, fáciles de revisar y de revertir.
- No rehacer ni borrar el trabajo del otro sin motivo. No borrar archivos: lo que sobre se mueve a `docs/historial/` o a `_to_delete/` y se avisa.
- Si Angelo cambia el alcance o da una regla nueva, se anota en el estado (y en `AGENTS.md`/`CLAUDE.md` si es permanente).
- Commits en español, con firma al final del título: `… — Claudia` o `… — Ramón`.

## 6. Al cerrar la sesión (obligatorio)

Aunque la sesión se corte o quede a medias:

1. **Bitácora:** agregar una entrada arriba con la plantilla del punto 7.
2. **Estado:** actualizar lo que cambió, el **único siguiente paso** y poner el turno en **Libre**.
3. **GitHub** (si hay): `git add`, `git commit`, `git push`, y comprobar que el push salió bien.
4. **Avisar a Angelo** en una o dos líneas: qué quedó hecho y cuál es el siguiente paso.

## 7. Plantilla de la bitácora

```
## AAAA-MM-DD | Título corto — Claudia (o Ramón)

- **Pedido de Angelo:** qué se pidió, con sus palabras si es posible.
- **Hecho:** qué se cambió.
- **Verificado:** qué se comprobó y cómo (captura, prueba, URL, comando).
- **No verificado / riesgos:** lo que falta probar o puede fallar.
- **Archivos y commits:** rutas principales y hash del commit.
- **Único siguiente paso:** una sola acción concreta.
```

## 8. Mensajes de traspaso (Angelo los pega)

**Para darle el turno a Ramón (en Codex, proyecto «Clientes Web», en el hilo del cliente):**

> Ramón, te toca **<Proyecto>**. Sigue `PROTOCOLO_CLAUDIA_RAMON.md` (en Clientes Web). Lee `AGENTS.md` y `00_ESTADO_ACTUAL.md`, pon el turno a tu nombre y continúa con: **<tarea, o "el siguiente paso del estado">**. Al terminar, cierra la sesión según el protocolo.

**Para darle el turno a Claudia (en el chat de Claude):**

> Claudia, te toca **<Proyecto>**. Sigue el protocolo Claudia ↔ Ramón: lee `00_ESTADO_ACTUAL.md` de **<carpeta o repositorio>**, pon el turno a tu nombre y continúa con: **<tarea, o "el siguiente paso del estado">**.

**Para pedir solo una revisión, sin cambiar nada:**

> <Nombre>, revisa **<Proyecto>** sin modificar archivos y dime <qué quieres saber>.

## 9. Reglas comunes a todos los proyectos

1. **Secretos:** nunca escribir, mostrar ni versionar claves, contraseñas, tokens, `.env`, `HF_KEY.env.local`, `wp-config.php` ni respaldos con datos. Nunca pegar una clave en un chat. Si una tarea la necesita, Angelo la ingresa él mismo.
2. **Datos de clientes:** son confidenciales. No se usan fuera de su proyecto.
3. **No inventar:** lo que falta se marca como pendiente. Nunca afirmar que algo funciona sin haberlo probado; distinguir "verificado" de "no verificado".
4. **Producción:** nada en la web publicada de un cliente, en su hosting, en su dominio o en sus cuentas sin el OK de Angelo. Antes de un cambio en producción: respaldo y plan de reversión.
5. **Dinero y mensajes:** compras, pagos o mensajes a clientes, solo con el OK de Angelo.
6. **Propuestas y precios:** Angelo aprueba contenido y precios antes de generar cualquier PDF o enviar algo al cliente.
7. **Clientes:** no darles enlaces de las empresas de hosting. Las maquetas se publican en Vercel, no en Netlify.
8. **Idioma y hora:** documentos en español. Fechas en hora de Lima (America/Lima).
9. **Cambios a este protocolo:** solo Angelo. Se sube la versión y se anota la fecha.

## 10. Proyectos con el protocolo aplicado

| Proyecto | Fuente de verdad | Bitácora |
|---|---|---|
| Mundo Quechua (MQ-001) | GitHub `Loke2802/mundo-quechua-web` · copia local `Mundo Quechua\web\` | `docs/BITACORA.md` |
| BRAID Ingeniería (BRAID-001) | Carpeta `Braid Ingenieria\` | `docs/06_AVANCES.md` |
| Kalivur Web (KAL-WEB) | GitHub `Loke2802/kalivur-web` · copia local `Kalivur\web\` | `docs/BITACORA.md` |

Para sumar un proyecto nuevo: crear los cuatro archivos del punto 2 y agregarlo a esta tabla.

## Historial de versiones

- **1.1 (20/11/2026):** `AGENTS.md`/`CLAUDE.md` maestro en la raíz de Clientes Web; Ramón trabaja en el proyecto de Codex «Clientes Web» con un hilo por cliente o tarea.
- **1 (13/11/2026):** versión inicial.
