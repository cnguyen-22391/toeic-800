// Main App Controller — Router, Theme, Settings & LocalStorage Backup Modal
window.ToeicApp = (function () {
  let currentView = 'dashboard';

  const VIEW_META = {
    dashboard: {
      title: 'Dashboard Học Tập',
      subtitle: 'Mục tiêu TOEIC 800 trong 90 ngày — Dữ liệu lưu trực tiếp trên trình duyệt'
    },
    vocab: {
      title: 'Từ Vựng TOEIC 800 (20 từ/ngày)',
      subtitle: '600 từ vựng trọng tâm chia thành 30 chủ đề hàng ngày kèm Flashcard & Trắc nghiệm'
    },
    exams: {
      title: '30 Bộ Đề Luyện Tập (60 câu/đề)',
      subtitle: 'Cấu trúc 7 Part chuẩn TOEIC (Listening Part 1–4 & Reading Part 5–7)'
    },
    roadmap: {
      title: 'Lộ Trình 3 Tháng Chinh Phục 800+',
      subtitle: 'Kế hoạch từng giai đoạn & cấu trúc đề thi tham khảo Zenlish TOEIC'
    },
    history: {
      title: 'Lịch Sử & Phân Tích Điểm Số',
      subtitle: 'Theo dõi mọi lượt làm bài và điểm quy đổi Listening / Reading'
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
    if (btn) btn.textContent = theme === 'dark' ? '☀️ Sáng' : '🌙 Tối';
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
    if (sDay) sDay.textContent = `Ngày ${dayNum} / ${state.settings.targetDays || 90}`;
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

    function openModal() {
      const s = window.ToeicStorage.getState().settings;
      document.getElementById('inputUserName').value = s.userName || '';
      document.getElementById('inputStartDate').value = s.startDate || window.ToeicStorage.todayStr();
      document.getElementById('inputTargetScore').value = s.targetScore || 800;
      document.getElementById('inputSpeechRate').value = String(s.speechRate || 0.95);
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
        userName: document.getElementById('inputUserName').value.trim() || 'Học viên TOEIC 800',
        startDate: document.getElementById('inputStartDate').value || window.ToeicStorage.todayStr(),
        targetScore: Math.max(450, Math.min(990, Number(document.getElementById('inputTargetScore').value) || 800)),
        speechRate: Number(document.getElementById('inputSpeechRate').value) || 0.95
      });
      closeModal();
      refreshBadges();
      navigate(currentView);
      toast('Đã lưu cài đặt thành công!');
    });

    document.getElementById('exportDataBtn').addEventListener('click', () => {
      window.ToeicStorage.exportJson();
      toast('Đã tải xuống file sao lưu JSON!');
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
          toast('Đã khôi phục dữ liệu thành công!');
        },
        (err) => {
          toast('Lỗi nhập file: ' + err.message);
        }
      );
      e.target.value = '';
    });

    document.getElementById('resetDataBtn').addEventListener('click', () => {
      if (confirm('Bạn có chắc chắn muốn xóa toàn bộ tiến độ học tập trên trình duyệt này không?')) {
        window.ToeicStorage.resetAll();
        closeModal();
        applyTheme();
        refreshBadges();
        navigate('dashboard');
        toast('Đã đặt lại toàn bộ dữ liệu!');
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
