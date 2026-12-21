// Main App Controller — Router, Theme, Settings & LocalStorage Backup Modal
window.ToeicApp = (function () {
  let currentView = 'dashboard';

  const VIEW_META = {
    dashboard: {
      title: 'Study Dashboard',
      subtitle: 'Target TOEIC 800 in 90 days — All progress saved locally in your browser'
    },
    vocab: {
      title: 'TOEIC 800 Vocabulary (20 Words/Day)',
      subtitle: '600 high-frequency TOEIC words across 30 daily topics with Flashcards & Quizzes'
    },
    exams: {
      title: '30 Practice Tests (60 Questions Each)',
      subtitle: 'Official 7-Part TOEIC structure (Listening Parts 1–4 & Reading Parts 5–7)'
    },
    roadmap: {
      title: '3-Month TOEIC 800+ Roadmap',
      subtitle: 'Structured 90-day study plan & 7-Part TOEIC exam blueprint'
    },
    history: {
      title: 'History & Score Analytics',
      subtitle: 'Review every completed test and Listening / Reading scaled score breakdown'
    }
  };

  function init() {
    applyTheme();
    bindNavigation();
    bindSettingsModal();
    refreshBadges();
    navigate('dashboard');
  }

  function applyTheme() {
    const state = window.ToeicStorage.getState();
    const theme = state.settings.theme || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('themeToggleBtn');
    if (btn) btn.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
  }

  function refreshBadges() {
    const state = window.ToeicStorage.getState();
    const stats = window.ToeicStorage.getAggregateStats(state);
    const todayVocab = window.ToeicStorage.getTodayVocabCount(state);
    const dayNum = window.ToeicStorage.getDayNumber(state);
    const streak = window.ToeicStorage.getStreak(state);

    const vBadge = document.getElementById('navVocabBadge');
    const eBadge = document.getElementById('navExamBadge');
    const sStreak = document.getElementById('sidebarStreak');
    const sDay = document.getElementById('sidebarDayProgress');
    const topTarget = document.getElementById('topbarTargetScore');
    const topEst = document.getElementById('topbarEstScore');

    if (vBadge) vBadge.textContent = `${todayVocab}/20`;
    if (eBadge) eBadge.textContent = `${stats.completedTestsCount}/30`;
    if (sStreak) sStreak.textContent = String(streak);
    if (sDay) sDay.textContent = `Day ${dayNum} / ${state.settings.targetDays || 90}`;
    if (topTarget) topTarget.textContent = String(state.settings.targetScore || 800);
    if (topEst) topEst.textContent = stats.estimatedScore !== null ? String(stats.estimatedScore) : '--';
  }

  function navigate(view, opts = {}) {
    currentView = view;
    window.ToeicSpeech.stop();

    document.querySelectorAll('.nav-item').forEach((item) => {
      item.classList.toggle('active', item.dataset.view === view);
    });

    const meta = VIEW_META[view] || VIEW_META.dashboard;
    document.getElementById('pageTitle').textContent = meta.title;
    document.getElementById('pageSubtitle').textContent = meta.subtitle;

    const main = document.getElementById('mainContent');
    if (view === 'dashboard') window.ToeicDashboard.renderDashboard(main);
    else if (view === 'vocab') window.ToeicVocab.render(main, opts);
    else if (view === 'exams') window.ToeicExam.render(main, opts);
    else if (view === 'roadmap') window.ToeicDashboard.renderRoadmap(main);
    else if (view === 'history') window.ToeicDashboard.renderHistory(main);

    closeMobileSidebar();
    refreshBadges();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function bindNavigation() {
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.dataset.view));
    });

    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      const state = window.ToeicStorage.getState();
      const next = state.settings.theme === 'dark' ? 'light' : 'dark';
      window.ToeicStorage.updateSettings({ theme: next });
      applyTheme();
    });

    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    document.getElementById('openSidebarBtn').addEventListener('click', () => {
      sidebar.classList.add('open');
      overlay.classList.add('open');
    });
    document.getElementById('closeSidebarBtn').addEventListener('click', closeMobileSidebar);
    overlay.addEventListener('click', closeMobileSidebar);
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('open');
  }

  function bindSettingsModal() {
    const modal = document.getElementById('settingsModal');
    const openBtn = document.getElementById('openSettingsBtn');
    const closeBtn = document.getElementById('closeSettingsBtn');
    const cancelBtn = document.getElementById('cancelSettingsBtn');
    const saveBtn = document.getElementById('saveSettingsBtn');

    function populateVoiceSelect(selectedName) {
      const sel = document.getElementById('inputVoiceName');
      if (!sel) return;
      const enVoices = window.ToeicSpeech.getEnglishVoices();
      const opts = ['<option value="auto">Auto (Best Natural / Neural Voice)</option>'];
      enVoices.forEach((v) => {
        const star = window.ToeicSpeech.scoreVoice(v) >= 60 ? '⭐ ' : '';
        opts.push(`<option value="${v.name.replace(/"/g, '&quot;')}">${star}${v.name} (${v.lang})</option>`);
      });
      sel.innerHTML = opts.join('');
      sel.value = selectedName || 'auto';
    }

    function openModal() {
      const s = window.ToeicStorage.getState().settings;
      document.getElementById('inputUserName').value = s.userName || '';
      document.getElementById('inputStartDate').value = s.startDate || window.ToeicStorage.todayStr();
      document.getElementById('inputTargetScore').value = s.targetScore || 800;
      document.getElementById('inputSpeechRate').value = String(s.speechRate || 0.85);
      populateVoiceSelect(s.voiceName || 'auto');
      modal.classList.remove('hidden');
    }

    function closeModal() {
      modal.classList.add('hidden');
    }

    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);

    saveBtn.addEventListener('click', () => {
      window.ToeicStorage.updateSettings({
        userName: document.getElementById('inputUserName').value.trim() || 'TOEIC 800 Learner',
        startDate: document.getElementById('inputStartDate').value || window.ToeicStorage.todayStr(),
        targetScore: Math.max(450, Math.min(990, Number(document.getElementById('inputTargetScore').value) || 800)),
        speechRate: Number(document.getElementById('inputSpeechRate').value) || 0.85,
        voiceName: document.getElementById('inputVoiceName').value || 'auto'
      });
      closeModal();
      refreshBadges();
      navigate(currentView);
      toast('Settings saved successfully!');
    });

    const testVoiceBtn = document.getElementById('testVoiceBtn');
    if (testVoiceBtn) {
      testVoiceBtn.addEventListener('click', () => {
        const rate = Number(document.getElementById('inputSpeechRate').value) || 0.85;
        const voiceName = document.getElementById('inputVoiceName').value || 'auto';
        window.ToeicStorage.updateSettings({ speechRate: rate, voiceName });
        window.ToeicSpeech.speakText(
          'Good morning! Welcome to TOEIC 800 Master. The quarterly meeting will begin in Conference Room B at ten o’clock.',
          { rate }
        );
      });
    }

    document.getElementById('exportDataBtn').addEventListener('click', () => {
      window.ToeicStorage.exportJson();
      toast('JSON backup downloaded!');
    });

    document.getElementById('importDataInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      window.ToeicStorage.importJson(
        file,
        () => {
          closeModal();
          applyTheme();
          refreshBadges();
          navigate(currentView);
          toast('Progress restored successfully!');
        },
        (err) => {
          toast('Import error: ' + err.message);
        }
      );
      e.target.value = '';
    });

    document.getElementById('resetDataBtn').addEventListener('click', () => {
      if (confirm('Are you sure you want to reset all study progress saved in this browser?')) {
        window.ToeicStorage.resetAll();
        closeModal();
        applyTheme();
        refreshBadges();
        navigate('dashboard');
        toast('All local progress has been reset.');
      }
    });
  }

  function toast(msg) {
    const box = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  document.addEventListener('DOMContentLoaded', init);

  return {
    navigate,
    refreshBadges,
    toast
  };
})();
