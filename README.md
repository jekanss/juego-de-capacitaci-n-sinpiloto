# Academia SinPiloto — Entrenamiento de Ventas 🎮

Experiencia de entrenamiento para el equipo comercial de **SinPiloto** en dos partes:

1. **Aula de Teoría** — qué hacemos, por qué nos destacamos y los conceptos clave (chatbot vs. agente, LLM, RAG, CRM, ERP, API, seguridad, land & expand…) en lenguaje de vendedor, con un ejemplo por concepto.
2. **Simulador de ventas** — 10 niveles, cada uno una reunión con un cliente-personaje con objeciones reales. Eliges 1 de 3 respuestas por turno hasta llegar al cierre.

Sitio **100% estático** (HTML/CSS/JS, sin backend). Guarda progreso, nombre, avatar y mejor puntaje en `localStorage`.

## Flujo

```
Home → Aula de Teoría → Mini-quiz (≥70% desbloquea) → Bienvenida (nombre + avatar) → Simulador (10 niveles) → Certificación
```

- **Aula:** 18 lecciones + rutas de escalamiento por sector + glosario.
- **Mini-quiz:** 6 preguntas con explicación; se aprueba con **≥70%**.
- **Simulador:** barra de *paciencia del cliente*, combos, temporizador por decisión (~20s PYMEs, ~14s Empresas), puntaje + rango. Niveles de empresa (8–10) exigen **≥80%** de respuestas óptimas.
- **Rangos:** <40% Aprendiz · 40–69% Comercial Junior · 70–89% Comercial Senior · 90–100% 🏆 Máster en Ventas SinPiloto (Certificado, con el nombre del jugador).

## Correr en local

No requiere build. Necesitas servirlo por HTTP (o abrir `index.html` directamente; usa scripts clásicos, no módulos, así que también funciona por `file://`).

```bash
npm run dev      # abre un servidor estático con "npx serve"
# o cualquiera de estos:
python -m http.server 5173
npx serve .
```

Luego abre `http://localhost:5173` (o el puerto que indique).

## Desplegar en Vercel

Es un sitio estático sin framework: Vercel lo sirve tal cual.

### Opción A — Vercel CLI

```bash
npm i -g vercel
vercel          # despliegue de preview (sigue las preguntas; acepta los valores por defecto)
vercel --prod   # despliegue a producción
```

Cuando pregunte por configuración, deja todo por defecto:
- **Framework Preset:** `Other`
- **Build Command:** *(vacío)*
- **Output Directory:** *(vacío / raíz `.`)*
- **Install Command:** *(vacío)*

### Opción B — Git + Dashboard de Vercel

1. Sube esta carpeta a un repositorio (GitHub/GitLab/Bitbucket).
2. En [vercel.com](https://vercel.com) → **Add New… → Project** → importa el repo.
3. Framework Preset: **Other**. Deja Build/Output vacíos. **Deploy**.

`vercel.json` ya incluye `cleanUrls` y cabeceras de seguridad básicas. No hay variables de entorno ni backend.

## Estructura

```
index.html            Shell + carga de scripts
vercel.json           Config de despliegue estático
css/styles.css        Design system (paleta de marca, UI arcade, responsive)
js/
  data-theory.js      Teoría base, 18 lecciones, rutas por sector, glosario
  data-quiz.js        Mini-quiz de comprensión
  data-levels.js      Los 10 niveles del simulador (diálogos y opciones)
  audio.js            Sonidos arcade sintetizados (WebAudio, con silenciar)
  store.js            Persistencia en localStorage
  app.js              Router + pantallas + motor del juego
```

## Personalizar contenido

- **Teoría:** edita `js/data-theory.js`.
- **Quiz:** edita `js/data-quiz.js` (`ok: true` marca la correcta; el orden se aleatoriza solo).
- **Niveles/diálogos:** edita `js/data-levels.js`. Cada turno tiene 3 opciones con `quality`: `best` (óptima), `weak` (tentadora pero floja) y `bad` (mala). El motor **aleatoriza** el orden. Usa `{name}` para el nombre del jugador y `curveball: true` para objeción sorpresa.

## Marca

Paleta: Violeta `#7C3AED` · Glow `#C4B5FD` · Espacio `#07060B` · Tinta `#16111F` · Blanco `#FFFFFF`. Tipografía **Inter** (cuerpo) y **Poppins** (wordmark/acentos), cargadas desde Google Fonts.

## Fuente de la información

Contenido construido a partir del brief de negocio y de la web oficial **https://sinpiloto.co/** (servicios, sectores y tiempo real de implementación: *un caso acotado suele quedar activo en 1 a 3 semanas; empresas, varias semanas por fases*).

> ⚠️ **Antes de publicar:** conviene revisar con el equipo la exactitud de la parte de **Empresas** (RAG, bases de datos, seguridad/cumplimiento) para asegurar que el mensaje coincide con lo que se ofrece hoy.
