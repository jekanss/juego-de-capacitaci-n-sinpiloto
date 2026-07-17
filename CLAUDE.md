# CLAUDE.md — Academia + Simulador de Ventas de SinPiloto

Guía para agentes/IA que trabajen en este repo.

## Qué es

Sitio **estático** (sin backend, sin build) de entrenamiento comercial para SinPiloto: un **Aula de Teoría** + un **simulador de conversaciones** con clientes. Se despliega en **Vercel**. Progreso, nombre, avatar y mejor puntaje viven en `localStorage`.

## Cómo está montado (arquitectura)

- Sin framework ni bundler. Scripts **clásicos** (no ES modules) cargados en orden en `index.html`; todo cuelga de un único global `window.SP`. Por eso funciona por `file://` y en Vercel sin configuración.
- **Router** por estado en `js/app.js` (una IIFE). `go(route, ctx)` cambia de pantalla y `render()` despacha. Rutas: `home`, `theory`, `quiz`, `welcome`, `levelmap`, `game`, `final`.
- Render por `innerHTML` + `bind(selector, evento, fn)` para enlazar handlers tras pintar.

### Archivos

| Archivo | Responsabilidad |
|---|---|
| `index.html` | Shell, fuentes, orden de carga de scripts, botón de silenciar |
| `css/styles.css` | Design system del Aula/quiz/home (variables de marca, responsive, `prefers-reduced-motion`) |
| `css/arcade.css` | Escena del simulador: `@font-face` pixel, mesa 1ª persona, gestos/animaciones, transiciones |
| `fonts/PressStart2P.woff2`, `fonts/VT323.woff2` | Fuentes pixel (HUD/placas y diálogo tipo consola) |
| `js/data-theory.js` | `SP.intro`, `SP.lessons` (19), `SP.routes`, `SP.metrics`, `SP.glossary` |
| `js/data-quiz.js` | `SP.quiz` (6 preguntas, `passRatio` 0.7) |
| `js/data-levels.js` | `SP.levels` (10 niveles con diálogos y opciones) |
| `js/data-scenes.js` | `SP.scenes` (ambiente por sector), `SP.reactions`, `SP.moods` |
| `js/audio.js` | `SP.audio` — sonidos arcade con WebAudio, sin archivos; silenciar en `localStorage` |
| `js/store.js` | `SP.store` — estado en `localStorage` (`sp_state_v1`) |
| `js/app.js` | Router, pantallas y **motor del juego** (escena de reunión por turnos) |

## Modelo de datos de los niveles (`js/data-levels.js`)

Cada nivel:
```js
{
  id, name, avatar, biz, role,
  segment: 'pyme' | 'empresa',
  startPatience,        // % inicial de la barra de paciencia
  timePerTurn,          // segundos por decisión (~20 PYME, ~14 empresa)
  passRatio,            // 0.7 PYME · 0.8 empresa (niveles 8–10)
  intro, tip,
  turns: [ { who, text, curveball?, close?, options: [ {quality, t, explain} x3 ] } ]
}
```
Reglas invariantes (validadas):
- Cada turno tiene **exactamente 3** opciones: una `best`, una `weak` (tentadora pero floja) y una `bad` (mal reflejo).
- Cada nivel tiene **exactamente 1** turno con `close: true` (el cierre).
- `{name}` en `text` se reemplaza por el nombre del jugador (escapado).
- El motor **aleatoriza** el orden de las opciones en cada turno (sin pistas de posición/longitud).

## Motor del juego (en `js/app.js`)

- **Escena de reunión (1ª persona):** `renderGame` = pantalla de entrada al local (ves tu avatar llegar) → `transitionTo` (fundido a negro) → `startBattle` monta la escena persistente (tú y el cliente sentados a la mesa, ambiente del sector según `SP.scenes[id]`). `loadTurn` escribe el diálogo con máquina de escribir y muestra las opciones; los sprites hacen gestos según la paciencia (`SP.moods`) y reaccionan al responder (`SP.reactions`, partículas, flash, screen-shake). Todo sobre un único `#stage` que NO se re-renderiza por turno.
- Estado del nivel en el objeto `G`. Puntaje: `best` = 100 + `(combo-1)*20`; `weak`/timeout y `bad` = 0 puntos.
- Paciencia (Δ): `best` +9/+11; `weak`/timeout −10/−14; `bad` −20/−26 (empresa penaliza más). Clamp 0–100.
- Timeout de decisión cuenta como respuesta floja (`weak`).
- Nivel aprobado = llegó al cierre **y** `paciencia > 0` **y** `aciertos/total ≥ passRatio`. Paciencia 0 → "el cliente se enfrió".
- Rangos en `rankFor(pct)`; certificado solo con los 10 niveles superados y ≥90%.

## Correr y desplegar

- Local: `npm run dev` (o `python -m http.server`). También abre `index.html` directo.
- Vercel: `vercel --prod`, o importar el repo en el dashboard con Framework Preset **Other** y Build/Output vacíos. `vercel.json` ya está configurado.

## Verificación

`node --check js/*.js` para sintaxis. Los datos y el arranque se pueden validar cargando los `.js` en un contexto `vm` con `window = global` (así el patrón `window.SP = window.SP || {}` expone `SP` como global, tal como en el navegador).

## Contenido / fuente de la verdad

Basado en el brief de negocio + web oficial **https://sinpiloto.co/**. Tiempo de implementación usado: *caso acotado 1–3 semanas; empresas, varias semanas por fases*. **Pendiente antes de publicar:** validar con el equipo la parte de Empresas (RAG, bases de datos, seguridad/cumplimiento). No inventar cifras de negocio.
