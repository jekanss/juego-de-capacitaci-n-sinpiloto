/* ============================================================
   Audio arcade sin archivos externos (WebAudio API).
   Sonidos sintetizados: acierto, error, combo, cierre, tick.
   Con botón de silenciar (persistido en localStorage).
   ============================================================ */
window.SP = window.SP || {};

SP.audio = (function () {
  let ctx = null;
  let muted = localStorage.getItem('sp_muted') === '1';

  function ensure() {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
      catch (e) { ctx = null; }
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type, vol, when) {
    if (muted) return;
    const c = ensure(); if (!c) return;
    const t0 = c.currentTime + (when || 0);
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol || 0.15, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain); gain.connect(c.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.02);
  }

  return {
    isMuted: () => muted,
    toggle() {
      muted = !muted;
      localStorage.setItem('sp_muted', muted ? '1' : '0');
      return muted;
    },
    unlock() { ensure(); },
    good() { tone(660, 0.12, 'triangle', 0.16); tone(880, 0.16, 'triangle', 0.14, 0.09); },
    bad() { tone(200, 0.18, 'sawtooth', 0.12); tone(140, 0.22, 'sawtooth', 0.12, 0.08); },
    combo(n) { const base = 700 + Math.min(n, 6) * 90; tone(base, 0.1, 'square', 0.12); tone(base * 1.5, 0.12, 'square', 0.1, 0.07); },
    close() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.18, 'triangle', 0.15, i * 0.1)); },
    fail() { [400, 330, 260, 180].forEach((f, i) => tone(f, 0.2, 'sawtooth', 0.12, i * 0.11)); },
    win() { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.22, 'triangle', 0.16, i * 0.11)); },
    tick() { tone(880, 0.04, 'sine', 0.06); },
    click() { tone(520, 0.05, 'sine', 0.07); },
    blip() { tone(1200, 0.018, 'square', 0.025); },
  };
})();
