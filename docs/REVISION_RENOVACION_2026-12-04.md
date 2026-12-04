# Revisión para renovar kalivur.com

**Fecha:** 04/12/2026 (hora de Lima) · **Preparó:** Claudia · Complementa `docs/AUDITORIA_SEO_GEO_2026-12-03.md`.

## 1. Versiones del código (resuelto el 04/12)

- `main` = versión publicada el 21/11/2026 (`a03e38b`, encontrada por Ramón y verificada por Claudia: mismo sitemap de 11 URLs que la web en vivo).
- La `main` anterior (16/09) está en la rama `historial/main-2026-09-16`.
- La rama local `codex/luri-webchat-pilot` de `D:\Kalivur Web` (28/10) tiene el **chat duradero de Luri** (sesión anónima, historial cifrado, paso a humano), apagado y sin publicar. `main` tiene el chat sencillo, que se activa solo con `NEXT_PUBLIC_LURI_CHAT_URL`.

## 2. Conservar

- **Stack:** Next.js con exportación estática. Todo el contenido va en el HTML, así que es rápido y rastreable.
- **Las páginas legales de Luri, con las mismas URLs.** Las usan Meta/WhatsApp.
- **Contactos por área:** 932 996 303 (Kalivur) y 912 896 722 (Kalivur Marketing Pro), con mensajes de WhatsApp prellenados.
- **Del contenido de /site:** proceso en 5 pasos y preguntas frecuentes honestas ("no garantizamos ventas", dominio y hosting aparte).
- **Del chat piloto (rama local):** sesiones, historial cifrado y paso a humano. Se integra después, apagado hasta su propio lanzamiento.
- **El patrón `integrations.json`:** pagos en `false` e intranet configurable.
- **`/intranet` con `noindex`.**
- **La landing de Echegaray como caso**, no como página suelta del dominio.

## 3. Cambiar

- **Identidad de la portada:** decir en una frase qué es Kalivur, dónde está (Lima) y qué vende hoy.
- **Precio:** "desde S/250" fijo. Hoy dice S/350 porque `site-landing.tsx` tiene el interruptor `octoberOffer` (promoción hasta el 31/10). Hay que quitarlo.
- **Nombre:** reemplazar "Kalivur Site" por **Kalivur Marketing Pro** donde todavía aparezca.
- **Proyectos reales** de todos los clientes con dominio propio, en lugar de "composiciones ilustrativas".
- **Casos de uso de IA** (clínicas, spas, "Empleados Digitales"): pasarlos a Luri con su estado real (piloto).
- **"Intranet":** sale del menú principal y pasa a "Acceso clientes" en el pie.
- **`/soluciones`:** repite la portada. Se fusiona con ella y queda una redirección.
- **SEO técnico** (detalle en la auditoría): canonical, schema, og:image, favicon, og:title por página, 404 en español, www → sin www, Search Console, title y H1 con lo que la gente busca.

## 4. Decisiones

Decidido por Angelo (04/12): nombre **Kalivur Marketing Pro** · landing **desde S/250** · **todos los clientes con dominio propio** · 912 para Marketing Pro y 932 para Kalivur · `a03e38b` pasa a `main`.

Pendiente:
1. **Hosting:** ¿se sigue con Sites? Con exportación estática, las redirecciones se configuran en Sites o en Cloudflare.
2. **URL de la división:** ¿se queda en `/site` o pasa a `/marketing-pro` (con 301)?
3. **Luri:** ¿se presenta "en piloto"? ¿El chat se activa en esta renovación o después?
4. **Diseño:** ¿se mantiene la estética actual y se ordena, o hay rediseño?
5. **Clientes con dominio propio**, por confirmar: Mundo Quechua (mundoquechua.pe), BRAID (braidingenieria.com), Halcon Healthy, Qocha (qocha.pe, cuando se lance la web nueva), Echegaray (cuando tenga dominio). ¿Crédito "Web por Kalivur" en sus webs?
6. **¿Razón social y RUC visibles?**

## 5. Estructura propuesta

Papeles: **Kalivur** es la empresa. **Kalivur Marketing Pro** es la división que vende hoy (webs, redes, branding, campañas). **Luri** es el producto de IA, en piloto.

```
kalivur.com
├─ /                      Kalivur: qué es + 2 tarjetas (Marketing Pro · Luri) + proyectos + contacto 932
├─ /nosotros              Angelo Echegaray, Lima, forma de trabajo, datos verificables
├─ /site (o /marketing-pro)   Hub de Kalivur Marketing Pro · WhatsApp 912
│   ├─ /paginas-web             landing · corporativa · catálogo con WhatsApp · tienda virtual
│   ├─ /redes-sociales
│   ├─ /branding
│   ├─ /precios                 "desde S/250", qué incluye y qué va aparte
│   ├─ /proyectos/…             un caso por cliente con dominio propio
│   └─ /sectores/…              salones · veterinarias · repuestos · industria (después)
├─ /luri                  Producto en piloto + /luri/casos-de-uso + legales (sin cambiar URL)
├─ /contacto              Dos caminos: "web o redes" (912) · "Luri / Kalivur" (932)
└─ /intranet              noindex, fuera del menú
Redirecciones: /soluciones → / · /casos-de-uso → /luri/casos-de-uso · www → sin www
```

Menú: Inicio · Webs y marketing · Luri · Proyectos · Nosotros · Contacto.

## 6. Reparto sugerido

| Quién | Tarea |
|---|---|
| **Ramón** | Subir a GitHub la rama del chat de Luri (respaldo). Al final, compilar y publicar con Sites. Más adelante, el chat de Luri con BotWA-Starter. |
| **Claudia** | Arquitectura, textos por página, metadatos y schema; casos de clientes; revisión del trabajo de Ramón y verificación en vivo después de publicar. |
| **Angelo** | Decisiones pendientes, Search Console (DNS en Cloudflare), Google Business Profile y permisos de clientes. |
