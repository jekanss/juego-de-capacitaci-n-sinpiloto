/* ============================================================
   Academia SinPiloto — Motor de PIXEL-ART (canvas)
   Escena de reunión estilo RPG 16-bit: muro de ladrillo, luz cálida
   de una lámpara/fogata, el cliente (sprite pixelado) sentado frente a ti.
   La cara del cliente cambia de expresión según su paciencia y reacciona
   a tus respuestas (feliz / molesto), con partículas y flashes.
   API: SP.pixel.mount(canvas, levelId) · setMood(key) · react(kind) · unmount()
   ============================================================ */
window.SP = window.SP || {};

SP.pixel = (function () {
  const W = 240, H = 138;              // resolución lógica (se escala pixelada)
  let cv, ctx, raf = null, t = 0;
  let cfg = null, pal = null, lid = 3;
  const state = {
    mood: 'ok', expr: null, exprT: 0,
    shake: 0, jump: 0, flash: null, flashT: 0,
    particles: [], blink: 0,
  };

  /* ---------- Paletas por sector (oscuras, de marca) ---------- */
  const PAL = {
    1:  { wall:'#3a2617', wall2:'#2c1c11', line:'#20140b', floor:'#241608', floor2:'#1a1006', glow:'#ffb14d', warm:'#ff7a1a' }, // restaurante
    2:  { wall:'#123640', wall2:'#0d2932', line:'#08202a', floor:'#0c2830', floor2:'#08202a', glow:'#7fe3f0', warm:'#39c0d6' }, // dental
    3:  { wall:'#2a2140', wall2:'#1f1830', line:'#150f24', floor:'#1a1330', floor2:'#120d24', glow:'#c4b5fd', warm:'#7c3aed' }, // inmobiliaria
    4:  { wall:'#3a1c30', wall2:'#2c1424', line:'#1f0e1a', floor:'#240f1e', floor2:'#1a0a16', glow:'#f5a8d0', warm:'#d63a96' }, // spa
    5:  { wall:'#182842', wall2:'#111f34', line:'#0b1624', floor:'#0e1a2e', floor2:'#0a1424', glow:'#8ab6ff', warm:'#3a78d6' }, // retail
    6:  { wall:'#332510', wall2:'#261b0b', line:'#1a1206', floor:'#221808', floor2:'#181005', glow:'#ffcf6b', warm:'#d69636' }, // taller
    7:  { wall:'#332e10', wall2:'#26220b', line:'#1a1706', floor:'#221f08', floor2:'#181505', glow:'#ffe98a', warm:'#d6be36' }, // academia
    8:  { wall:'#221d3a', wall2:'#19152c', line:'#100d1f', floor:'#161232', floor2:'#100c24', glow:'#c4b5fd', warm:'#7c5aed' }, // logística
    9:  { wall:'#1a1d3c', wall2:'#13152c', line:'#0c0e1f', floor:'#101232', floor2:'#0b0c24', glow:'#9aa6ff', warm:'#5a5ad6' }, // finanzas
    10: { wall:'#251f3e', wall2:'#1b1730', line:'#110e22', floor:'#171233', floor2:'#100c24', glow:'#c4b5fd', warm:'#7c3aed' }, // corporativo
  };

  /* ---------- Configuración de cada cliente (colores + accesorios) ---------- */
  const CH = {
    1:  { skin:'#e0a273', hair:'#3a2416', top:'#8a3b2a', accent:'#f2e4c9', acc:['mustache','apron'] },       // Julio, parrillero
    2:  { skin:'#e8b98f', hair:'#4a3320', top:'#eef3f5', accent:'#5fbfd0', acc:['coat','mask'] },             // Dra. Marcela
    3:  { skin:'#d99c6b', hair:'#241812', top:'#26324f', accent:'#c9a24a', acc:['tie'] },                     // Andrés
    4:  { skin:'#eab48c', hair:'#7a3b12', top:'#b84a86', accent:'#f5cfe4', acc:['headband'] },                // Valentina
    5:  { skin:'#e6ac7d', hair:'#1e1410', top:'#2e4a6e', accent:'#8ab6ff', acc:['headset'] },                 // Camilo
    6:  { skin:'#cf9560', hair:'#2a1c10', top:'#5a4020', accent:'#c9782a', acc:['cap','mustache'] },          // Don Fernando
    7:  { skin:'#e3aa7c', hair:'#5a5a5a', top:'#7a6a3a', accent:'#ffe98a', acc:['glasses'] },                 // Profe Lucía
    8:  { skin:'#d99c6b', hair:'#2a2018', top:'#3a3560', accent:'#c4b5fd', acc:['collar'] },                  // Sergio
    9:  { skin:'#e8b98f', hair:'#241814', top:'#2a2d55', accent:'#9aa6ff', acc:['glasses','blazer'] },        // Diana
    10: { skin:'#e0a273', hair:'#3a2a1a', top:'#3d3560', accent:'#c4b5fd', acc:['blazer'] },                  // Marta
  };

  function P(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x | 0, y | 0, w | 0, h | 0); }
  function dither(x, y, w, h, c) { // relleno tramado (checker) para sombras
    ctx.fillStyle = c;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (((i + j) & 1) === 0) ctx.fillRect((x + i) | 0, (y + j) | 0, 1, 1);
  }

  /* ---------- Fondo ambientado por sector ---------- */
  const WALL = { 1:'wood', 2:'clinic', 3:'office', 4:'spa', 5:'store', 6:'garage', 7:'class', 8:'warehouse', 9:'bank', 10:'boardroom' };
  const FLOORLINE = 84;

  // helpers de props
  function box(x, y, w, h, f, l) { P(x, y, w, h, f); P(x, y, w, 1, l); P(x, y, 1, h, l); P(x, y + h - 1, w, 1, l); P(x + w - 1, y, 1, h, l); }
  function frameP(x, y, w, h, inner) { box(x, y, w, h, '#241a10', '#0d0a14'); P(x + 2, y + 2, w - 4, h - 4, inner); }
  function plant(x, y) { P(x, y - 6, 10, 6, '#2a2018'); P(x + 1, y - 5, 8, 4, '#3a2a18'); P(x + 3, y - 15, 4, 10, '#2f6a34'); P(x, y - 12, 4, 6, '#3a7a3e'); P(x + 6, y - 13, 4, 7, '#3a7a3e'); P(x + 2, y - 18, 3, 5, '#4a9a4a'); }
  function fern(x, y) { for (let i = 0; i < 5; i++) { P(x + i * 2, y - 6 - i * 3, 2, 8, '#2f6a34'); P(x - i * 2, y - 6 - i * 3, 2, 8, '#357a3a'); } P(x - 2, y - 6, 6, 6, '#2a2018'); }
  function candleP(x, y) { P(x, y, 4, 10, '#e8e2d0'); P(x - 1, y + 10, 6, 3, '#3a2a18'); flame(x + 2, y - 1, 0.5); }
  function tire(x, y) { P(x, y, 20, 10, '#16161a'); P(x + 2, y + 2, 16, 6, '#2a2a30'); P(x + 7, y + 3, 6, 4, '#111'); }
  function crate(x, y, c) { box(x, y, 16, 14, c, '#3a2a12'); P(x, y + 6, 16, 1, shade(c, -18)); P(x + 7, y, 1, 14, shade(c, -18)); }
  function bulbs() { P(0, 4, W, 1, '#2a2018'); for (let x = 14; x < W; x += 26) { P(x, 4, 1, 3, '#3a2a18'); P(x - 1, 7, 3, 3, '#ffcf6b'); } }

  function drawWall() {
    const wl = shade(pal.wall, 16), wd = shade(pal.wall2, 8), lt = shade(pal.wall, 30);
    P(0, 0, W, FLOORLINE, wd);
    switch (WALL[lid]) {
      case 'wood':
        for (let y = 0, i = 0; y < FLOORLINE; y += 12, i++) { P(0, y, W, 12, i % 2 ? shade(pal.wall, 12) : shade(pal.wall, 5)); P(0, y, W, 1, pal.line); }
        for (let x = 0; x < W; x += 48) P(x, 0, 1, FLOORLINE, hexA('#000', .25));
        break;
      case 'clinic':
        P(0, 0, W, FLOORLINE, lt);
        for (let y = 0; y < FLOORLINE; y += 14) P(0, y, W, 1, shade(pal.wall, 6));
        for (let x = 0; x < W; x += 30) P(x, 0, 1, FLOORLINE, shade(pal.wall, 6));
        P(0, 58, W, 26, shade(pal.wall, 22));
        break;
      case 'office':
        P(0, 0, W, FLOORLINE, shade(pal.wall, 20));
        P(0, 52, W, 3, shade(pal.wall, -8)); P(0, 55, W, 29, shade(pal.wall, 8));
        break;
      case 'spa':
        P(0, 0, W, FLOORLINE, shade(pal.wall, 18));
        for (let x = 0; x < W; x += 10) P(x, 0, 1, FLOORLINE, shade(pal.wall, -8));
        break;
      case 'store':
      case 'warehouse':
        P(0, 0, W, FLOORLINE, wd);
        for (let y = 12; y < FLOORLINE; y += 22) { P(0, y, W, 3, shade(pal.wall, 8)); P(0, y, W, 1, '#000'); }
        for (let x = 24; x < W; x += 52) P(x, 0, 3, FLOORLINE, shade(pal.wall, -6));
        break;
      case 'garage':
        P(0, 0, W, FLOORLINE, shade(pal.wall, 10));
        for (let y = 0; y < FLOORLINE; y += 20) P(0, y, W, 1, pal.line);
        box(10, 14, 54, 42, shade(pal.wall, -4), pal.line);
        for (let y = 18; y < 54; y += 6) for (let x = 14; x < 62; x += 6) P(x, y, 1, 1, '#000');
        break;
      case 'class':
        P(0, 0, W, FLOORLINE, shade(pal.wall, 16));
        box(10, 8, 116, 58, '#1c3a2c', '#6a4626'); P(10, 8, 116, 3, '#8a5c34');
        break;
      case 'bank':
        P(0, 0, W, FLOORLINE, shade(pal.wall, 22));
        for (let x = 0; x < W; x += 40) P(x, 0, 2, FLOORLINE, shade(pal.wall, -10));
        dither(0, 8, W, 6, lt);
        break;
      case 'boardroom':
        P(0, 0, W, FLOORLINE, shade(pal.wall, 12));
        box(64, 6, 164, 62, '#0a1026', shade(pal.wall, -12));   // ventana (cielo)
        break;
      default:
        for (let ry = 0, r = 0; ry < FLOORLINE; ry += 10, r++) { const off = (r % 2) ? -13 : 0; for (let x = off; x < W; x += 26) { P(x + 1, ry + 1, 24, 8, wl); P(x, ry, 26, 1, pal.line); P(x, ry, 1, 10, pal.line); } }
    }
  }

  function drawFloor() {
    P(0, FLOORLINE, W, H - FLOORLINE, shade(pal.floor, 8));
    for (let y = FLOORLINE; y < H; y += 8) dither(0, y, W, 4, pal.floor2);
    P(0, FLOORLINE, W, 2, pal.line);
  }

  function drawSet() {
    switch (lid) {
      case 1: // Restaurante
        bulbs();
        frameP(16, 14, 28, 30, '#241a10'); P(20, 18, 20, 3, '#d9c7a0'); P(20, 24, 20, 1, '#c9b790'); P(20, 28, 14, 1, '#c9b790'); P(20, 32, 18, 1, '#c9b790');
        P(24, 92, 26, 8, '#26262c'); P(26, 94, 22, 3, '#120f0c'); flame(31, 90, .7); flame(42, 90, .6);
        P(60, 60, 26, 2, shade(pal.wall, -10)); P(66, 50, 4, 10, '#3a5a2a'); P(67, 47, 2, 4, '#3a5a2a'); P(76, 55, 4, 5, hexA('#fff', .55));
        break;
      case 2: // Clínica dental
        box(14, 16, 30, 28, '#dfeef2', '#9fc0c8'); P(29, 16, 1, 28, '#9fc0c8'); P(26, 27, 6, 2, '#5fbfd0'); P(28, 24, 2, 8, '#5fbfd0');
        box(58, 14, 26, 22, '#eaf7fb', '#bcd6dd'); P(66, 18, 10, 14, '#fff'); P(68, 20, 6, 9, '#e6f2f6');
        plant(98, 100);
        break;
      case 3: // Inmobiliaria
        for (let i = 0; i < 3; i++) { const fx = 16 + i * 30; frameP(fx, 16, 24, 20, '#12203a'); P(fx + 4, 20, 16, 7, '#5a7ab0'); P(fx + 4, 27, 16, 5, '#2f5a2f'); P(fx + 9, 24, 6, 8, '#3a2a18'); }
        P(120, 46, 2, 16, '#5a4a30'); box(110, 34, 22, 12, '#d9c7a0', '#5a4a30'); P(114, 39, 14, 1, '#5a4a30');
        plant(30, 102);
        break;
      case 4: // Spa moderno (lámparas suaves, sin velas)
        P(26, 50, 3, 8, '#3a2f34'); P(23, 44, 9, 7, '#ffe6c0'); P(24, 45, 7, 5, '#fff3e2');
        P(116, 48, 3, 8, '#3a2f34'); P(113, 42, 9, 7, '#ffe6c0'); P(114, 43, 7, 5, '#fff3e2');
        fern(16, 102); fern(108, 106);
        P(40, 100, 20, 4, '#eae2d6'); P(41, 96, 18, 4, '#dcd2c2'); P(42, 92, 16, 4, '#eae2d6'); // toallas
        P(70, 105, 6, 3, '#9aa0a8'); P(71, 102, 4, 3, '#aab0b8'); P(72, 100, 2, 2, '#c0c6cc'); // piedras zen
        break;
      case 5: // Retail / e-commerce
        crate(18, 4, '#b98a4a'); crate(60, 4, '#a97a3a'); crate(38, 26, '#a97a3a');
        P(102, 12, 2, 10, '#888'); box(94, 22, 20, 10, '#c0392b', '#7a1f16'); P(98, 25, 12, 1, '#f2d9d2');
        box(28, 96, 16, 16, shade(pal.warm, -12), '#000'); P(31, 96, 3, 4, '#000'); P(38, 96, 3, 4, '#000');
        break;
      case 6: // Taller
        P(20, 20, 3, 16, '#aab'); P(17, 34, 8, 3, '#aab'); P(40, 20, 3, 14, '#8a5a2a'); P(37, 20, 8, 4, '#556');
        P(52, 12, 2, 8, '#333'); box(46, 6, 12, 6, '#2a2d34', '#111'); P(48, 8, 8, 3, '#eaf4ff'); P(48, 8, 8, 1, '#fff'); // LED de trabajo
        tire(22, 110); tire(22, 102);
        box(70, 92, 16, 22, '#3a5a2a', '#111'); P(70, 98, 16, 2, '#5a7a3a');
        break;
      case 7: // Academia
        P(24, 24, 12, 2, '#eef'); P(24, 30, 18, 2, '#cfe'); P(24, 36, 10, 2, '#eef'); P(24, 42, 16, 2, '#cfe');
        P(88, 22, 16, 2, '#eef'); P(88, 28, 12, 2, '#eef'); P(88, 40, 20, 2, '#cfe');
        box(12, 70, 42, 14, '#3a2a18', '#1a120a'); for (let i = 0; i < 6; i++) P(15 + i * 6, 72, 4, 10, ['#b0403a', '#4a8a4e', '#4878b0', '#d9a33a', '#a04a9a', '#4a9a9a'][i]);
        P(112, 104, 6, 6, '#c0392b'); P(114, 101, 2, 4, '#3a2a18');
        break;
      case 8: // Distribución (bodega)
        crate(18, 4, '#a97a3a'); crate(58, 4, '#b98a4a'); crate(150, 26, '#a97a3a'); crate(190, 4, '#b98a4a');
        box(30, 6, 52, 10, '#2a2438', '#c4b5fd'); P(35, 9, 42, 1, '#c4b5fd'); P(35, 11, 30, 1, '#8a7ac0');
        crate(20, 96, '#a97a3a'); crate(38, 96, '#b98a4a'); crate(28, 80, '#a97a3a');
        P(92, 98, 22, 14, '#14141a'); P(110, 90, 3, 20, '#14141a'); P(96, 112, 6, 4, '#0a0a0e'); P(106, 112, 6, 4, '#0a0a0e');
        break;
      case 9: // Finanzas
        frameP(14, 14, 42, 28, '#0e1a12'); { let px = 20, py = 36; for (let i = 0; i < 5; i++) { P(px, py, 3, 3, '#4ade80'); px += 7; py -= 4; } P(48, 18, 5, 5, '#4ade80'); P(50, 16, 3, 3, '#4ade80'); }
        box(22, 90, 26, 24, '#2a2d40', '#111'); P(35, 101, 6, 6, '#8a8fb0'); P(37, 103, 2, 2, '#111');
        plant(118, 104);
        P(94, 16, 12, 12, '#111'); P(100, 18, 1, 5, '#eee'); P(100, 22, 4, 1, '#eee');
        break;
      case 10: // Corporativo (sala de juntas, ventana con skyline)
        for (let i = 0; i < 7; i++) { const bx = 70 + i * 22, bh = 12 + ((i * 17) % 34), by = 66 - bh; P(bx, by, 18, bh, '#141838'); for (let wy = by + 2; wy < 64; wy += 6) for (let wx = bx + 2; wx < bx + 15; wx += 5) if (((wx + wy) & 3) === 0) P(wx, wy, 2, 2, '#ffd36b'); }
        P(206, 12, 9, 9, '#e8e6d0'); P(204, 14, 4, 5, shade(pal.wall, -12));
        frameP(18, 18, 26, 20, shade(pal.warm, -12)); P(26, 24, 10, 8, '#c4b5fd');
        plant(30, 104);
        break;
    }
  }

  function drawBackground() { drawWall(); drawFloor(); drawSet(); }

  /* ---------- Iluminación cálida (aditiva) ---------- */
  function lightBlob(cx, cy, r, color, a) {
    const g = ctx.createRadialGradient(cx, cy, 1, cx, cy, r);
    g.addColorStop(0, hexA(color, a)); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  // acentos de luz por sector (moderno: ventanas, LEDs, letreros, monitores)
  const LIGHTS = {
    1: [[40, 18, 30, '#ffd39a', .30]],                 // lámpara colgante cálida
    2: [[70, 18, 32, '#e6f6ff', .32]],                 // luz clínica fría
    3: [[42, 18, 30, '#dfe8ff', .28]],                 // ventana / oficina
    4: [[28, 46, 22, '#ffe6c0', .30], [118, 44, 18, '#ffe6c0', .26]], // luz spa suave
    5: [[58, 16, 26, '#cfe4ff', .28]],                 // LED tienda
    6: [[52, 12, 28, '#eef4ff', .34]],                 // luz de trabajo fría
    7: [[42, 16, 30, '#eef2ff', .28]],                 // ventana aula
    8: [[64, 10, 34, '#dfe8ff', .30]],                 // techo de nave
    9: [[42, 16, 28, '#e0e8ff', .28]],                 // oficina financiera
    10: [[150, 30, 54, '#9ab6ff', .26]],               // ciudad de noche
  };
  function drawLighting() {
    const fl = Math.sin(t * 0.2) * 1.5;
    ctx.globalCompositeOperation = 'lighter';
    lightBlob(120, 2, 165, '#cfe0ff', .11);            // luz de techo pareja (fría)
    lightBlob(158, 92, 34, '#9fd6ff', .16);            // glow de la pantalla del laptop
    (LIGHTS[lid] || []).forEach(l => lightBlob(l[0], l[1], l[2] + fl, l[3], l[4]));
    ctx.globalCompositeOperation = 'source-over';
    // viñeta suave (interior moderno, bien iluminado)
    const v = ctx.createRadialGradient(W / 2, 62, 72, W / 2, 62, 175);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(6,8,16,.46)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  }

  function flame(cx, cy, s) {
    const f = Math.sin(t * 0.25) * 1.2 + Math.sin(t * 0.11) * 0.8;
    P(cx - 3 * s, cy - 6 * s + f, 6 * s, 8 * s, pal.warm);
    P(cx - 2 * s, cy - 10 * s + f, 4 * s, 6 * s, pal.glow);
    P(cx - 1 * s, cy - 12 * s + f, 2 * s, 4 * s, '#fff3c9');
  }

  /* ---------- Mesa moderna (con laptop, sin vela) ---------- */
  function drawTable() {
    P(28, 108, W - 56, 20, shade(pal.floor2, 10)); P(28, 108, W - 56, 3, shade(pal.wall, 32));
    P(28, 108, W - 56, 1, hexA('#ffffff', .22));
    // laptop del cliente
    const lx = 148, ly = 96;
    P(lx - 2, ly + 2, 24, 3, '#3a3f4c'); P(lx - 2, ly + 5, 24, 1, '#20242e');       // base/teclado
    P(lx, ly - 8, 20, 11, '#20242e');                                                // tapa
    P(lx + 2, ly - 6, 16, 8, '#8fd0ff'); P(lx + 2, ly - 6, 16, 2, '#c7ecff');        // pantalla (glow frío)
    // papeles + taza
    P(94, 112, 12, 6, '#e6ddc8'); P(95, 113, 10, 1, '#c8bfa8');
    P(116, 111, 7, 7, '#dcd8e2'); P(117, 110, 5, 2, '#f0f0f7');
  }

  /* ---------- Sprite del cliente (busto, de frente) ---------- */
  function drawClient() {
    const bob = Math.sin(t * 0.12) * 1.2 + (state.jump > 0 ? -Math.abs(Math.sin(state.jump * 0.5)) * 6 : 0);
    const sx = 150, sy = 40 + bob;   // origen (esquina sup-izq del busto ~ 44x60)
    const c = cfg, OUT = '#0d0a14';
    ctx.save();
    // sombra en la mesa
    dither(sx + 2, 106, 40, 4, '#000');

    // cuerpo / hombros
    P(sx + 2, sy + 30, 40, 40, OUT);
    P(sx + 4, sy + 32, 36, 38, c.top);
    dither(sx + 4, sy + 50, 36, 20, shade(c.top, -14));
    // cuello
    P(sx + 17, sy + 26, 10, 8, shade(c.skin, -12));
    // cabeza
    P(sx + 12, sy + 4, 20, 24, OUT);
    P(sx + 13, sy + 5, 18, 22, c.skin);
    dither(sx + 24, sy + 8, 7, 18, shade(c.skin, -14)); // sombra lateral
    // orejas
    P(sx + 11, sy + 14, 2, 5, c.skin); P(sx + 31, sy + 14, 2, 5, c.skin);
    // cabello
    drawHair(sx, sy, c);
    // accesorios traseros/cuerpo
    drawBodyAcc(sx, sy, c);
    // cara (expresión)
    drawFace(sx, sy, c);
    // accesorios frontales de cara
    drawFaceAcc(sx, sy, c);
    ctx.restore();
  }

  function drawHair(sx, sy, c) {
    if (c.acc.includes('cap')) { // gorra
      P(sx + 11, sy + 1, 22, 6, c.accent); P(sx + 9, sy + 6, 12, 3, shade(c.accent, -10)); return;
    }
    P(sx + 12, sy + 1, 20, 6, c.hair);
    P(sx + 11, sy + 3, 3, 9, c.hair); P(sx + 30, sy + 3, 3, 9, c.hair);
    if (c.acc.includes('headband')) P(sx + 12, sy + 2, 20, 2, c.accent);
    dither(sx + 12, sy + 1, 20, 3, shade(c.hair, 16));
  }

  function drawBodyAcc(sx, sy, c) {
    if (c.acc.includes('coat') || c.acc.includes('blazer')) { // solapas claras
      P(sx + 16, sy + 32, 4, 30, c.acc.includes('coat') ? c.accent : shade(c.top, 14));
      P(sx + 24, sy + 32, 4, 30, c.acc.includes('coat') ? c.accent : shade(c.top, 14));
      P(sx + 20, sy + 32, 4, 8, '#eee');
    }
    if (c.acc.includes('collar')) { P(sx + 18, sy + 31, 8, 4, '#e8e8ee'); }
    if (c.acc.includes('tie')) { P(sx + 20, sy + 32, 4, 4, '#e8e8ee'); P(sx + 21, sy + 35, 2, 16, c.accent); }
    if (c.acc.includes('apron')) { P(sx + 10, sy + 40, 24, 24, c.accent); dither(sx + 10, sy + 52, 24, 12, shade(c.accent, -12)); }
    if (c.acc.includes('headset')) { P(sx + 9, sy + 12, 2, 10, '#222'); P(sx + 8, sy + 20, 4, 4, '#222'); P(sx + 10, sy + 22, 8, 2, '#222'); P(sx + 17, sy + 22, 3, 3, c.accent); }
  }

  function drawFace(sx, sy, c) {
    const mood = state.expr || state.mood;
    const ex = sx + 16, ey = sy + 13;   // zona de ojos
    const blink = state.blink > 0 && state.blink < 3;
    // ojos
    if (blink) { P(ex, ey + 1, 3, 1, '#3a2a20'); P(ex + 9, ey + 1, 3, 1, '#3a2a20'); }
    else {
      P(ex, ey, 3, 3, '#fff'); P(ex + 9, ey, 3, 3, '#fff');
      const look = (mood === 'molesto' || mood === 'critico' || mood === 'angry') ? 1 : 0;
      P(ex + 1 - look, ey + 1, 2, 2, '#2a1e16'); P(ex + 10 - look, ey + 1, 2, 2, '#2a1e16');
    }
    // cejas / boca por ánimo
    if (mood === 'genial' || mood === 'happy') {
      P(ex, ey - 2, 3, 1, c.hair); P(ex + 9, ey - 2, 3, 1, c.hair);
      P(ex + 2, ey + 7, 8, 1, '#7a3b30'); P(ex + 1, ey + 6, 2, 1, '#7a3b30'); P(ex + 9, ey + 6, 2, 1, '#7a3b30'); // sonrisa
    } else if (mood === 'ok') {
      P(ex, ey - 2, 3, 1, c.hair); P(ex + 9, ey - 2, 3, 1, c.hair);
      P(ex + 3, ey + 7, 6, 1, '#7a4b40');
    } else if (mood === 'tenso') {
      P(ex, ey - 2, 3, 1, c.hair); P(ex + 9, ey - 3, 3, 1, c.hair);
      P(ex + 3, ey + 7, 5, 1, '#7a4b40');
      P(sx + 33, sy + 10, 2, 3, '#8ad0ff'); // gota de sudor
    } else { // molesto / crítico / angry
      P(ex - 1, ey - 3, 4, 1, c.hair); P(ex, ey - 2, 3, 1, c.hair);        // ceño
      P(ex + 8, ey - 2, 3, 1, c.hair); P(ex + 9, ey - 3, 4, 1, c.hair);
      P(ex + 3, ey + 7, 6, 1, '#7a3030'); P(ex + 2, ey + 8, 2, 1, '#7a3030'); P(ex + 8, ey + 8, 2, 1, '#7a3030'); // ceño boca
      if (mood === 'critico' || mood === 'angry') { P(sx + 34, sy + 2, 3, 1, '#ff5a5a'); P(sx + 35, sy, 1, 5, '#ff5a5a'); } // vena de enojo
    }
    // nariz
    P(sx + 21, sy + 15, 2, 3, shade(c.skin, -18));
  }

  function drawFaceAcc(sx, sy, c) {
    if (c.acc.includes('glasses')) {
      const ex = sx + 15, ey = sy + 12;
      P(ex, ey, 5, 5, '#12100f'); P(ex + 1, ey + 1, 3, 3, hexA('#8ecbff', .5));
      P(ex + 8, ey, 5, 5, '#12100f'); P(ex + 9, ey + 1, 3, 3, hexA('#8ecbff', .5));
      P(ex + 5, ey + 1, 3, 1, '#12100f');
    }
    if (c.acc.includes('mask')) { P(sx + 14, sy + 17, 16, 8, '#eef3f5'); dither(sx + 14, sy + 21, 16, 4, '#cfd8db'); P(sx + 13, sy + 16, 2, 4, '#cfd8db'); P(sx + 30, sy + 16, 2, 4, '#cfd8db'); }
    if (c.acc.includes('mustache')) { P(sx + 17, sy + 19, 10, 2, shade(c.hair, 6)); P(sx + 16, sy + 19, 2, 1, shade(c.hair, 6)); P(sx + 26, sy + 19, 2, 1, shade(c.hair, 6)); }
  }

  /* ---------- Silueta del jugador (primer plano, de espaldas) ---------- */
  function drawPlayer() {
    const dark = '#0a0812';
    // hombro/espalda a la izquierda
    P(6, 104, 60, 34, dark);
    ctx.beginPath();
    // cabeza (círculo aproximado con rects)
    P(20, 92, 26, 22, dark); P(18, 96, 30, 16, dark); P(22, 90, 22, 4, dark);
    // brillo tenue del borde
    dither(6, 104, 60, 3, hexA(pal.glow, .12));
  }

  /* ---------- Partículas / flash ---------- */
  function spawn(kind) {
    const set = kind === 'good'
      ? [['#ffe98a', 1], ['#c4b5fd', 1], ['#fff3c9', 1]]
      : [['#ff6b6b', 1], ['#ff3b3b', 1], ['#ffb14d', 1]];
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 1.6;
      state.particles.push({ x: 172, y: 60, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.6, life: 1, c: set[i % set.length][0] });
    }
  }
  function drawParticles() {
    for (const p of state.particles) { ctx.globalAlpha = Math.max(0, p.life); P(p.x, p.y, 2, 2, p.c); }
    ctx.globalAlpha = 1;
  }
  function stepParticles() {
    for (const p of state.particles) { p.x += p.vx; p.y += p.vy; p.vy += 0.08; p.life -= 0.03; }
    state.particles = state.particles.filter(p => p.life > 0);
  }

  /* ---------- Utilidades de color ---------- */
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
    r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function hexA(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
  }

  /* ---------- Loop ---------- */
  function frame() {
    t++;
    if (state.blink <= 0 && Math.random() < 0.012) state.blink = 6;
    if (state.blink > 0) state.blink--;
    if (state.exprT > 0) { state.exprT--; if (state.exprT === 0) state.expr = null; }
    if (state.jump > 0) state.jump--;
    if (state.shake > 0) state.shake--;
    if (state.flashT > 0) state.flashT--;

    const sh = state.shake > 0 ? Math.round(Math.sin(state.shake * 1.6) * 3) : 0;
    ctx.setTransform(1, 0, 0, 1, sh, 0);
    ctx.clearRect(-4, 0, W + 8, H);
    drawBackground();
    drawTable();
    drawClient();
    drawLighting();
    drawPlayer();
    stepParticles(); drawParticles();
    if (state.flashT > 0) { ctx.globalAlpha = (state.flashT / 10) * .5; P(-4, 0, W + 8, H, state.flash); ctx.globalAlpha = 1; }
    raf = requestAnimationFrame(frame);
  }

  /* ---------- API pública ---------- */
  return {
    mount(canvas, levelId) {
      cv = canvas; lid = levelId;
      cfg = CH[levelId];
      pal = Object.assign({}, PAL[levelId] || PAL[3]);
      ['wall', 'wall2', 'floor', 'floor2'].forEach(k => pal[k] = shade(pal[k], 24)); // superficies modernas más claras
      ctx = (cv && cv.getContext) ? cv.getContext('2d') : null;
      if (!ctx) return;                 // entorno sin canvas (p. ej. tests headless)
      cv.width = W; cv.height = H;
      Object.assign(state, { mood: 'ok', expr: null, exprT: 0, shake: 0, jump: 0, flash: null, flashT: 0, particles: [], blink: 0 });
      t = 0;
      if (raf) cancelAnimationFrame(raf);
      frame();
    },
    setMood(key) { state.mood = key; },
    react(kind) {
      if (kind === 'good') { state.expr = 'happy'; state.exprT = 70; state.jump = 18; state.flash = '#7CF5C6'; state.flashT = 10; spawn('good'); }
      else if (kind === 'bad') { state.expr = 'angry'; state.exprT = 70; state.shake = 16; state.flash = '#ff5a6e'; state.flashT = 10; spawn('bad'); }
      else { state.expr = 'meh'; state.exprT = 50; }
    },
    unmount() { if (raf) cancelAnimationFrame(raf); raf = null; },
  };
})();
