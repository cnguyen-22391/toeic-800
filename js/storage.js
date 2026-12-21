// LocalStorage persistence engine for TOEIC 800 Master
window.ToeicStorage = (function () {
  const STORAGE_KEY = 'toeic800_master_data_v1';

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function defaultState() {
    return {
      version: 1,
      settings: {
        userName: 'TOEIC 800 Learner',
        startDate: todayStr(),
        targetScore: 800,
        targetDays: 90,
        dailyVocabGoal: 20,
        speechRate: 0.85,
        voiceName: 'auto',
        theme: 'light'
      },
      vocab: {
        masteredIds: [],      // array of vocab IDs
        reviewIds: [],        // flagged for review
        completedDays: [],    // deck day numbers (1..30)
        dailyLog: {}          // { 'YYYY-MM-DD': [vocabId, ...] }
      },
      exams: {
        // testId: { bestScore, bestCorrect, attempts: [{ date, score, listeningScore, readingScore, correct, total, durationSec, partStats, answers }] }
        results: {},
        inProgress: null      // { testId, answers, currentIndex, remainingSec, startedAt }
      },
      activity: {
        // 'YYYY-MM-DD': { vocabCount: number, examCount: number }
      }
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const def = defaultState();
      return {
        ...def,
        ...parsed,
        settings: { ...def.settings, ...(parsed.settings || {}) },
        vocab: { ...def.vocab, ...(parsed.vocab || {}) },
        exams: { ...def.exams, ...(parsed.exams || {}) },
        activity: { ...(parsed.activity || {}) }
      };
    } catch (e) {
      console.error('Failed to load ToeicStorage:', e);
      return defaultState();
    }
  }

  function save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save ToeicStorage:', e);
    }
  }

  function getState() {
    return load();
  }

  function updateSettings(partial) {
    const state = load();
    state.settings = { ...state.settings, ...partial };
    save(state);
    return state;
  }

  function logActivity(type, amount) {
    const state = load();
    const today = todayStr();
    if (!state.activity[today]) {
      state.activity[today] = { vocabCount: 0, examCount: 0 };
    }
    if (type === 'vocab') {
      state.activity[today].vocabCount += amount;
    } else if (type === 'exam') {
      state.activity[today].examCount += amount;
    }
    save(state);
    return state;
  }

  function markVocabMastered(vocabId, mastered) {
    const state = load();
    const today = todayStr();
    const set = new Set(state.vocab.masteredIds);
    const rev = new Set(state.vocab.reviewIds);

    if (mastered) {
      const wasNew = !set.has(vocabId);
      set.add(vocabId);
      rev.delete(vocabId);
      if (!state.vocab.dailyLog[today]) state.vocab.dailyLog[today] = [];
      if (!state.vocab.dailyLog[today].includes(vocabId)) {
        state.vocab.dailyLog[today].push(vocabId);
      }
      if (!state.activity[today]) state.activity[today] = { vocabCount: 0, examCount: 0 };
      state.activity[today].vocabCount = state.vocab.dailyLog[today].length;
      if (wasNew) {
        // Also check if entire day deck is mastered
      }
    } else {
      set.delete(vocabId);
      rev.add(vocabId);
    }
    state.vocab.masteredIds = Array.from(set);
    state.vocab.reviewIds = Array.from(rev);
    save(state);
    return state;
  }

  function getTodayVocabCount(state) {
    const s = state || load();
    const today = todayStr();
    return (s.vocab.dailyLog[today] || []).length;
  }

  function getTodayExamCount(state) {
    const s = state || load();
    const today = todayStr();
    return (s.activity[today] && s.activity[today].examCount) || 0;
  }

  // Convert 30 Listening + 30 Reading correct counts to official TOEIC 10-990 scale
  function convertToToeicScore(listeningCorrect, listeningTotal, readingCorrect, readingTotal) {
    const lRatio = listeningTotal > 0 ? listeningCorrect / listeningTotal : 0;
    const rRatio = readingTotal > 0 ? readingCorrect / readingTotal : 0;
    // Realistic TOEIC scaled curve (rounded to nearest 5, min 5, max 495 per section)
    const calcSection = (ratio, isListening) => {
      if (ratio <= 0.05) return 5;
      if (ratio >= 0.96) return 495;
      // Slightly generous Listening curve as in ETS TOEIC
      const boost = isListening ? 0.04 : 0.0;
      const raw = Math.min(1, ratio + boost * (1 - ratio)) * 490 + 5;
      return Math.max(5, Math.min(495, Math.round(raw / 5) * 5));
    };
    const listeningScore = calcSection(lRatio, true);
    const readingScore = calcSection(rRatio, false);
    return {
      listeningScore,
      readingScore,
      totalScore: listeningScore + readingScore
    };
  }

  function saveExamAttempt(testId, attempt) {
    const state = load();
    const today = todayStr();
    if (!state.exams.results[testId]) {
      state.exams.results[testId] = {
        bestScore: 0,
        bestCorrect: 0,
        attempts: []
      };
    }
    const entry = state.exams.results[testId];
    entry.attempts.unshift({
      ...attempt,
      date: new Date().toISOString(),
      dayKey: today
    });
    if (attempt.totalScore > entry.bestScore) {
      entry.bestScore = attempt.totalScore;
    }
    if (attempt.correct > entry.bestCorrect) {
      entry.bestCorrect = attempt.correct;
    }
    state.exams.inProgress = null;
    if (!state.activity[today]) state.activity[today] = { vocabCount: 0, examCount: 0 };
    state.activity[today].examCount += 1;
    save(state);
    return state;
  }

  function saveInProgress(data) {
    const state = load();
    state.exams.inProgress = data;
    save(state);
  }

  function clearInProgress() {
    const state = load();
    state.exams.inProgress = null;
    save(state);
  }

  function getDayNumber(state) {
    const s = state || load();
    const start = new Date(s.settings.startDate + 'T00:00:00');
    const now = new Date(todayStr() + 'T00:00:00');
    const diff = Math.floor((now - start) / (1000 * 60 * 60 * 24)) + 1;
    return Math.max(1, Math.min(s.settings.targetDays || 90, diff));
  }

  function getStreak(state) {
    const s = state || load();
    let streak = 0;
    const d = new Date(todayStr() + 'T00:00:00');
    // Check today first; if no activity today yet, check yesterday so streak doesn't immediately show 0 in the morning
    for (let i = 0; i < 365; i++) {
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const act = s.activity[key];
      const active = act && (act.vocabCount > 0 || act.examCount > 0);
      if (active) {
        streak++;
      } else if (i === 0) {
        // today hasn't had activity yet, keep checking yesterday
      } else {
        break;
      }
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  function getAggregateStats(state) {
    const s = state || load();
    const results = s.exams.results || {};
    const allAttempts = [];
    const partTotals = {
      1: { correct: 0, total: 0 },
      2: { correct: 0, total: 0 },
      3: { correct: 0, total: 0 },
      4: { correct: 0, total: 0 },
      5: { correct: 0, total: 0 },
      6: { correct: 0, total: 0 },
      7: { correct: 0, total: 0 }
    };

    Object.keys(results).forEach((tid) => {
      const entry = results[tid];
      (entry.attempts || []).forEach((att) => {
        allAttempts.push({ testId: Number(tid), ...att });
        if (att.partStats) {
          for (let p = 1; p <= 7; p++) {
            if (att.partStats[p]) {
              partTotals[p].correct += att.partStats[p].correct;
              partTotals[p].total += att.partStats[p].total;
            }
          }
        }
      });
    });

    allAttempts.sort((a, b) => new Date(a.date) - new Date(b.date));
    const recent = allAttempts.slice(-5);
    const estScore = recent.length
      ? Math.round(recent.reduce((sum, a) => sum + a.totalScore, 0) / recent.length / 5) * 5
      : null;

    return {
      completedTestsCount: Object.keys(results).length,
      totalAttempts: allAttempts.length,
      allAttempts,
      estimatedScore: estScore,
      partTotals
    };
  }

  function exportJson() {
    const state = load();
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `toeic800-backup-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importJson(file, onSuccess, onError) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || typeof parsed !== 'object' || !parsed.settings) {
          throw new Error('Invalid TOEIC 800 backup file format.');
        }
        save(parsed);
        if (onSuccess) onSuccess(parsed);
      } catch (err) {
        if (onError) onError(err);
      }
    };
    reader.readAsText(file);
  }

  function resetAll() {
    const fresh = defaultState();
    save(fresh);
    return fresh;
  }

  return {
    todayStr,
    getState,
    save,
    updateSettings,
    logActivity,
    markVocabMastered,
    getTodayVocabCount,
    getTodayExamCount,
    convertToToeicScore,
    saveExamAttempt,
    saveInProgress,
    clearInProgress,
    getDayNumber,
    getStreak,
    getAggregateStats,
    exportJson,
    importJson,
    resetAll
  };
})();
