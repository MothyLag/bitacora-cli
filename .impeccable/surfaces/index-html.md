---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Landing de Bitácora (index.html)

**Modo:** Persuade. **Público:** desarrolladores y líderes técnicos que ya usan agentes de código. **Acción:** «Descargar `bita`» (detección de SO; respaldo honesto «Compilar desde el código» si la API de Releases no devuelve release). Secundaria: «Ver en GitHub». **Prueba:** salidas reales de terminal del handoff. **Restricciones:** una sola página estática (docs incluidas, plegables), one-liner `curl -fsSL https://<dominio>/install.sh | sh` con dominio placeholder marcado como pendiente, español, sin trackers, modo oscuro, «Copiar» en todo bloque.

**Decisiones del usuario:** quiere algo divertido, colorido y redondo; tema océano porque «bitácora» viene de la navegación a vela. Le gustaron la píldora naranja gruesa de descarga con sombra sólida y el sticker negro en píldora «$ bita».

**Momento memorable:** al pulsar «bita approve», zarpa un velero nuevo con 2.0.0 en la vela mientras los demás conservan su número: sesiones fijadas.

**Pendiente:** dominio real para install.sh; licencia (el pie la marca como pendiente).

## Direction contract

THESIS: Cada sesión de agente es un velero con la versión que fijó pintada en su spinnaker; publicar suelta un barco nuevo sin mover a los demás. Rechaza el hero oscuro con ventana de terminal y rejilla de tarjetas.

OWN-WORLD: Cielo celeste #7FD4F0 sobre mar cobalto #0A5CA8 a sangre; spinnakers redondos a rayas amarillo #FFC93C, rosa #FF7BB5 y blanco; números de vela en círculo blanco; tinta marina #0E1A2B; naranja #FF6A2B solo para la acción principal. Píldoras gruesas con sombra sólida desplazada, olas redondeadas planas, cero degradados y cero vidrio. Tipografía redonda y gruesa (Recursive casual) para titulares y código.

STORY: El visitante entiende que Bitácora versiona el contexto del equipo y lo sirve fijado; cree porque ve salidas reales y la flota de versiones; descarga `bita`, copia el inicio rápido y conecta su agente por MCP.

FIRST VIEWPORT: Horizonte a ~1/3. Izquierda: titular redondo de 4 líneas, subtítulo, píldora naranja «Descargar bita» con SO detectado, one-liner copiable. Derecha: spinnaker grande «1.0.0» con el sticker «$ bita» en el casco; veleros 1.1.0 y 2.0.0 más pequeños al fondo.

FORM: Regata de spinnakers, candidato 6 de 7 de la lista propia (re-tirada 2, tema océano pedido por el usuario). seed:9df124fa74ce39a8. Firma interactiva: «Publicar versión» suelta un velero nuevo con anillos en el agua; las sesiones abiertas quedan en su versión. Movimiento: oleaje lento, respeta prefers-reduced-motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
