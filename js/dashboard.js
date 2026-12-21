// Dashboard, 3-Month Roadmap, and History & Analytics views
window.ToeicDashboard = (function () {
  const PART_NAMES = {
    1: 'Part 1 (Photos)',
    2: 'Part 2 (Q&A)',
    3: 'Part 3 (Conv.)',
    4: 'Part 4 (Talks)',
    5: 'Part 5 (Sentences)',
    6: 'Part 6 (Texts)',
    7: 'Part 7 (Reading)'
  };

  function renderDashboard(container) {
    const state = window.ToeicStorage.getState();
    const stats = window.ToeicStorage.getAggregateStats(state);
    const dayNum = window.ToeicStorage.getDayNumber(state);
    const daysLeft = Math.max(0, (state.settings.targetDays || 90) - dayNum);
    const todayVocab = window.ToeicStorage.getTodayVocabCount(state);
    const todayExam = window.ToeicStorage.getTodayExamCount(state);
    const masteredCount = state.vocab.masteredIds.length;
    const totalVocab = window.TOEIC_ALL_VOCAB.length;
    const targetScore = state.settings.targetScore || 800;
    const estScore = stats.estimatedScore;
    const scorePct = estScore ? Math.min(100, Math.round((estScore / targetScore) * 100)) : 0;

    const nextDeckDay = Math.min(30, Math.max(1, ((dayNum - 1) % 30) + 1));
    const nextTest = window.TOEIC_TESTS.find((t) => !state.exams.results[t.id]) || window.TOEIC_TESTS[0];

    container.innerHTML = `
      <div class="stack-lg">
        <!-- Hero Banner -->
        <section class="hero-banner">
          <div>
            <h2>Welcome back, ${escapeHtml(state.settings.userName)}! 👋 Day ${dayNum} / ${state.settings.targetDays}</h2>
            <p><strong>${daysLeft} days</strong> remaining to reach your <strong>TOEIC ${targetScore}+</strong> goal. Complete 20 new words and 1 60-question practice test today!</p>
          </div>
          <div class="hero-actions">
            <button class="btn hero-btn-white" id="dashStartVocab">📚 Study Day ${nextDeckDay} Vocab (20)</button>
            <button class="btn hero-btn-glass" id="dashStartExam">📝 Start ${nextTest.title}</button>
          </div>
        </section>

        <!-- 4 KPI Cards -->
        <section class="grid-4">
          <div class="stat-card">
            <div class="stat-top">
              <span class="stat-label">Estimated TOEIC Score</span>
              <span class="stat-icon blue">🎯</span>
            </div>
            <div class="stat-value">${estScore !== null ? estScore : '--'} <span style="font-size:14px;font-weight:600;color:var(--text-muted)">/ ${targetScore}</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${scorePct}%"></div></div>
            <div class="stat-meta">${estScore !== null ? `${scorePct}% of target (avg of last 5 tests)` : 'Complete your first test to estimate score'}</div>
          </div>

          <div class="stat-card">
            <div class="stat-top">
              <span class="stat-label">Vocabulary Mastered</span>
              <span class="stat-icon green">📚</span>
            </div>
            <div class="stat-value">${masteredCount} <span style="font-size:14px;font-weight:600;color:var(--text-muted)">/ ${totalVocab}</span></div>
            <div class="progress-track"><div class="progress-fill green" style="width:${Math.round((masteredCount / totalVocab) * 100)}%"></div></div>
            <div class="stat-meta">Today: <strong>${todayVocab} / 20 words</strong> (${Math.min(100, Math.round((todayVocab / 20) * 100))}%)</div>
          </div>

          <div class="stat-card">
            <div class="stat-top">
              <span class="stat-label">60-Q Practice Tests Done</span>
              <span class="stat-icon violet">📝</span>
            </div>
            <div class="stat-value">${stats.completedTestsCount} <span style="font-size:14px;font-weight:600;color:var(--text-muted)">/ 30</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${Math.round((stats.completedTestsCount / 30) * 100)}%"></div></div>
            <div class="stat-meta">Total attempts: <strong>${stats.totalAttempts}</strong></div>
          </div>

          <div class="stat-card">
            <div class="stat-top">
              <span class="stat-label">90-Day Roadmap Progress</span>
              <span class="stat-icon amber">⏳</span>
            </div>
            <div class="stat-value">Day ${dayNum}</div>
            <div class="progress-track"><div class="progress-fill amber" style="width:${Math.round((dayNum / 90) * 100)}%"></div></div>
            <div class="stat-meta">Study streak: <strong>🔥 ${window.ToeicStorage.getStreak(state)} days</strong></div>
          </div>
        </section>

        <!-- Daily Mission & 7-Part Accuracy -->
        <section class="grid-2">
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">✅ Today's Missions (${window.ToeicStorage.todayStr()})</h3>
              <span class="muted-text" style="margin:0">${todayVocab >= 20 && todayExam >= 1 ? 'All goals achieved!' : 'In progress'}</span>
            </div>
            <div class="stack-lg" style="gap:12px">
              <div class="task-item ${todayVocab >= 20 ? 'done' : ''}">
                <div class="task-info">
                  <div class="task-check">${todayVocab >= 20 ? '✓' : '1'}</div>
                  <div>
                    <strong>Learn 20 New TOEIC Words</strong>
                    <div class="muted-text" style="margin:0">Today's progress: ${todayVocab} / 20 words</div>
                  </div>
                </div>
                <button class="btn btn-sm ${todayVocab >= 20 ? 'btn-secondary' : 'btn-primary'}" id="taskVocabBtn">
                  ${todayVocab >= 20 ? 'Review More' : 'Study Now'}
                </button>
              </div>

              <div class="task-item ${todayExam >= 1 ? 'done' : ''}">
                <div class="task-info">
                  <div class="task-check">${todayExam >= 1 ? '✓' : '2'}</div>
                  <div>
                    <strong>Complete 1 Practice Test (60 Qs, 7 Parts)</strong>
                    <div class="muted-text" style="margin:0">Completed today: ${todayExam} test(s)</div>
                  </div>
                </div>
                <button class="btn btn-sm ${todayExam >= 1 ? 'btn-secondary' : 'btn-primary'}" id="taskExamBtn">
                  ${todayExam >= 1 ? 'Take Another' : 'Start Test'}
                </button>
              </div>
            </div>

            <div class="divider"></div>
            <div class="card-header" style="margin-bottom:10px">
              <h3 class="card-title">📅 Last 30 Days Activity</h3>
              <span class="muted-text" style="margin:0">1 square = 1 day</span>
            </div>
            ${renderHeatmap(state)}
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">📊 Accuracy by Part (1 → 7)</h3>
              <span class="muted-text" style="margin:0">Official TOEIC Breakdown</span>
            </div>
            <div>
              ${[1, 2, 3, 4, 5, 6, 7]
                .map((p) => {
                  const pt = stats.partTotals[p];
                  const pct = pt.total > 0 ? Math.round((pt.correct / pt.total) * 100) : 0;
                  const colorClass = pct >= 80 ? 'green' : pct >= 60 ? '' : 'amber';
                  return `
                    <div class="part-row">
                      <span class="part-name">${PART_NAMES[p]}</span>
                      <div class="progress-track">
                        <div class="progress-fill ${colorClass}" style="width:${pct}%"></div>
                      </div>
                      <span class="part-pct">${pt.total > 0 ? pct + '%' : '--'}</span>
                    </div>
                  `;
                })
                .join('')}
            </div>
            <div class="divider"></div>
            <div class="muted-text" style="margin:0">
              💡 <strong>800+ Tip:</strong> Aim for ≥ 80% accuracy in Parts 1, 2, and 5, and ≥ 75% in Parts 3, 4, 6, and 7.
            </div>
          </div>
        </section>

        <!-- Score Progression Chart -->
        <section class="card">
          <div class="card-header">
            <h3 class="card-title">📈 TOEIC Score Progression</h3>
            <span class="muted-text" style="margin:0">Target: ${targetScore} pts</span>
          </div>
          ${renderScoreChart(stats.allAttempts, targetScore)}
        </section>
      </div>
    `;

    document.getElementById('dashStartVocab').addEventListener('click', () => {
      window.ToeicApp.navigate('vocab', { day: nextDeckDay });
    });
    document.getElementById('taskVocabBtn').addEventListener('click', () => {
      window.ToeicApp.navigate('vocab', { day: nextDeckDay });
    });
    document.getElementById('dashStartExam').addEventListener('click', () => {
      window.ToeicApp.navigate('exams', { startTestId: nextTest.id });
    });
    document.getElementById('taskExamBtn').addEventListener('click', () => {
      window.ToeicApp.navigate('exams');
    });
  }

  function renderHeatmap(state) {
    const cells = [];
    const d = new Date(window.ToeicStorage.todayStr() + 'T00:00:00');
    d.setDate(d.getDate() - 29);
    for (let i = 0; i < 30; i++) {
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const act = state.activity[key] || { vocabCount: 0, examCount: 0 };
      let lvl = '';
      if (act.vocabCount >= 20 && act.examCount >= 1) lvl = 'lvl-4';
      else if (act.examCount >= 1 || act.vocabCount >= 15) lvl = 'lvl-3';
      else if (act.vocabCount >= 5) lvl = 'lvl-2';
      else if (act.vocabCount > 0) lvl = 'lvl-1';
      cells.push(`<div class="heat-cell ${lvl}" title="${key}: ${act.vocabCount} words, ${act.examCount} test(s)"></div>`);
      d.setDate(d.getDate() + 1);
    }
    return `<div class="heatmap-grid">${cells.join('')}</div>`;
  }

  function renderScoreChart(attempts, targetScore) {
    if (!attempts.length) {
      return `<div class="muted-text" style="text-align:center;padding:28px 0">No test history yet. Complete Practice Test #01 to start tracking your score curve!</div>`;
    }
    const recent = attempts.slice(-12);
    const w = 760;
    const h = 210;
    const padL = 44;
    const padR = 20;
    const padT = 18;
    const padB = 32;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const yFor = (score) => padT + plotH - (Math.max(0, Math.min(990, score)) / 990) * plotH;
    const xFor = (i) => (recent.length === 1 ? padL + plotW / 2 : padL + (i / (recent.length - 1)) * plotW);

    const points = recent.map((a, i) => `${xFor(i).toFixed(1)},${yFor(a.totalScore).toFixed(1)}`).join(' ');
    const targetY = yFor(targetScore).toFixed(1);

    return `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block">
        ${[200, 400, 600, 800, 990]
          .map(
            (s) => `
          <line x1="${padL}" y1="${yFor(s)}" x2="${w - padR}" y2="${yFor(s)}" stroke="var(--border)" stroke-dasharray="3,3" />
          <text x="${padL - 8}" y="${yFor(s) + 4}" text-anchor="end" fill="var(--text-muted)" font-size="11">${s}</text>
        `
          )
          .join('')}
        <line x1="${padL}" y1="${targetY}" x2="${w - padR}" y2="${targetY}" stroke="#10b981" stroke-width="2" stroke-dasharray="6,4" />
        <text x="${w - padR - 4}" y="${Number(targetY) - 6}" text-anchor="end" fill="#10b981" font-size="11" font-weight="700">Target ${targetScore}</text>
        <polyline points="${points}" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        ${recent
          .map(
            (a, i) => `
          <circle cx="${xFor(i)}" cy="${yFor(a.totalScore)}" r="5" fill="var(--primary)" stroke="var(--surface)" stroke-width="2" />
          <text x="${xFor(i)}" y="${yFor(a.totalScore) - 10}" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${a.totalScore}</text>
          <text x="${xFor(i)}" y="${h - 10}" text-anchor="middle" fill="var(--text-muted)" font-size="10">Test #${a.testId}</text>
        `
          )
          .join('')}
      </svg>
    `;
  }

  function renderRoadmap(container) {
    const state = window.ToeicStorage.getState();
    const mastered = new Set(state.vocab.masteredIds);

    const phases = [
      {
        num: 1,
        cls: '',
        title: 'Month 1 (Days 1–30): Foundation 550 – 650',
        desc: 'Master 200 core workplace words (Days 1–10), key Part 5–6 grammar patterns, and Part 1–2 listening reflexes across Practice Tests #01–#10.',
        vocabDays: [1, 10],
        testIds: [1, 10]
      },
      {
        num: 2,
        cls: 'p2',
        title: 'Month 2 (Days 31–60): Acceleration 650 – 750',
        desc: 'Expand with 200 commerce & HR words (Days 11–20), sharpen Part 3–4 listening comprehension, and build Part 7 single-passage speed across Tests #11–#20.',
        vocabDays: [11, 20],
        testIds: [11, 20]
      },
      {
        num: 3,
        cls: 'p3',
        title: 'Month 3 (Days 61–90): Mastery TOEIC 800+',
        desc: 'Conquer 200 advanced finance & management words (Days 21–30), indirect-answer traps, and Part 7 double-passage cross-referencing across Tests #21–#30.',
        vocabDays: [21, 30],
        testIds: [21, 30]
      }
    ];

    container.innerHTML = `
      <div class="stack-lg">
        <div class="card">
          <h2 class="card-title" style="margin-bottom:6px">🗺️ 90-Day Roadmap to TOEIC 800+</h2>
          <p class="muted-text" style="margin:0">Daily routine: <strong>20 new vocabulary words</strong> (15–20 mins) + <strong>1 60-question 7-Part practice test</strong> (36 mins timed + 20 mins detailed error review).</p>
        </div>

        <div class="grid-3">
          ${phases
            .map((p) => {
              let vDone = 0;
              for (let d = p.vocabDays[0]; d <= p.vocabDays[1]; d++) {
                const deck = window.TOEIC_VOCAB_DECKS[d - 1];
                vDone += deck.words.filter((w) => mastered.has(w.id)).length;
              }
              let tDone = 0;
              for (let id = p.testIds[0]; id <= p.testIds[1]; id++) {
                if (state.exams.results[id]) tDone++;
              }
              return `
                <div class="card phase-card ${p.cls}">
                  <span class="level-pill m${p.num}">Phase ${p.num}</span>
                  <h3 style="margin:10px 0 8px;font-size:16px">${p.title}</h3>
                  <p class="muted-text">${p.desc}</p>
                  <div style="margin-top:14px">
                    <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:600;margin-bottom:4px">
                      <span>Vocabulary (Days ${p.vocabDays[0]}–${p.vocabDays[1]})</span>
                      <span>${vDone} / 200</span>
                    </div>
                    <div class="progress-track"><div class="progress-fill green" style="width:${Math.round((vDone / 200) * 100)}%"></div></div>
                  </div>
                  <div style="margin-top:12px">
                    <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:600;margin-bottom:4px">
                      <span>Practice Tests (#${p.testIds[0]}–#${p.testIds[1]})</span>
                      <span>${tDone} / 10</span>
                    </div>
                    <div class="progress-track"><div class="progress-fill" style="width:${Math.round((tDone / 10) * 100)}%"></div></div>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>

        <div class="card">
          <h3 class="card-title" style="margin-bottom:12px">📋 60-Question Daily Practice Test Blueprint (Proportional 7-Part TOEIC Format)</h3>
          <div style="overflow-x:auto">
            <table class="vocab-table">
              <thead>
                <tr>
                  <th>Section</th>
                  <th>Part</th>
                  <th>Task Type</th>
                  <th>Full TOEIC (200 Qs)</th>
                  <th>Daily Test (60 Qs)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Listening</td><td><strong>Part 1</strong></td><td>Photographs</td><td>6 questions</td><td><strong>2 questions</strong> (Q1–Q2)</td></tr>
                <tr><td>Listening</td><td><strong>Part 2</strong></td><td>Question–Response</td><td>25 questions</td><td><strong>7 questions</strong> (Q3–Q9)</td></tr>
                <tr><td>Listening</td><td><strong>Part 3</strong></td><td>Short Conversations</td><td>39 questions</td><td><strong>12 questions</strong> (4 sets × 3 Qs, Q10–Q21)</td></tr>
                <tr><td>Listening</td><td><strong>Part 4</strong></td><td>Short Talks</td><td>30 questions</td><td><strong>9 questions</strong> (3 sets × 3 Qs, Q22–Q30)</td></tr>
                <tr><td>Reading</td><td><strong>Part 5</strong></td><td>Incomplete Sentences</td><td>30 questions</td><td><strong>10 questions</strong> (Q31–Q40)</td></tr>
                <tr><td>Reading</td><td><strong>Part 6</strong></td><td>Text Completion</td><td>16 questions</td><td><strong>8 questions</strong> (2 passages × 4 Qs, Q41–Q48)</td></tr>
                <tr><td>Reading</td><td><strong>Part 7</strong></td><td>Reading Comprehension (Single & Double)</td><td>54 questions</td><td><strong>12 questions</strong> (3+4+5 Qs, Q49–Q60)</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderHistory(container) {
    const state = window.ToeicStorage.getState();
    const stats = window.ToeicStorage.getAggregateStats(state);
    const rows = stats.allAttempts.slice().reverse();

    container.innerHTML = `
      <div class="stack-lg">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">📈 Test History (${rows.length} attempts)</h2>
            <button class="btn btn-sm btn-primary" id="histGoExams">+ Take New Test</button>
          </div>
          ${
            rows.length === 0
              ? '<p class="muted-text">You have not completed any practice tests yet. Start with Practice Test #01!</p>'
              : `
                <div style="overflow-x:auto">
                  <table class="vocab-table">
                    <thead>
                      <tr>
                        <th>Test</th>
                        <th>Date</th>
                        <th>Correct</th>
                        <th>Listening</th>
                        <th>Reading</th>
                        <th>Scaled Score</th>
                        <th>Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${rows
                        .map((a) => {
                          const d = new Date(a.date);
                          const dateFmt = `${d.toLocaleDateString('en-US')} ${d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
                          const mins = Math.floor((a.durationSec || 0) / 60);
                          const secs = (a.durationSec || 0) % 60;
                          return `
                            <tr>
                              <td><strong>Practice Test #${String(a.testId).padStart(2, '0')}</strong></td>
                              <td>${dateFmt}</td>
                              <td>${a.correct} / ${a.total} (${Math.round((a.correct / a.total) * 100)}%)</td>
                              <td>${a.listeningScore}</td>
                              <td>${a.readingScore}</td>
                              <td><strong style="color:var(--primary)">${a.totalScore}</strong></td>
                              <td>${mins}m ${secs}s</td>
                            </tr>
                          `;
                        })
                        .join('')}
                    </tbody>
                  </table>
                </div>
              `
          }
        </div>
      </div>
    `;

    document.getElementById('histGoExams').addEventListener('click', () => {
      window.ToeicApp.navigate('exams');
    });
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  return {
    renderDashboard,
    renderRoadmap,
    renderHistory
  };
})();
