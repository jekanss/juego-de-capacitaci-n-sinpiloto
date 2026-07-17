/* ============================================================
   Academia SinPiloto — Controlador principal (router + pantallas + motor de juego)
   Flujo: Home → Aula → Mini-quiz (≥70%) → Bienvenida → Simulador (10) → Certificación
   ============================================================ */
(function () {
  const app = document.getElementById('app');
  const S = SP.store, A = SP.audio;

  // Isotipo oficial de SinPiloto (arco punteado + aguja + punto violeta)
  const LOGO_SVG = `<span class="logo-ico"><svg viewBox="0 0 96 86" width="30" height="27" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="spgrad" x1="40" y1="8" x2="60" y2="78" gradientUnits="userSpaceOnUse">
      <stop stop-color="#A98BFF"/><stop offset="1" stop-color="#6D28D9"/></linearGradient></defs>
    <path d="M13 63 A35 35 0 1 1 66 19" stroke="#8B5CF6" stroke-width="4.2" stroke-linecap="round" stroke-dasharray="1.6 7"/>
    <circle cx="69" cy="17" r="5" fill="#8B5CF6"/>
    <polygon points="47,7 47,80 35,69" fill="#ECE7FE"/>
    <polygon points="47,7 47,80 59,69" fill="url(#spgrad)"/>
    <polygon points="35,69 47,80 59,69 47,86" fill="#4B3A73"/>
  </svg></span>`;

  let route = 'home';
  let ctx = {};

  /* ---------- utilidades ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function fill(txt) { // reemplaza {name}
    const name = S.get().player.name || 'crack';
    return String(txt).replace(/\{name\}/g, esc(name));
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function playerAvatar() {
    const g = S.get().player.gender;
    return g === 'm' ? '👩‍💼' : g === 'h' ? '👨‍💼' : '🧑‍💼';
  }
  function go(r, data) {
    if (SP.pixel) SP.pixel.unmount();
    route = r; ctx = data || {};
    A.unlock();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }
  // atajo para bindear clicks
  function bind(sel, ev, fn) {
    app.querySelectorAll(sel).forEach(el => el.addEventListener(ev, fn));
  }

  function brand() {
    return `<div class="brand">
      ${LOGO_SVG}
      <div class="name wordmark">sinpiloto<span class="wm-dot">.</span><span class="wm-sub">Academia</span></div>
    </div>`;
  }

  /* ============================================================
     HOME
     ============================================================ */
  function renderHome() {
    const st = S.get();
    const steps = [
      { k: 'Aula', done: st.theorySeen.length >= SP.lessons.length },
      { k: 'Quiz', done: st.quizPassed },
      { k: 'Perfil', done: !!st.player.name },
      { k: 'Simulador', done: S.allLevelsDone() },
    ];
    const hasProgress = st.player.name || st.theorySeen.length || st.quizPassed;
    const greet = st.player.name ? `¡Hola de nuevo, ${esc(st.player.name)}! ${playerAvatar()}` : '';

    app.innerHTML = `
      ${brand()}
      <div class="hero fade-in">
        <span class="pill">Entrenamiento de ventas</span>
        <h1>Conviértete en un <span class="accent">Máster en Ventas</span> de SinPiloto</h1>
        <p class="lede">${greet ? greet + '<br>' : ''}Primero aprendes qué hacemos y los conceptos clave. Luego pasas un mini-quiz y entras al <b>simulador de conversaciones</b> con 10 clientes reales.</p>

        <div class="home-progress">
          ${steps.map(s => `<span class="dot ${s.done ? 'done' : ''}"><span class="bead"></span>${s.k}</span>`).join('')}
        </div>

        <div class="hero-cards">
          <div class="mini">
            <div class="num">1</div>
            <h4>Aula de Teoría</h4>
            <p>Qué hacemos, por qué nos destacamos y los conceptos clave en lenguaje de vendedor.</p>
          </div>
          <div class="mini">
            <div class="num">2</div>
            <h4>Simulador</h4>
            <p>10 reuniones con clientes: elige la mejor respuesta, cierra el siguiente paso y sube tu rango.</p>
          </div>
        </div>

        <div class="stack">
          <button class="btn" id="start">${hasProgress ? 'Continuar entrenamiento' : 'Empezar por el Aula'} →</button>
          ${st.quizPassed && st.player.name ? `<button class="btn secondary" id="toGame">Ir directo al Simulador 🎮</button>` : ''}
          ${hasProgress ? `<button class="btn ghost" id="reset">Reiniciar mi progreso</button>` : ''}
        </div>
      </div>`;

    bind('#start', 'click', () => go('theory', { page: 0 }));
    bind('#toGame', 'click', () => go('levelmap'));
    bind('#reset', 'click', () => {
      if (confirm('¿Seguro que quieres borrar todo tu progreso, nombre y puntaje?')) { S.reset(); go('home'); }
    });
  }

  /* ============================================================
     AULA DE TEORÍA (pager: intro + 18 lecciones + rutas + glosario)
     ============================================================ */
  function theoryPages() {
    return 1 + SP.lessons.length + 3; // intro + lessons + routes + metrics + glossary
  }
  function renderTheory() {
    const total = theoryPages();
    let page = Math.max(0, Math.min(ctx.page || 0, total - 1));
    ctx.page = page;

    const introIdx = 0;
    const lessonsStart = 1;
    const lessonsEnd = SP.lessons.length; // page index of last lesson
    const routesIdx = lessonsEnd + 1;
    const metricsIdx = lessonsEnd + 2;
    const glossaryIdx = lessonsEnd + 3;

    let body = '';
    if (page === introIdx) body = theoryIntro();
    else if (page >= lessonsStart && page <= lessonsEnd) body = theoryLesson(SP.lessons[page - 1]);
    else if (page === routesIdx) body = theoryRoutes();
    else if (page === metricsIdx) body = theoryMetrics();
    else body = theoryGlossary();

    const pct = Math.round(((page + 1) / total) * 100);
    const st = S.get();

    app.innerHTML = `
      ${brand()}
      <div class="topbar">
        <button class="btn ghost small back" id="home">← Inicio</button>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <span class="progress-label">${page + 1}/${total}</span>
      </div>

      <div class="lesson-nav">
        ${SP.lessons.map((l, i) => {
          const p = i + 1;
          const cls = p === page ? 'active' : (st.theorySeen.includes(l.n) ? 'seen' : '');
          return `<button class="${cls}" data-page="${p}" title="${esc(l.title)}">${l.n}</button>`;
        }).join('')}
        <button class="${page === routesIdx ? 'active' : ''}" data-page="${routesIdx}" title="Rutas por sector" style="width:auto;padding:0 10px">Rutas</button>
        <button class="${page === metricsIdx ? 'active' : ''}" data-page="${metricsIdx}" title="Cifras que venden" style="width:auto;padding:0 10px">Cifras</button>
        <button class="${page === glossaryIdx ? 'active' : ''}" data-page="${glossaryIdx}" title="Glosario" style="width:auto;padding:0 10px">Glosario</button>
      </div>

      <div class="card fade-in">${body}</div>

      <div class="lesson-footer">
        <button class="btn secondary" id="prev" ${page === 0 ? 'disabled' : ''}>← Anterior</button>
        ${page < total - 1
          ? `<button class="btn" id="next">Siguiente →</button>`
          : `<button class="btn" id="toQuiz">Ir al mini-quiz →</button>`}
      </div>
      <div class="stack" style="margin-top:12px">
        <button class="btn ghost small" id="quizAny" style="width:auto;margin:0 auto">Saltar al mini-quiz</button>
      </div>`;

    // marca lección vista
    if (page >= lessonsStart && page <= lessonsEnd) S.markLessonSeen(SP.lessons[page - 1].n);

    bind('#home', 'click', () => go('home'));
    bind('.lesson-nav button', 'click', (e) => { A.click(); go('theory', { page: +e.currentTarget.dataset.page }); });
    bind('#prev', 'click', () => { A.click(); go('theory', { page: page - 1 }); });
    bind('#next', 'click', () => { A.click(); go('theory', { page: page + 1 }); });
    bind('#toQuiz', 'click', () => go('quiz'));
    bind('#quizAny', 'click', () => go('quiz'));
    // tabs de sector en la página de rutas
    bind('.sector-tabs button', 'click', (e) => {
      ctx.sector = e.currentTarget.dataset.seg;
      renderTheory();
    });
  }

  function theoryIntro() {
    const i = SP.intro;
    return `
      <span class="eyebrow">Teoría base</span>
      <h2>${esc(i.title)}</h2>
      <div class="block frase"><span class="body">${esc(i.tagline)}</span></div>
      <div class="stack" style="margin-top:16px">
        ${i.blocks.map(b => `
          <div class="block">
            <span class="tag">${esc(b.t)}</span>
            <span class="body">${b.b}</span>
          </div>`).join('')}
      </div>
      <div class="block frase" style="margin-top:16px"><span class="body">${esc(i.frase)}</span></div>
      <p class="muted" style="margin-top:12px">📊 Dato: ${esc(i.dato)}</p>`;
  }

  function theoryLesson(l) {
    let extra = '';
    if (l.steps) {
      extra += `<div class="steps">${l.steps.map((s, idx) => `
        <div class="step"><div class="n">${idx + 1}</div><div class="t"><b>${esc(s[0])}:</b> ${esc(s[1])}</div></div>`).join('')}</div>`;
    }
    if (l.route) {
      extra += `<div class="route"><div class="flow">${l.route.map((n, idx) =>
        `${idx ? '<span class="arrow">→</span>' : ''}<span class="node">${esc(n)}</span>`).join('')}</div></div>`;
    }
    if (l.qa) {
      extra += `<div class="glossary" style="margin-top:12px">${l.qa.map(q =>
        `<div class="g"><b>${esc(q[0])}</b><br><span>${esc(q[1])}</span></div>`).join('')}</div>`;
    }
    return `
      <div class="lesson">
        <div class="kicker"><span class="idx">Lección ${l.n}</span><span class="eyebrow">${esc(l.tag)}</span></div>
        <h2>${esc(l.title)}</h2>
        <p class="def">${l.def}</p>
        ${l.fig ? `<figure class="lesson-figure">${l.fig}${l.figcap ? `<figcaption>${l.figcap}</figcaption>` : ''}</figure>` : ''}
        ${extra}
        ${l.ejemplo ? `<div class="block ejemplo"><span class="tag">Ejemplo / analogía</span><span class="body">${l.ejemplo}</span></div>` : ''}
        ${l.frase ? `<div class="block frase"><span class="body">“${l.frase}”</span></div>` : ''}
        ${l.vender ? `<div class="block"><span class="tag">Cómo lo usas al vender</span><span class="body">${l.vender}</span></div>` : ''}
      </div>`;
  }

  function theoryRoutes() {
    const seg = ctx.sector || 'pyme';
    const list = SP.routes[seg];
    return `
      <span class="eyebrow">Land &amp; expand</span>
      <h2>Rutas de escalamiento por sector</h2>
      <p>${esc(SP.routesLesson)}</p>
      <div class="sector-tabs">
        <button class="${seg === 'pyme' ? 'active' : ''}" data-seg="pyme">PYMEs</button>
        <button class="${seg === 'empresa' ? 'active' : ''}" data-seg="empresa">Empresas</button>
      </div>
      ${list.map(r => `
        <div class="route">
          <h4>${esc(r.s)}</h4>
          <div class="flow">${r.flow.map((n, idx) =>
            `${idx ? '<span class="arrow">→</span>' : ''}<span class="node">${esc(n)}</span>`).join('')}</div>
        </div>`).join('')}
      <div class="block frase" style="margin-top:16px"><span class="body">El bot es la ENTRADA. Escucha el siguiente dolor y pinta la ruta.</span></div>`;
  }

  function theoryMetrics() {
    const m = SP.metrics;
    return `
      <span class="eyebrow">Munición de venta</span>
      <h2>Cifras que venden</h2>
      <p>${esc(m.intro)}</p>
      ${m.groups.map(g => `
        <div class="route">
          <h4>${esc(g.title)}</h4>
          <div class="glossary" style="margin-top:8px">
            ${g.items.map(it => `<div class="g"><b>${esc(it[0])}</b> — <span>${esc(it[1])}</span></div>`).join('')}
          </div>
        </div>`).join('')}
      <div class="route">
        <h4>Frases de bolsillo</h4>
        <div class="stack" style="margin-top:8px">
          ${m.frases.map(f => `<div class="block frase"><span class="body">${esc(f)}</span></div>`).join('')}
        </div>
      </div>
      <p class="muted" style="margin-top:12px">Fuentes: Gartner, MIT, McKinsey, HubSpot, Harvard Business Review/Bain y datos de sinpiloto.co.</p>`;
  }

  function theoryGlossary() {
    return `
      <span class="eyebrow">Repaso rápido</span>
      <h2>Glosario</h2>
      <p>Definiciones de una línea. Tenlas en la punta de la lengua.</p>
      <div class="glossary" style="margin-top:14px">
        ${SP.glossary.map(g => `<div class="g"><b>${esc(g[0])}:</b> <span>${esc(g[1])}</span></div>`).join('')}
      </div>`;
  }

  /* ============================================================
     MINI-QUIZ (≥70% desbloquea el juego)
     ============================================================ */
  function renderQuiz() {
    ctx.i = ctx.i || 0;
    ctx.correct = ctx.correct || 0;
    ctx.order = ctx.order || SP.quiz.questions.map(q => ({ q, opts: shuffle(q.options) }));
    ctx.answered = false;

    if (ctx.i >= ctx.order.length) return renderQuizResult();

    const total = ctx.order.length;
    const { q, opts } = ctx.order[ctx.i];
    const pct = Math.round((ctx.i / total) * 100);

    app.innerHTML = `
      ${brand()}
      <div class="topbar">
        <button class="btn ghost small" id="back">← Aula</button>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <span class="progress-label">Pregunta ${ctx.i + 1}/${total}</span>
      </div>
      <div class="card fade-in quiz-q">
        <span class="eyebrow">Mini-quiz de comprensión</span>
        <h3>${esc(q.q)}</h3>
        <div class="options">
          ${opts.map((o, idx) => `
            <button class="option" data-idx="${idx}">
              <span class="letter">${'ABC'[idx]}</span>
              <span>${esc(o.t)}</span>
            </button>`).join('')}
        </div>
        <div id="explainSlot"></div>
      </div>`;

    bind('#back', 'click', () => go('theory', { page: 0 }));
    bind('.option', 'click', (e) => {
      if (ctx.answered) return;
      ctx.answered = true;
      const idx = +e.currentTarget.dataset.idx;
      const chosen = opts[idx];
      const correctIdx = opts.findIndex(o => o.ok);
      const btns = app.querySelectorAll('.option');
      btns.forEach((b, i) => {
        b.disabled = true;
        if (i === correctIdx) b.classList.add('correct');
        else if (i === idx) b.classList.add('wrong');
        else b.classList.add('dim');
      });
      if (chosen.ok) { ctx.correct++; A.good(); } else { A.bad(); }
      const slot = document.getElementById('explainSlot');
      slot.innerHTML = `<div class="explain ${chosen.ok ? 'ok' : 'err'}">
        <b>${chosen.ok ? '✅ Correcto.' : '❌ No es la mejor.'}</b> ${q.explain}
      </div>
      <div style="margin-top:14px"><button class="btn" id="qnext">${ctx.i + 1 < total ? 'Siguiente →' : 'Ver resultado →'}</button></div>`;
      bind('#qnext', 'click', () => { ctx.i++; ctx.answered = false; renderQuiz(); });
    });
  }

  function renderQuizResult() {
    const total = ctx.order.length;
    const ratio = ctx.correct / total;
    const passed = ratio >= SP.quiz.passRatio;
    S.setQuiz(ratio);

    app.innerHTML = `
      ${brand()}
      <div class="card result fade-in">
        <div class="big">${passed ? '🎓' : '📚'}</div>
        <h2>${passed ? '¡Aprobaste la teoría!' : 'Casi... repasa y vuelve'}</h2>
        <div class="stat-row">
          <div class="s"><div class="v">${ctx.correct}/${total}</div><div class="k">Aciertos</div></div>
          <div class="s"><div class="v">${Math.round(ratio * 100)}%</div><div class="k">Puntaje</div></div>
          <div class="s"><div class="v">70%</div><div class="k">Necesario</div></div>
        </div>
        <p>${passed
          ? 'Ya entiendes qué vendemos y por qué nos destacamos. ¡Es hora de entrar al simulador!'
          : 'Necesitas al menos 70%. Vuelve al aula, repasa los conceptos clave y reintenta. ¡Tú puedes!'}</p>
        <div class="stack" style="margin-top:18px">
          ${passed
            ? `<button class="btn" id="toWelcome">Continuar al simulador →</button>`
            : `<button class="btn" id="review">Volver al Aula a repasar</button>
               <button class="btn secondary" id="retry">Reintentar quiz</button>`}
        </div>
      </div>`;

    if (passed) A.win(); else A.fail();
    bind('#toWelcome', 'click', () => go(S.get().player.name ? 'levelmap' : 'welcome'));
    bind('#review', 'click', () => go('theory', { page: 0 }));
    bind('#retry', 'click', () => go('quiz'));
  }

  /* ============================================================
     BIENVENIDA (nombre + avatar)
     ============================================================ */
  function renderWelcome() {
    const st = S.get();
    ctx.gender = ctx.gender || st.player.gender || '';
    app.innerHTML = `
      ${brand()}
      <div class="card fade-in">
        <span class="eyebrow">Antes de empezar</span>
        <h2>Crea tu perfil de comercial</h2>
        <p>Los clientes te saludarán por tu nombre y tu avatar te representará en cada reunión.</p>
        <div class="field">
          <label for="pname">¿Cómo te llamas?</label>
          <input id="pname" type="text" maxlength="24" placeholder="Tu nombre" value="${esc(st.player.name)}" autocomplete="off" />
        </div>
        <div class="field">
          <label>Elige tu avatar</label>
          <div class="avatar-pick">
            <div class="avatar-opt ${ctx.gender === 'h' ? 'active' : ''}" data-g="h">
              <div class="face">👨‍💼</div><div class="lbl">Hombre</div>
            </div>
            <div class="avatar-opt ${ctx.gender === 'm' ? 'active' : ''}" data-g="m">
              <div class="face">👩‍💼</div><div class="lbl">Mujer</div>
            </div>
          </div>
        </div>
        <div class="stack" style="margin-top:22px">
          <button class="btn" id="startGame" disabled>¡Empezar! 🎮</button>
        </div>
      </div>`;

    const input = document.getElementById('pname');
    const btn = document.getElementById('startGame');
    function refresh() {
      btn.disabled = !(input.value.trim() && ctx.gender);
    }
    input.addEventListener('input', refresh);
    bind('.avatar-opt', 'click', (e) => {
      ctx.gender = e.currentTarget.dataset.g;
      A.click();
      app.querySelectorAll('.avatar-opt').forEach(o => o.classList.toggle('active', o.dataset.g === ctx.gender));
      refresh();
    });
    refresh();
    btn.addEventListener('click', () => {
      S.setPlayer(input.value.trim(), ctx.gender);
      A.win();
      go('levelmap');
    });
  }

  /* ============================================================
     MAPA DE NIVELES
     ============================================================ */
  function renderLevelMap() {
    const st = S.get();
    if (!st.player.name) return go('welcome');

    app.innerHTML = `
      ${brand()}
      <div class="topbar">
        <button class="btn ghost small" id="home">← Inicio</button>
        <span class="progress-label" style="margin-left:auto">${playerAvatar()} ${esc(st.player.name)} · ${st.totalScore} pts · Mejor: ${st.bestTotalScore}</span>
      </div>
      <div class="card fade-in">
        <span class="eyebrow">El simulador</span>
        <h2>Elige tu reunión</h2>
        <p>Cada nivel es un cliente distinto con sus propias objeciones. Cierra el siguiente paso sin que se enfríe. Desbloqueas el siguiente al aprobar el actual.</p>
        <div class="level-map">
          ${SP.levels.map(l => {
            const done = st.levelsDone[l.id];
            const unlocked = S.isLevelUnlocked(l.id);
            const badge = done && done.passed ? '✅' : (!unlocked ? '🔒' : '');
            return `<div class="level-card ${!unlocked ? 'locked' : ''} ${done && done.passed ? 'done' : ''}" data-id="${l.id}" ${!unlocked ? 'aria-disabled="true"' : ''}>
              ${badge ? `<span class="lc-badge">${badge}</span>` : ''}
              <div class="lc-face">${l.avatar}</div>
              <div class="lc-n">Nivel ${l.id}</div>
              <div class="lc-name">${esc(l.name)}</div>
              <div class="lc-biz">${esc(l.role)}</div>
              <span class="lc-seg ${l.segment}">${l.segment === 'empresa' ? 'Empresa' : 'PYME'}</span>
              ${done ? `<div class="lc-biz" style="margin-top:6px">Mejor: ${done.score} pts</div>` : ''}
            </div>`;
          }).join('')}
        </div>
        ${S.allLevelsDone() ? `<div class="stack" style="margin-top:18px"><button class="btn" id="cert">Ver mi certificación 🏆</button></div>` : ''}
      </div>`;

    bind('#home', 'click', () => go('home'));
    bind('#cert', 'click', () => go('final'));
    bind('.level-card', 'click', (e) => {
      const id = +e.currentTarget.dataset.id;
      if (!S.isLevelUnlocked(id)) { A.bad(); return; }
      go('game', { levelId: id });
    });
  }

  /* ============================================================
     SIMULADOR — MOTOR DE JUEGO
     ============================================================ */
  const G = {}; // estado del nivel en curso

  function sceneVars(scene) {
    return `--accent:${scene.accent};--wall:${scene.wall};--floor:${scene.floor};--table:${scene.table};`;
  }
  function propsHTML(scene) {
    return scene.props.map(p => `<span class="prop" style="left:${p.x};top:${p.y};font-size:${p.s}">${p.e}</span>`).join('');
  }

  // Transición fundido a negro entre escenas
  function transitionTo(cb) {
    let ov = document.getElementById('toBlack');
    if (!ov) { ov = document.createElement('div'); ov.id = 'toBlack'; document.body.appendChild(ov); }
    ov.classList.add('on');
    setTimeout(() => { cb(); requestAnimationFrame(() => ov.classList.remove('on')); }, 330);
  }

  // Pantalla de ENTRADA al local: ves tu personaje llegar
  function renderGame() {
    const level = SP.levels[ctx.levelId - 1];
    const scene = SP.scenes[level.id];
    G.level = level; G.scene = scene;
    G.turn = 0; G.patience = level.startPatience; G.score = 0; G.combo = 0; G.correct = 0;
    G.total = level.turns.length; G.answered = false; G.timer = null;

    app.innerHTML = `
      ${brand()}
      <div class="scene enter-card">
        <div class="hud">
          <span class="h-lvl">NIVEL ${level.id}</span>
          <span class="font-pixel" style="font-size:.5rem;color:var(--texto-3);margin-left:auto">${esc(scene.sector).toUpperCase()}</span>
        </div>
        <div class="stage enter-stage" style="${sceneVars(scene)}">
          ${propsHTML(scene)}
          <div class="floor-line"></div>
          <div class="enter-door">🚪</div>
          <div class="walk-in">${playerAvatar()}</div>
        </div>
        <h2 class="font-pixel" style="font-size:.95rem;margin-top:4px">${esc(level.name)}</h2>
        <p style="color:var(--glow);font-weight:600">${esc(level.role)} — ${esc(level.biz)}</p>
        <div class="speech coach" style="text-align:left;min-height:auto">
          <span class="s-name">LA REUNIÓN</span>
          <span class="s-text" style="font-size:1.12rem">${esc(scene.enter)} ${esc(level.intro)}</span>
        </div>
        <div class="stat-row">
          <div class="s"><div class="v">${level.startPatience}%</div><div class="k">Paciencia</div></div>
          <div class="s"><div class="v">${level.timePerTurn}s</div><div class="k">Por turno</div></div>
          <div class="s"><div class="v">${Math.round(level.passRatio * 100)}%</div><div class="k">Para pasar</div></div>
        </div>
        <div class="tip"><span class="tag">💡 Tip antes de entrar</span>${esc(level.tip)}</div>
        <div class="stack" style="margin-top:16px">
          <button class="btn" id="begin">▶ Sentarte con ${esc(level.name)}</button>
          <button class="btn ghost small" id="back" style="width:auto;margin:0 auto">← Volver al mapa</button>
        </div>
      </div>`;
    bind('#back', 'click', () => { stopTimer(); go('levelmap'); });
    bind('#begin', 'click', () => { A.click(); transitionTo(startBattle); });
  }

  // Escena de reunión: tú y el cliente sentados a la mesa
  function startBattle() {
    const level = G.level, scene = G.scene;
    app.innerHTML = `
      ${brand()}
      <div class="scene">
        <div class="hud">
          <span class="h-lvl">NIVEL ${level.id}</span>
          <span class="h-score">SCORE <b id="scoreVal">00000</b></span>
          <span class="h-combo" id="comboTag">COMBO x0</span>
        </div>
        <div class="stage stage-px" id="stage">
          <canvas id="pxCanvas" class="px-canvas"></canvas>
          <div class="plate">
            <div class="p-name"><span>${esc(level.name)}</span><span class="p-mood" id="pMood">🙂</span></div>
            <div class="p-role">${esc(scene.sector)}</div>
            <div class="hpbar" id="hpBar"><div class="hp-fill" id="hpFill" style="width:${G.patience}%"></div></div>
            <div class="p-pat"><span>PACIENCIA</span><span id="patNum">${G.patience}%</span></div>
          </div>
        </div>
        <div class="timerbar"><div class="t-fill" id="timerBar"></div></div>
        <div class="speech" id="speech">
          <span class="s-name" id="sName">${esc(level.name).toUpperCase()}</span>
          <span class="s-text" id="sText"></span>
        </div>
        <div id="belowSpeech"></div>
      </div>`;

    SP.pixel.mount(document.getElementById('pxCanvas'), level.id);
    document.getElementById('speech').addEventListener('click', skipTypewriter);
    loadTurn();
  }

  /* ---- Cargar un turno (diálogo del cliente + opciones) ---- */
  function loadTurn() {
    const level = G.level, turn = level.turns[G.turn];
    G.answered = false;
    G.optOrder = shuffle(turn.options);
    applyMood();
    turnGesture();

    const sName = document.getElementById('sName');
    sName.textContent = esc(level.name).toUpperCase() + (turn.close ? '  · CIERRE' : '');
    const speech = document.getElementById('speech');
    speech.className = 'speech';
    document.getElementById('belowSpeech').innerHTML = '';
    if (turn.curveball) showCurve();

    typewriter(document.getElementById('sText'), fill(turn.text), showChoices);
  }

  /* ---- Máquina de escribir estilo consola ---- */
  function clearTw() { if (G.tw && G.tw.timer) { clearInterval(G.tw.timer); G.tw.timer = null; } }
  function typewriter(el, text, cb) {
    clearTw();
    G.tw = { el, text, i: 0, cb, done: false, timer: null };
    el.textContent = '';
    let blip = 0;
    G.tw.timer = setInterval(() => {
      G.tw.i++;
      el.textContent = text.slice(0, G.tw.i) + (G.tw.i < text.length ? '▏' : '');
      if ((blip++ % 2) === 0) A.blip();
      if (G.tw.i >= text.length) {
        clearInterval(G.tw.timer); G.tw.timer = null; G.tw.done = true;
        el.innerHTML = esc(text) + '<span class="caret">▌</span>';
        const cb2 = G.tw.cb; G.tw.cb = null; if (cb2) cb2();
      }
    }, 16);
  }
  function skipTypewriter() {
    if (G.tw && !G.tw.done && G.tw.timer) {
      clearInterval(G.tw.timer); G.tw.timer = null; G.tw.done = true;
      G.tw.el.innerHTML = esc(G.tw.text) + '<span class="caret">▌</span>';
      const cb = G.tw.cb; G.tw.cb = null; if (cb) cb();
    }
  }

  function showChoices() {
    const below = document.getElementById('belowSpeech');
    below.innerHTML = `<div class="choices">${G.optOrder.map((o, idx) => `
      <button class="choice" data-idx="${idx}"><span class="sel">▶</span><span>${esc(o.t)}</span></button>`).join('')}</div>`;
    bind('.choice', 'click', (e) => answer(+e.currentTarget.dataset.idx));
    startTimer(G.level.timePerTurn);
  }

  /* ---- Estado de ánimo y gestos ---- */
  function moodObj() { return SP.moods.find(x => G.patience >= x.min) || SP.moods[SP.moods.length - 1]; }
  function applyMood() {
    const m = moodObj();
    if (SP.pixel) SP.pixel.setMood(m.key);
    const pm = document.getElementById('pMood'); if (pm) pm.textContent = m.icon;
    const hp = document.getElementById('hpBar'); if (hp) hp.className = 'hpbar' + (G.patience <= 30 ? ' low' : G.patience <= 55 ? ' mid' : '');
  }
  function pulse(el, cls) {
    if (!el) return;
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    el.addEventListener('animationend', function h() { el.classList.remove(cls); el.removeEventListener('animationend', h); });
  }
  function turnGesture() { /* la escena en canvas anima el idle/gestos según el ánimo */ }
  function showCurve() {
    const st = document.getElementById('stage'); if (!st) return;
    const b = document.createElement('div'); b.className = 'curve-badge'; b.textContent = '! OBJECIÓN';
    st.appendChild(b); setTimeout(() => b.remove(), 2200);
  }
  function reaction(set) {
    const el = document.getElementById('reaction'); if (!el) return;
    const arr = SP.reactions[set]; el.textContent = arr[Math.floor(Math.random() * arr.length)];
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
  }
  function particles(kind) {
    const stage = document.getElementById('stage'); if (!stage || !stage.animate && !document.createElement('span').animate) {}
    if (!stage) return;
    const set = kind === 'good' ? ['✨', '💜', '⭐', '🌟'] : ['💢', '💥', '💦', '⚡'];
    const r = stage.getBoundingClientRect();
    const cx = r.width * 0.78, cy = r.height * 0.4;
    for (let i = 0; i < 8; i++) {
      const p = document.createElement('span'); p.className = 'particle';
      p.textContent = set[i % set.length];
      p.style.left = cx + 'px'; p.style.top = cy + 'px';
      const ang = Math.random() * Math.PI * 2, dist = 40 + Math.random() * 75;
      const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist - 18;
      stage.appendChild(p);
      if (p.animate) p.animate([{ transform: 'translate(0,0) scale(.6)', opacity: 1 }, { transform: `translate(${dx}px,${dy}px) scale(1.1)`, opacity: 0 }], { duration: 700 + Math.random() * 300, easing: 'ease-out' });
      setTimeout(() => p.remove(), 1050);
    }
  }
  function flash(kind) {
    const f = document.getElementById('flash'); if (!f) return;
    f.className = 'flash'; void f.offsetWidth; f.className = 'flash ' + (kind === 'good' ? 'green' : 'red');
  }
  function scoreFloat(pts, dPat, quality) {
    const stage = document.getElementById('stage'); if (!stage) return;
    const el = document.createElement('span'); el.className = 'particle font-pixel';
    el.style.fontSize = '.85rem'; el.style.zIndex = '9';
    if (quality === 'best') { el.textContent = '+' + pts; el.style.color = 'var(--ok)'; }
    else { el.textContent = String(dPat); el.style.color = 'var(--mal)'; }
    const r = stage.getBoundingClientRect();
    el.style.left = (r.width * 0.70) + 'px'; el.style.top = (r.height * 0.33) + 'px';
    stage.appendChild(el);
    if (el.animate) el.animate([{ transform: 'translateY(0)', opacity: 0 }, { transform: 'translateY(-8px)', opacity: 1, offset: .2 }, { transform: 'translateY(-48px)', opacity: 0 }], { duration: 1000, easing: 'ease-out' });
    setTimeout(() => el.remove(), 1050);
  }

  /* ---- Temporizador ---- */
  function stopTimer() { if (G.timer) { clearInterval(G.timer); G.timer = null; } }
  function startTimer(seconds) {
    stopTimer();
    const bar = document.getElementById('timerBar');
    const totalMs = seconds * 1000;
    const start = Date.now();
    let lastTick = seconds;
    G.timer = setInterval(() => {
      const remain = Math.max(0, totalMs - (Date.now() - start));
      const pct = (remain / totalMs) * 100;
      if (bar) { bar.style.width = pct + '%'; bar.className = 't-fill' + (pct < 25 ? ' danger' : pct < 50 ? ' warn' : ''); }
      const secLeft = Math.ceil(remain / 1000);
      if (secLeft !== lastTick && secLeft <= 5 && secLeft > 0) { A.tick(); lastTick = secLeft; }
      if (remain <= 0) { stopTimer(); timeout(); }
    }, 100);
  }
  function timeout() { if (!G.answered) resolve(null, true); }
  function answer(idx) { if (!G.answered) resolve(idx, false); }

  /* ---- Resolver respuesta ---- */
  function resolve(idx, isTimeout) {
    if (G.answered) return;
    G.answered = true;
    stopTimer(); skipTypewriter();

    const level = G.level, isEmpresa = level.segment === 'empresa';
    const chosen = isTimeout ? null : G.optOrder[idx];
    const quality = isTimeout ? 'timeout' : chosen.quality;
    const bestIdx = G.optOrder.findIndex(o => o.quality === 'best');
    const bestOpt = G.optOrder[bestIdx];

    let pts = 0, dPat = 0;
    if (quality === 'best') {
      G.combo++;
      const bonus = Math.max(0, G.combo - 1) * 20;
      pts = 100 + bonus; dPat = isEmpresa ? 9 : 11; G.correct++; G.score += pts;
      A.good(); if (G.combo >= 2) A.combo(G.combo);
      if (SP.pixel) SP.pixel.react('good');
    } else if (quality === 'weak' || quality === 'timeout') {
      G.combo = 0; dPat = -(isEmpresa ? 14 : 10); A.bad();
      if (SP.pixel) SP.pixel.react('meh');
    } else {
      G.combo = 0; dPat = -(isEmpresa ? 26 : 20); A.bad();
      if (SP.pixel) SP.pixel.react('bad');
    }

    G.patience = Math.max(0, Math.min(100, G.patience + dPat));
    updateScore(); updateHP(); applyMood(); updateCombo();
    scoreFloat(pts, dPat, quality);

    app.querySelectorAll('.choice').forEach((b, i) => {
      b.disabled = true;
      if (i === bestIdx) b.classList.add('correct');
      else if (!isTimeout && i === idx) b.classList.add('wrong');
      else b.classList.add('dim');
    });

    const exp = isTimeout ? bestOpt.explain : chosen.explain;
    const head = quality === 'best' ? '✅ ¡EXCELENTE!'
      : isTimeout ? '⏱️ SE ACABÓ EL TIEMPO'
      : quality === 'weak' ? '⚠️ TENTADORA, PERO NO'
      : '❌ MAL REFLEJO';
    const speech = document.getElementById('speech');
    speech.className = 'speech ' + (quality === 'best' ? 'ok' : 'err');
    document.getElementById('sName').textContent = 'COACH';
    document.getElementById('sText').innerHTML =
      `<b>${head}.</b> ${exp}${quality !== 'best' ? `<br><br><b>La mejor era:</b> “${esc(bestOpt.t)}”` : ''}`;

    const enfriado = G.patience <= 0;
    document.getElementById('belowSpeech').innerHTML =
      `<div class="arcade-actions"><button class="btn" id="cont">${enfriado ? 'Ver resultado' : (G.turn + 1 < G.total ? '▶ Continuar' : '▶ Cerrar la reunión')}</button></div>`;
    bind('#cont', 'click', () => {
      if (G.patience <= 0) return finishLevel(false);
      if (G.turn + 1 >= G.total) return finishLevel(true);
      G.turn++; loadTurn();
    });
  }

  function updateScore() {
    const el = document.getElementById('scoreVal');
    if (el) { el.textContent = String(G.score).padStart(5, '0'); const h = el.parentElement; h.classList.remove('pop'); void h.offsetWidth; h.classList.add('pop'); }
  }
  function updateHP() {
    const f = document.getElementById('hpFill'); if (f) f.style.width = G.patience + '%';
    const n = document.getElementById('patNum'); if (n) n.textContent = G.patience + '%';
  }
  function updateCombo() {
    const c = document.getElementById('comboTag'); if (!c) return;
    c.textContent = 'COMBO x' + G.combo; c.classList.toggle('show', G.combo >= 2);
  }

  /* ---- Fin de nivel ---- */
  function finishLevel(reachedEnd) {
    stopTimer();
    if (SP.pixel) SP.pixel.unmount();
    const level = G.level;
    const ratio = G.correct / G.total;
    const patienceOk = G.patience > 0;
    const passed = reachedEnd && patienceOk && ratio >= level.passRatio;

    const prev = S.get().levelsDone[level.id];
    const bestScore = Math.max(prev ? prev.score : 0, G.score);
    S.recordLevel(level.id, {
      score: passed ? bestScore : (prev ? prev.score : 0),
      correct: G.correct, total: G.total, passed: passed || (prev && prev.passed),
    });

    transitionTo(() => renderResult({ passed, patienceOk, ratio }));
  }

  function renderResult(r) {
    const level = G.level;
    if (r.passed) A.win(); else A.fail();

    let title, sub, emoji;
    if (r.passed) {
      emoji = level.avatar; title = `¡Cerraste con ${esc(level.name)}! 🎉`;
      sub = 'Mantuviste viva la conversación y llevaste al cliente al diagnóstico. Así se vende la forma SinPiloto.';
    } else if (!r.patienceOk) {
      emoji = '🥶'; title = 'El cliente se enfrió';
      sub = `${esc(level.name)} perdió la paciencia. Recuerda: entiende antes de cotizar, nunca sueltes precio al aire y potencia (no reemplaces). ¡Reintenta!`;
    } else {
      emoji = '😐'; title = 'Llegaste al final, pero faltó puntería';
      sub = `Necesitas ${Math.round(level.passRatio * 100)}% de respuestas óptimas para aprobar este nivel. Repasa las objeciones y vuelve a intentarlo.`;
    }
    const isLast = level.id === SP.levels.length;

    app.innerHTML = `
      ${brand()}
      <div class="card result scene">
        <div class="verdict-emoji">${emoji}</div>
        <h2 class="font-pixel" style="font-size:.95rem;margin-top:6px">${title}</h2>
        <p>${sub}</p>
        <div class="stat-row">
          <div class="s"><div class="v">${G.score}</div><div class="k">Puntaje</div></div>
          <div class="s"><div class="v">${G.correct}/${G.total}</div><div class="k">Óptimas</div></div>
          <div class="s"><div class="v">${Math.round(r.ratio * 100)}%</div><div class="k">Aciertos</div></div>
          <div class="s"><div class="v">${G.patience}%</div><div class="k">Paciencia</div></div>
        </div>
        <div class="tip"><span class="tag">💡 Para llevar</span>${esc(level.tip)}</div>
        <div class="stack" style="margin-top:18px">
          ${r.passed
            ? (isLast
                ? `<button class="btn" id="cert">¡Terminaste! Ver certificación 🏆</button>`
                : `<button class="btn" id="nextLvl">Siguiente cliente → (Nivel ${level.id + 1})</button>
                   <button class="btn secondary" id="map">Volver al mapa</button>`)
            : `<button class="btn" id="retry">Reintentar nivel</button>
               <button class="btn secondary" id="map">Volver al mapa</button>
               <button class="btn ghost small" id="review" style="width:auto;margin:0 auto">Repasar en el Aula</button>`}
        </div>
      </div>`;

    bind('#nextLvl', 'click', () => go('game', { levelId: level.id + 1 }));
    bind('#retry', 'click', () => go('game', { levelId: level.id }));
    bind('#map', 'click', () => go('levelmap'));
    bind('#cert', 'click', () => go('final'));
    bind('#review', 'click', () => go('theory', { page: 0 }));
  }

  /* ============================================================
     CERTIFICACIÓN FINAL
     ============================================================ */
  function rankFor(pct) {
    if (pct >= 90) return { emoji: '🏆', name: 'Máster en Ventas SinPiloto', cert: true };
    if (pct >= 70) return { emoji: '⭐', name: 'Comercial Senior', cert: false };
    if (pct >= 40) return { emoji: '📈', name: 'Comercial Junior', cert: false };
    return { emoji: '📚', name: 'Aprendiz (repasa la Academia)', cert: false };
  }

  function renderFinal() {
    const st = S.get();
    // puntaje máximo teórico: sumar el mejor escenario por nivel (100 + combos)
    let maxScore = 0;
    SP.levels.forEach(l => {
      let s = 0; for (let t = 0; t < l.turns.length; t++) s += 100 + t * 20; // combo perfecto
      maxScore += s;
    });
    const total = st.totalScore;
    const pct = Math.max(0, Math.min(100, Math.round((total / maxScore) * 100)));
    const rank = rankFor(pct);
    const done = SP.levels.filter(l => st.levelsDone[l.id] && st.levelsDone[l.id].passed).length;
    const allDone = done === SP.levels.length;
    const today = new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' });

    app.innerHTML = `
      ${brand()}
      <div class="topbar">
        <button class="btn ghost small" id="map">← Mapa</button>
        <span class="progress-label" style="margin-left:auto">Niveles superados: ${done}/${SP.levels.length}</span>
      </div>

      ${rank.cert && allDone ? `
      <div class="cert fade-in">
        <div class="seal">🏆</div>
        <div class="rank-line wordmark">Certificado de Maestría en Ventas</div>
        <div class="to">Se otorga a</div>
        <div class="player">${esc(st.player.name)} ${playerAvatar()}</div>
        <div class="rank-line">${rank.emoji} ${esc(rank.name)}</div>
        <p style="margin-top:10px">Por dominar la forma SinPiloto de vender: entender antes de cotizar, defender el valor sin soltar precio al aire, y actuar como un aliado que hace <i>land &amp; expand</i>.</p>
        <div class="foot">
          <div class="sig">SinPiloto · Academia</div>
          <div>${esc(today)}</div>
          <div class="sig">${total} pts · ${pct}%</div>
        </div>
      </div>` : `
      <div class="card result fade-in">
        <div class="badge-rank">
          <div class="rank-emoji">${rank.emoji}</div>
          <div class="rank-name">${esc(rank.name)}</div>
        </div>
        <h2>${allDone ? '¡Completaste el simulador!' : 'Tu progreso hasta ahora'}</h2>
        <div class="stat-row">
          <div class="s"><div class="v">${total}</div><div class="k">Puntaje total</div></div>
          <div class="s"><div class="v">${pct}%</div><div class="k">Rendimiento</div></div>
          <div class="s"><div class="v">${done}/${SP.levels.length}</div><div class="k">Niveles</div></div>
        </div>
        <p>${allDone
          ? 'Superaste los 10 niveles. Para alcanzar el rango <b>Máster en Ventas — Certificado (90%+)</b>, reintenta niveles y encadena respuestas óptimas para subir tu puntaje.'
          : `Para tu certificación, supera los ${SP.levels.length} niveles. Llevas ${done}. ¡Sigue!`}</p>
      </div>`}

      <div class="stack" style="margin-top:16px">
        ${!allDone ? `<button class="btn" id="continue">Continuar el simulador →</button>` : `<button class="btn secondary" id="replay">Reintentar para subir de rango</button>`}
        <button class="btn ghost small" id="home" style="width:auto;margin:0 auto">Volver al inicio</button>
      </div>`;

    if (rank.cert && allDone) A.win();
    bind('#map', 'click', () => go('levelmap'));
    bind('#home', 'click', () => go('home'));
    bind('#continue', 'click', () => go('levelmap'));
    bind('#replay', 'click', () => go('levelmap'));
  }

  /* ============================================================
     ROUTER
     ============================================================ */
  function render() {
    stopTimer();
    switch (route) {
      case 'home': return renderHome();
      case 'theory': return renderTheory();
      case 'quiz': return renderQuiz();
      case 'welcome': return renderWelcome();
      case 'levelmap': return renderLevelMap();
      case 'game': return renderGame();
      case 'final': return renderFinal();
      default: return renderHome();
    }
  }

  /* ---------- botón silenciar ---------- */
  const muteBtn = document.getElementById('muteBtn');
  function syncMute() {
    const m = A.isMuted();
    muteBtn.textContent = m ? '🔇' : '🔊';
    muteBtn.classList.toggle('muted', m);
    muteBtn.setAttribute('aria-label', m ? 'Activar sonido' : 'Silenciar sonido');
  }
  muteBtn.addEventListener('click', () => { A.toggle(); A.unlock(); syncMute(); });
  syncMute();

  /* ---------- init ---------- */
  render();
})();
