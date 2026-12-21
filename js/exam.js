// TOEIC 30 Practice Tests Directory & 60-Question Exam Simulator (Parts 1–7)
window.ToeicExam = (function () {
  const PART_LABELS = {
    1: 'Part 1: Photographs',
    2: 'Part 2: Question–Response',
    3: 'Part 3: Short Conversations',
    4: 'Part 4: Short Talks',
    5: 'Part 5: Incomplete Sentences',
    6: 'Part 6: Text Completion',
    7: 'Part 7: Reading Comprehension'
  };

  let mode = 'list'; // 'list' | 'taking' | 'review'
  let phaseFilter = 'all';
  let activeTest = null;
  let answers = {};
  let currentIndex = 0;
  let remainingSec = 36 * 60;
  let startTimestamp = null;
  let timerId = null;
  let showLiveTranscript = false;
  let lastResult = null;
  let rootEl = null;

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function render(container, opts = {}) {
    rootEl = container;
    if (opts && opts.startTestId) {
      startTest(opts.startTestId);
      return;
    }
    if (mode === 'taking' && activeTest) {
      renderExamRunner(container);
    } else if (mode === 'review' && activeTest && lastResult) {
      renderReview(container);
    } else {
      stopTimer();
      window.ToeicSpeech.stop();
      mode = 'list';
      renderTestList(container);
    }
  }

  function renderTestList(container) {
    const state = window.ToeicStorage.getState();
    const results = state.exams.results || {};
    const inProg = state.exams.inProgress;

    const filtered = window.TOEIC_TESTS.filter(
      (t) => phaseFilter === 'all' || String(t.phase) === phaseFilter
    );

    container.innerHTML = `
      <div class="stack-lg">
        ${
          inProg
            ? `
          <div class="card" style="border-color:var(--primary);background:var(--primary-soft)">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
              <div>
                <strong>⏸️ Unfinished Test: Practice Test #${String(inProg.testId).padStart(2, '0')}</strong>
                <div class="muted-text" style="margin:2px 0 0">Answered ${Object.keys(inProg.answers || {}).length} / 60 questions • ${formatTime(inProg.remainingSec || 0)} left</div>
              </div>
              <div style="display:flex;gap:8px">
                <button class="btn btn-primary btn-sm" id="resumeInProgBtn">▶ Resume Test</button>
                <button class="btn btn-secondary btn-sm" id="discardInProgBtn">Discard</button>
              </div>
            </div>
          </div>
        `
            : ''
        }

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
            <div>
              <h2 class="card-title">📝 30 TOEIC Practice Tests (60 Questions Each — Official 7-Part Format)</h2>
              <p class="muted-text" style="margin:4px 0 0">Each test includes 30 Listening questions (Parts 1–4 with Web Speech audio) + 30 Reading questions (Parts 5–7) • 36 mins • Scaled to 990.</p>
            </div>
            <div class="tabs">
              <button class="tab-btn ${phaseFilter === 'all' ? 'active' : ''}" data-phase="all">All (30)</button>
              <button class="tab-btn ${phaseFilter === '1' ? 'active' : ''}" data-phase="1">Month 1 (#01–#10)</button>
              <button class="tab-btn ${phaseFilter === '2' ? 'active' : ''}" data-phase="2">Month 2 (#11–#20)</button>
              <button class="tab-btn ${phaseFilter === '3' ? 'active' : ''}" data-phase="3">Month 3 (#21–#30)</button>
            </div>
          </div>
        </div>

        <div class="test-grid">
          ${filtered
            .map((test) => {
              const res = results[test.id];
              const done = !!res;
              return `
                <div class="test-card">
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <span class="level-pill m${test.phase}">Month ${test.phase} • ${test.targetBand}</span>
                    ${done ? `<span style="font-size:12px;font-weight:700;color:var(--emerald)">✓ Done (${res.attempts.length}x)</span>` : '<span class="muted-text" style="margin:0;font-size:12px">Not started</span>'}
                  </div>
                  <div>
                    <h3 style="margin:0 0 4px;font-size:16px">${test.title}</h3>
                    <div class="muted-text" style="margin:0">${test.theme}</div>
                  </div>
                  <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--text-muted);padding:8px 10px;background:var(--surface-alt);border-radius:8px">
                    <span>📋 60 Qs (P1–P7)</span>
                    <span>⏱️ 36 mins</span>
                    <span>🏆 ${done ? res.bestScore + ' pts' : '--'}</span>
                  </div>
                  <div style="display:flex;gap:8px;margin-top:auto">
                    <button class="btn btn-primary btn-sm start-test-btn" style="flex:1" data-id="${test.id}">
                      ${done ? '🔄 Retake' : '▶ Start Test'}
                    </button>
                    ${done ? `<button class="btn btn-secondary btn-sm review-last-btn" data-id="${test.id}">Review</button>` : ''}
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;

    if (inProg) {
      document.getElementById('resumeInProgBtn').addEventListener('click', () => resumeTest(inProg));
      document.getElementById('discardInProgBtn').addEventListener('click', () => {
        window.ToeicStorage.clearInProgress();
        renderTestList(container);
      });
    }

    container.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        phaseFilter = btn.dataset.phase;
        renderTestList(container);
      });
    });

    container.querySelectorAll('.start-test-btn').forEach((btn) => {
      btn.addEventListener('click', () => startTest(Number(btn.dataset.id)));
    });

    container.querySelectorAll('.review-last-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.id);
        const test = window.TOEIC_TESTS.find((t) => t.id === id);
        const res = results[id];
        if (test && res && res.attempts.length) {
          activeTest = test;
          lastResult = res.attempts[0];
          answers = lastResult.answers || {};
          currentIndex = 0;
          mode = 'review';
          renderReview(container);
        }
      });
    });
  }

  function startTest(testId) {
    const test = window.TOEIC_TESTS.find((t) => t.id === testId);
    if (!test) return;
    stopTimer();
    window.ToeicSpeech.stop();
    activeTest = test;
    answers = {};
    currentIndex = 0;
    remainingSec = test.durationMinutes * 60;
    startTimestamp = Date.now();
    showLiveTranscript = false;
    mode = 'taking';
    persistProgress();
    startCountdown();
    renderExamRunner(rootEl);
  }

  function resumeTest(inProg) {
    const test = window.TOEIC_TESTS.find((t) => t.id === inProg.testId);
    if (!test) return;
    stopTimer();
    window.ToeicSpeech.stop();
    activeTest = test;
    answers = inProg.answers || {};
    currentIndex = inProg.currentIndex || 0;
    remainingSec = Math.max(30, inProg.remainingSec || test.durationMinutes * 60);
    startTimestamp = Date.now();
    showLiveTranscript = false;
    mode = 'taking';
    startCountdown();
    renderExamRunner(rootEl);
  }

  function persistProgress() {
    if (!activeTest || mode !== 'taking') return;
    window.ToeicStorage.saveInProgress({
      testId: activeTest.id,
      answers,
      currentIndex,
      remainingSec
    });
  }

  function startCountdown() {
    stopTimer();
    timerId = setInterval(() => {
      if (mode !== 'taking') {
        stopTimer();
        return;
      }
      remainingSec--;
      const timerEl = document.getElementById('examTimerDisplay');
      if (timerEl) {
        timerEl.textContent = formatTime(remainingSec);
        timerEl.classList.toggle('warning', remainingSec <= 300);
      }
      if (remainingSec % 15 === 0) persistProgress();
      if (remainingSec <= 0) {
        stopTimer();
        window.ToeicApp.toast('Time is up! Grading your test...');
        submitExam();
      }
    }, 1000);
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function playQuestionAudio(q, statusEl) {
    if (!window.ToeicSpeech.supported) {
      window.ToeicApp.toast('Web Speech API is not supported in this browser. Toggle Transcript to practice.');
      return;
    }
    if (statusEl) statusEl.textContent = '🔊 Playing audio...';
    const done = () => {
      if (statusEl) statusEl.textContent = '✓ Finished — Click to replay';
    };

    if (q.part === 1) {
      const seq = q.audioStatements.map((st, idx) => ({
        text: `Statement ${String.fromCharCode(65 + idx)}. ${st}`,
        gender: idx % 2 === 0 ? 'M' : 'F',
        pauseMs: 950
      }));
      window.ToeicSpeech.speakSequence(seq, null, done);
    } else if (q.part === 2) {
      const seq = [
        { text: q.audioQuestion, gender: 'M', pauseMs: 1050 },
        ...q.audioStatements.map((st, idx) => ({
          text: `${String.fromCharCode(65 + idx)}. ${st}`,
          gender: 'F',
          pauseMs: 850
        }))
      ];
      window.ToeicSpeech.speakSequence(seq, null, done);
    } else if (q.part === 3) {
      const seq = q.turns.map((turn) => ({
        text: turn.t,
        gender: turn.s === 'M' ? 'M' : 'F',
        pauseMs: 550
      }));
      window.ToeicSpeech.speakSequence(seq, null, done);
    } else if (q.part === 4) {
      window.ToeicSpeech.speakText(q.transcript, { gender: q.gender || 'F', sentencePauseMs: 420, onEnd: done });
    }
  }

  function renderExamRunner(container) {
    const q = activeTest.questions[currentIndex];
    const answeredCount = Object.keys(answers).length;
    const isListening = q.section === 'listening';

    container.innerHTML = `
      <div>
        <div class="exam-header-bar">
          <div>
            <strong>${activeTest.title}: ${activeTest.theme}</strong>
            <div class="muted-text" style="margin:0">Answered: <strong>${answeredCount} / 60</strong> • Current: <strong>Q${q.num}</strong></div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <div class="timer-box ${remainingSec <= 300 ? 'warning' : ''}" id="examTimerDisplay">${formatTime(remainingSec)}</div>
            <button class="btn btn-secondary btn-sm" id="pauseExamBtn">⏸️ Save & Exit</button>
            <button class="btn btn-emerald btn-sm" id="submitExamBtn">✓ Submit (${answeredCount}/60)</button>
          </div>
        </div>

        <div class="exam-layout">
          <div class="question-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
              <span class="part-banner" style="margin:0">${PART_LABELS[q.part]} ${q.groupRange ? `• ${q.groupRange}` : ''}</span>
              <span class="muted-text" style="margin:0">Question ${q.num} / 60</span>
            </div>

            ${
              q.part === 1
                ? `<div class="scene-wrapper">${window.ToeicScenes.render(q.scene, q.caption)}</div>`
                : ''
            }

            ${
              isListening
                ? `
              <div class="audio-player-bar">
                <button class="btn btn-primary btn-sm" id="playAudioBtn">🔊 Play Audio (Part ${q.part})</button>
                <button class="btn btn-secondary btn-sm" id="stopAudioBtn">⏹ Stop</button>
                <select id="inlineSpeedSelect" class="btn-ghost btn-sm" title="Adjust playback speed">
                  ${[0.7, 0.8, 0.85, 0.95, 1.05]
                    .map((r) => `<option value="${r}" ${window.ToeicSpeech.getRate() === r ? 'selected' : ''}>${r.toFixed(2)}x</option>`)
                    .join('')}
                </select>
                <button class="btn btn-ghost btn-sm" id="toggleTranscriptBtn">${showLiveTranscript ? '🙈 Hide Transcript' : '📄 Show Transcript'}</button>
                <span class="muted-text" id="audioStatusText" style="margin:0;margin-left:auto">Voice: ${window.ToeicSpeech.getActiveVoiceLabel()}</span>
              </div>
              ${showLiveTranscript ? `<div class="transcript-box"><strong>Transcript:</strong>\n${q.transcript}</div>` : ''}
            `
                : ''
            }

            ${
              q.part === 6
                ? `<div class="passage-box"><div class="passage-title">${q.groupTitle}</div>${q.passage}</div>`
                : ''
            }

            ${
              q.part === 7 && !q.isDouble
                ? `<div class="passage-box"><div class="passage-title">${q.groupTitle}</div>${q.passage}</div>`
                : ''
            }

            ${
              q.part === 7 && q.isDouble
                ? `
              <div class="passage-box"><div class="passage-title">${q.passage1Title}</div>${q.passage1}</div>
              <div class="passage-box" style="border-left-color:var(--violet)"><div class="passage-title" style="color:var(--violet)">${q.passage2Title}</div>${q.passage2}</div>
            `
                : ''
            }

            <div style="font-size:16px;font-weight:700;margin-top:8px">
              Q${q.num}. ${q.question || q.prompt}
            </div>

            <div class="options-list">
              ${q.options
                .map((opt, idx) => {
                  const selected = answers[q.num] === idx;
                  return `
                    <button class="option-btn ${selected ? 'selected' : ''}" data-idx="${idx}">
                      <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
                      <span>${opt}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>

            <div style="display:flex;justify-content:space-between;margin-top:22px;padding-top:16px;border-top:1px solid var(--border)">
              <button class="btn btn-secondary" id="prevQBtn" ${currentIndex === 0 ? 'disabled' : ''}>← Previous</button>
              <button class="btn btn-primary" id="nextQBtn" ${currentIndex === activeTest.questions.length - 1 ? 'disabled' : ''}>Next →</button>
            </div>
          </div>

          <aside class="q-palette">
            <strong style="font-size:14px">Question Navigator (60 Qs)</strong>
            <div class="muted-text" style="margin:4px 0 8px;font-size:12px">Listening: 1–30 • Reading: 31–60</div>
            <div class="q-palette-grid">
              ${activeTest.questions
                .map((item, idx) => {
                  const cls = [
                    'q-dot',
                    idx === currentIndex ? 'current' : '',
                    answers[item.num] !== undefined ? 'answered' : ''
                  ].join(' ');
                  return `<button class="${cls}" data-goto="${idx}">${item.num}</button>`;
                })
                .join('')}
            </div>
          </aside>
        </div>
      </div>
    `;

    const audioStatus = document.getElementById('audioStatusText');
    const playBtn = document.getElementById('playAudioBtn');
    if (playBtn) {
      playBtn.addEventListener('click', () => playQuestionAudio(q, audioStatus));
    }
    const stopBtn = document.getElementById('stopAudioBtn');
    if (stopBtn) {
      stopBtn.addEventListener('click', () => {
        window.ToeicSpeech.stop();
        if (audioStatus) audioStatus.textContent = 'Audio stopped';
      });
    }
    const speedSel = document.getElementById('inlineSpeedSelect');
    if (speedSel) {
      speedSel.addEventListener('change', (e) => {
        const nextRate = Number(e.target.value) || 0.85;
        window.ToeicStorage.updateSettings({ speechRate: nextRate });
        window.ToeicApp.toast(`Audio speed set to ${nextRate.toFixed(2)}x`);
      });
    }
    const trBtn = document.getElementById('toggleTranscriptBtn');
    if (trBtn) {
      trBtn.addEventListener('click', () => {
        showLiveTranscript = !showLiveTranscript;
        renderExamRunner(container);
      });
    }

    container.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        answers[q.num] = Number(btn.dataset.idx);
        persistProgress();
        renderExamRunner(container);
      });
    });

    document.getElementById('prevQBtn').addEventListener('click', () => {
      if (currentIndex > 0) {
        window.ToeicSpeech.stop();
        currentIndex--;
        persistProgress();
        renderExamRunner(container);
      }
    });

    document.getElementById('nextQBtn').addEventListener('click', () => {
      if (currentIndex < activeTest.questions.length - 1) {
        window.ToeicSpeech.stop();
        currentIndex++;
        persistProgress();
        renderExamRunner(container);
      }
    });

    container.querySelectorAll('[data-goto]').forEach((dot) => {
      dot.addEventListener('click', () => {
        window.ToeicSpeech.stop();
        currentIndex = Number(dot.dataset.goto);
        persistProgress();
        renderExamRunner(container);
      });
    });

    document.getElementById('pauseExamBtn').addEventListener('click', () => {
      stopTimer();
      window.ToeicSpeech.stop();
      persistProgress();
      mode = 'list';
      window.ToeicApp.toast('Test progress saved in your browser!');
      renderTestList(container);
    });

    document.getElementById('submitExamBtn').addEventListener('click', () => {
      const unanswered = 60 - Object.keys(answers).length;
      if (unanswered > 0) {
        const ok = confirm(`You still have ${unanswered} unanswered question(s). Submit now?`);
        if (!ok) return;
      }
      submitExam();
    });
  }

  function submitExam() {
    stopTimer();
    window.ToeicSpeech.stop();

    let listeningCorrect = 0;
    let listeningTotal = 0;
    let readingCorrect = 0;
    let readingTotal = 0;
    const partStats = {};
    for (let p = 1; p <= 7; p++) partStats[p] = { correct: 0, total: 0 };

    activeTest.questions.forEach((q) => {
      partStats[q.part].total++;
      const isRight = answers[q.num] === q.answer;
      if (isRight) partStats[q.part].correct++;
      if (q.section === 'listening') {
        listeningTotal++;
        if (isRight) listeningCorrect++;
      } else {
        readingTotal++;
        if (isRight) readingCorrect++;
      }
    });

    const scores = window.ToeicStorage.convertToToeicScore(
      listeningCorrect,
      listeningTotal,
      readingCorrect,
      readingTotal
    );

    const durationSec = Math.max(1, activeTest.durationMinutes * 60 - remainingSec);
    const attempt = {
      correct: listeningCorrect + readingCorrect,
      total: activeTest.questions.length,
      listeningCorrect,
      readingCorrect,
      listeningScore: scores.listeningScore,
      readingScore: scores.readingScore,
      totalScore: scores.totalScore,
      durationSec,
      partStats,
      answers: { ...answers }
    };

    window.ToeicStorage.saveExamAttempt(activeTest.id, attempt);
    window.ToeicApp.refreshBadges();
    lastResult = attempt;
    currentIndex = 0;
    mode = 'review';
    renderReview(rootEl);
  }

  function renderReview(container) {
    const q = activeTest.questions[currentIndex];
    const userAns = answers[q.num];
    const isCorrect = userAns === q.answer;
    const displayOpts = q.reviewOptions || q.options;

    container.innerHTML = `
      <div class="stack-lg">
        <!-- Score Summary Banner -->
        <div class="hero-banner">
          <div>
            <h2>🏆 ${activeTest.title} Score: ${lastResult.totalScore} / 990</h2>
            <p>Correct: <strong>${lastResult.correct} / ${lastResult.total}</strong> • Listening: <strong>${lastResult.listeningScore}</strong> (${lastResult.listeningCorrect}/30) • Reading: <strong>${lastResult.readingScore}</strong> (${lastResult.readingCorrect}/30)</p>
          </div>
          <div class="hero-actions">
            <button class="btn hero-btn-white" id="backToTestsBtn">← All 30 Tests</button>
            <button class="btn hero-btn-glass" id="retakeExamBtn">🔄 Retake Test</button>
          </div>
        </div>

        <!-- Detailed Review Layout -->
        <div class="exam-layout">
          <div class="question-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
              <span class="part-banner" style="margin:0">${PART_LABELS[q.part]}</span>
              <span class="level-pill ${isCorrect ? 'm1' : ''}" style="${isCorrect ? '' : 'background:var(--rose-soft);color:var(--rose)'}">
                ${isCorrect ? '✓ Correct' : userAns === undefined ? '○ Unanswered' : '✕ Incorrect'}
              </span>
            </div>

            ${q.part === 1 ? `<div class="scene-wrapper">${window.ToeicScenes.render(q.scene, q.caption)}</div>` : ''}

            ${
              q.section === 'listening'
                ? `
              <div class="audio-player-bar">
                <button class="btn btn-primary btn-sm" id="reviewPlayAudio">🔊 Replay Audio</button>
                <button class="btn btn-secondary btn-sm" id="reviewStopAudio">⏹ Stop</button>
              </div>
              <div class="transcript-box"><strong>📄 Transcript:</strong>\n${q.transcript}</div>
            `
                : ''
            }

            ${q.part === 6 || (q.part === 7 && !q.isDouble) ? `<div class="passage-box"><div class="passage-title">${q.groupTitle}</div>${q.passage}</div>` : ''}
            ${
              q.part === 7 && q.isDouble
                ? `
              <div class="passage-box"><div class="passage-title">${q.passage1Title}</div>${q.passage1}</div>
              <div class="passage-box" style="border-left-color:var(--violet)"><div class="passage-title" style="color:var(--violet)">${q.passage2Title}</div>${q.passage2}</div>
            `
                : ''
            }

            <div style="font-size:16px;font-weight:700;margin-top:12px">
              Q${q.num}. ${q.question || q.prompt}
            </div>

            <div class="options-list">
              ${displayOpts
                .map((opt, idx) => {
                  let cls = 'option-btn';
                  if (idx === q.answer) cls += ' correct';
                  else if (idx === userAns && userAns !== q.answer) cls += ' wrong';
                  return `
                    <button class="${cls}" disabled>
                      <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
                      <span>${opt}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>

            <div class="explanation-box">
              <strong>💡 Explanation (Answer ${String.fromCharCode(65 + q.answer)}):</strong><br/>
              ${q.explanation}
            </div>

            <div style="display:flex;justify-content:space-between;margin-top:20px;padding-top:14px;border-top:1px solid var(--border)">
              <button class="btn btn-secondary" id="revPrevBtn" ${currentIndex === 0 ? 'disabled' : ''}>← Previous</button>
              <button class="btn btn-primary" id="revNextBtn" ${currentIndex === activeTest.questions.length - 1 ? 'disabled' : ''}>Next →</button>
            </div>
          </div>

          <aside class="q-palette">
            <strong style="font-size:14px">Answer Key & Review (60 Qs)</strong>
            <div class="muted-text" style="margin:4px 0 8px;font-size:12px">Green: Correct • Red: Wrong / Skipped</div>
            <div class="q-palette-grid">
              ${activeTest.questions
                .map((item, idx) => {
                  const ok = answers[item.num] === item.answer;
                  const cls = ['q-dot', ok ? 'correct' : 'wrong', idx === currentIndex ? 'current' : ''].join(' ');
                  return `<button class="${cls}" data-revgoto="${idx}">${item.num}</button>`;
                })
                .join('')}
            </div>
          </aside>
        </div>
      </div>
    `;

    document.getElementById('backToTestsBtn').addEventListener('click', () => {
      window.ToeicSpeech.stop();
      mode = 'list';
      renderTestList(container);
    });
    document.getElementById('retakeExamBtn').addEventListener('click', () => startTest(activeTest.id));

    const playBtn = document.getElementById('reviewPlayAudio');
    if (playBtn) playBtn.addEventListener('click', () => playQuestionAudio(q, null));
    const stopBtn = document.getElementById('reviewStopAudio');
    if (stopBtn) stopBtn.addEventListener('click', () => window.ToeicSpeech.stop());

    document.getElementById('revPrevBtn').addEventListener('click', () => {
      if (currentIndex > 0) {
        window.ToeicSpeech.stop();
        currentIndex--;
        renderReview(container);
      }
    });
    document.getElementById('revNextBtn').addEventListener('click', () => {
      if (currentIndex < activeTest.questions.length - 1) {
        window.ToeicSpeech.stop();
        currentIndex++;
        renderReview(container);
      }
    });
    container.querySelectorAll('[data-revgoto]').forEach((dot) => {
      dot.addEventListener('click', () => {
        window.ToeicSpeech.stop();
        currentIndex = Number(dot.dataset.revgoto);
        renderReview(container);
      });
    });
  }

  return { render };
})();
