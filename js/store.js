/* ============================================================
   Persistencia en localStorage: progreso, jugador, mejor puntaje.
   ============================================================ */
window.SP = window.SP || {};

SP.store = (function () {
  const KEY = 'sp_state_v1';

  const defaults = {
    player: { name: '', gender: '' },      // gender: 'h' | 'm'
    theorySeen: [],                        // ids de lecciones vistas
    quizPassed: false,
    quizBest: 0,                           // ratio 0..1
    levelsDone: {},                        // { [levelId]: {score, correct, total, passed} }
    totalScore: 0,
    bestTotalScore: 0,
    currentLevel: 1,
  };

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return structuredClone(defaults);
      return Object.assign(structuredClone(defaults), JSON.parse(raw));
    } catch (e) { return structuredClone(defaults); }
  }

  let state = load();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  return {
    get: () => state,
    save,
    reset() { state = structuredClone(defaults); save(); },

    setPlayer(name, gender) {
      state.player.name = name;
      state.player.gender = gender;
      save();
    },
    markLessonSeen(id) {
      if (!state.theorySeen.includes(id)) { state.theorySeen.push(id); save(); }
    },
    setQuiz(ratio) {
      state.quizBest = Math.max(state.quizBest, ratio);
      if (ratio >= SP.quiz.passRatio) state.quizPassed = true;
      save();
    },
    recordLevel(id, res) {
      state.levelsDone[id] = res;
      // total acumulado = suma de mejores puntajes por nivel
      let total = 0;
      Object.values(state.levelsDone).forEach(r => { total += r.score || 0; });
      state.totalScore = total;
      state.bestTotalScore = Math.max(state.bestTotalScore, total);
      if (res.passed && id >= state.currentLevel && id < SP.levels.length) {
        state.currentLevel = id + 1;
      }
      save();
    },
    isLevelUnlocked(id) {
      if (id === 1) return true;
      const prev = state.levelsDone[id - 1];
      return !!(prev && prev.passed);
    },
    allLevelsDone() {
      return SP.levels.every(l => state.levelsDone[l.id] && state.levelsDone[l.id].passed);
    },
  };
})();
