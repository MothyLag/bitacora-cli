# Product

<!-- impeccable:product-schema 1 -->

Este proyecto es la **landing page que presenta Bitácora**, no la herramienta. La herramienta (CLI `bita`) vive en el repositorio `github.com/MothyLag/bitacora-cli`. Fuente principal: `docs/handoff-landing.md` (salidas de terminal reales, capturadas el 2026-11-28).

## Platform

web

## Stack

HTML/CSS estático, sin framework. JavaScript mínimo solo para: detección de SO/arquitectura en el botón de descarga, botones «Copiar» y lectura de la versión/URLs desde la API de GitHub Releases. Hosting en GitHub Pages con el dominio por defecto (`mothylag.github.io/…`); dominio propio pendiente.

## Users

Desarrolladores y líderes técnicos que **ya usan agentes de código** (Claude Code, Cursor, etc.). Llegan a la página para decidir si Bitácora resuelve su problema de contexto, instalar `bita` y conectar su agente por MCP.

## Product Purpose

Bitácora guarda las convenciones, decisiones técnicas, arquitectura y reglas de negocio de un equipo como entradas versionadas, y se las sirve a los agentes por MCP o API, fijadas a una versión.

Éxito de la landing: que un desarrollador entienda en 10 segundos qué es Bitácora, lo instale en menos de un minuto y conecte su agente al contexto de su proyecto vía MCP. CTA principal: «Descargar `bita`». Secundaria: «Ver en GitHub».

## Positioning

El problema: el cuello de botella ya no es escribir código, es reunir el contexto correcto; hoy vive disperso en wikis, READMEs y la memoria de los seniors, se desactualiza y se repite en cada sesión, y no hay trazabilidad de qué contexto tenía un agente cuando produjo un cambio.

Lo distintivo: contexto tratado como software publicado. Propuestas revisables que publican versiones semánticas; sesiones de agente fijadas a una versión (reproducibles aunque se publique otra); auditoría de qué recibió cada agente (`bita session show`); visibilidad por capas con tokens; vocabulario de dominio (entradas, propuestas, versiones) sobre un repo git normal.

## Operating Context

- Se usa desde la terminal, en la raíz del proyecto del usuario; requiere **git** (la aprobación usa `user.email`).
- Flujo: escribir entradas → `bita propose` → `bita approve` (publica versión) → el agente consume por MCP (`bita mcp`) o API HTTP (`bita serve`).
- Las entradas son Markdown con frontmatter en `.bitacora/context/<sección>/<id>.md`; secciones por defecto: `logica-negocio`, `decisiones-tecnicas`, `arquitectura`, `convenciones`.
- El visitante copia y pega comandos y configuración MCP directamente desde la página.

## Capabilities and Constraints

- **Disponible hoy:** `init`, `propose`, `approve`, `mcp`, `serve`, `token create|list|revoke|layers`, `session show`, `completion`.
- **Próximamente** (marcar como tal, nunca como disponible): `new`, `supersede`, `status`/`diff`, `check`, `sync`/`clone`, `resolve`/`review`, `history`.
- **Fuera de alcance, no anunciar:** compartir contexto entre organizaciones, redacción automática de secretos, búsqueda por embeddings, interfaz web, firma de versiones.
- **Bloqueantes de lanzamiento (fuera de la landing):** no hay releases ni pipeline de build; módulo Go y nombre del repo no coinciden (`go install` no funciona); sin `LICENSE`; sin README; nombre `bita` sin verificar en gestores de paquetes.
- Versión y enlaces de descarga no se editan a mano: se toman de `api.github.com/repos/MothyLag/bitacora-cli/releases/latest`, con `releases/latest/download/<archivo>` como respaldo.
- Requisitos: página estática y rápida, sin trackers de terceros sin acuerdo, responsiva, con modo oscuro, botón «Copiar» en todo bloque de código, SEO y Open Graph en español.
- **Convención de nombres obligatoria:** **Bitácora** (con tilde) en texto para personas; `bitacora` (sin tilde) en lo técnico (dominio, URLs, archivos, variables); `bita` es el comando, nunca `bit`.
- Nunca mostrar un token completo, ni de ejemplo: truncar (`bita_2dgmgos4_…`).
- **Idioma:** solo español por ahora; inglés es posible fase futura.
- **Pendientes:** dominio propio (y si `install.sh` vive ahí; hoy no existe el script), licencia, renombre de repo o módulo.

## Brand Commitments

Nombre **Bitácora**, comando `bita`, con la convención de nombres de arriba. No existen logo, colores ni otros activos de marca todavía; la identidad visual se define en el flujo de diseño.

## Evidence on Hand

- `docs/handoff-landing.md`: titular y subtítulo propuestos, pilares, estructura de página, salidas reales de `init`/`propose`/`approve`/`token create`, configuración MCP, referencia de comandos, formato de entrada, API HTTP y texto de estado del proyecto.
- Colección Bruno en `bruno/` del repo de la herramienta con ejemplos de la API.
- **No existen:** testimonios, clientes, métricas de uso, benchmarks, estrellas/descargas, prensa ni casos de estudio. No inventarlos. Tamaño del binario solo aproximado (~25 MB sin `-s -w`).

## Product Principles

1. **No prometer de más.** Lo disponible, lo próximo y lo fuera de alcance se distinguen siempre; la sección de estado es honesta.
2. **Instalación en un minuto.** Todo lo copiable funciona tal cual; la descarga correcta se ofrece sin pensar.
3. **Mostrar, no describir.** Las salidas reales de terminal son la prueba principal del producto.
4. **Hablarle a quien ya usa agentes.** Vocabulario técnico preciso, sin explicar qué es un agente ni MCP desde cero.

## Accessibility & Inclusion

Contraste WCAG AA, navegación completa por teclado, texto alternativo en diagramas, modo oscuro.
