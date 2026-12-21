// Dashboard, 3-Month Roadmap, and History & Analytics views
window.ToeicDashboard = (function () {
  const PART_NAMES = {
    1: 'Part 1 (Tranh)',
    2: 'Part 2 (Hỏi-Đáp)',
    3: 'Part 3 (Hội thoại)',
    4: 'Part 4 (Bài nói)',
    5: 'Part 5 (Điền câu)',
    6: 'Part 6 (Điền đoạn)',
    7: 'Part 7 (Đọc hiểu)'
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

    // Determine recommended next deck and next test
    const nextDeckDay = Math.min(30, Math.max(1, ((dayNum - 1) % 30) + 1));
    const nextTest = window.TOEIC_TESTS.find((t) => !state.exams.results[t.id]) || window.TOEIC_TESTS[0];

    container.innerHTML = `
      <div class="stack-lg">
        <!-- Hero Banner -->
        <section class="hero-banner">
          <div>
            <h2>Chào ${escapeHtml(state.settings.userName)}! 👋 Ngày ${dayNum} / ${state.settings.targetDays}</h2>
            <p>Còn <strong>${daysLeft} ngày</strong> để chinh phục mục tiêu <strong>TOEIC ${targetScore}+</strong>. Hãy hoàn thành 20 từ vựng và 1 bộ đề 60 câu hôm nay!</p>
          </div>
          <div class="hero-actions">
            <button class="btn hero-btn-white" id="dashStartVocab">📚 Học 20 từ Ngày ${nextDeckDay}</button>
            <button class="btn hero-btn-glass" id="dashStartExam">📝 Làm ${nextTest.title}</button>
          </div>
        </section>

        <!-- 4 KPI Cards -->
        <section class="grid-4">
          <div class="stat-card">
            <div class="stat-top">
              <span class="stat-label">Điểm TOEIC ước tính</span>
              <span class="stat-icon blue">🎯</span>
            </div>
            <div class="stat-value">${estScore !== null ? estScore : '--'} <span style="font-size:14px;font-weight:600;color:var(--text-muted)">/ ${targetScore}</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${scorePct}%"></div></div>
            <div class="stat-meta">${estScore !== null ? `Đạt ${scorePct}% mục tiêu (TB 5 đề gần nhất)` : 'Làm đề đầu tiên để ước tính điểm'}</div>
          </div>

          <div class="stat-card">
            <div class="stat-top">
              <span class="stat-label">Từ vựng đã thuộc</span>
              <span class="stat-icon green">📚</span>
            </div>
            <div class="stat-value">${masteredCount} <span style="font-size:14px;font-weight:600;color:var(--text-muted)">/ ${totalVocab}</span></div>
            <div class="progress-track"><div class="progress-fill green" style="width:${Math.round((masteredCount / totalVocab) * 100)}%"></div></div>
            <div class="stat-meta">Hôm nay: <strong>${todayVocab} / 20 từ</strong> (${Math.min(100, Math.round((todayVocab / 20) * 100))}%)</div>
          </div>

          <div class="stat-card">
            <div class="stat-top">
              <span class="stat-label">Bộ đề 60 câu đã làm</span>
              <span class="stat-icon violet">📝</span>
            </div>
            <div class="stat-value">${stats.completedTestsCount} <span style="font-size:14px;font-weight:600;color:var(--text-muted)">/ 30</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${Math.round((stats.completedTestsCount / 30) * 100)}%"></div></div>
            <div class="stat-meta">Tổng lượt làm bài: <strong>${stats.totalAttempts}</strong></div>
          </div>

          <div class="stat-card">
            <div class="stat-top">
              <span class="stat-label">Tiến độ lộ trình 90 ngày</span>
              <span class="stat-icon amber">⏳</span>
            </div>
            <div class="stat-value">Ngày ${dayNum}</div>
            <div class="progress-track"><div class="progress-fill amber" style="width:${Math.round((dayNum / 90) * 100)}%"></div></div>
            <div class="stat-meta">Chuỗi học liên tiếp: <strong>🔥 ${window.ToeicStorage.getStreak(state)} ngày</strong></div>
          </div>
        </section>

        <!-- Daily Mission & 7-Part Accuracy -->
        <section class="grid-2">
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">✅ Nhiệm vụ hôm nay (${window.ToeicStorage.todayStr()})</h3>
              <span class="muted-text" style="margin:0">${todayVocab >= 20 && todayExam >= 1 ? 'Hoàn thành xuất sắc!' : 'Đang thực hiện'}</span>
            </div>
            <div class="stack-lg" style="gap:12px">
              <div class="task-item ${todayVocab >= 20 ? 'done' : ''}">
                <div class="task-info">
                  <div class="task-check">${todayVocab >= 20 ? '✓' : '1'}</div>
                  <div>
                    <strong>Học 20 từ vựng TOEIC mới</strong>
                    <div class="muted-text" style="margin:0">Tiến độ hôm nay: ${todayVocab} / 20 từ</div>
                  </div>
                </div>
                <button class="btn btn-sm ${todayVocab >= 20 ? 'btn-secondary' : 'btn-primary'}" id="taskVocabBtn">
                  ${todayVocab >= 20 ? 'Ôn thêm' : 'Học ngay'}
                </button>
              </div>

              <div class="task-item ${todayExam >= 1 ? 'done' : ''}">
                <div class="task-info">
                  <div class="task-check">${todayExam >= 1 ? '✓' : '2'}</div>
                  <div>
                    <strong>Luyện 1 bộ đề 60 câu (7 Part)</strong>
                    <div class="muted-text" style="margin:0">Hôm nay đã hoàn thành: ${todayExam} bộ đề</div>
                  </div>
                </div>
                <button class="btn btn-sm ${todayExam >= 1 ? 'btn-secondary' : 'btn-primary'}" id="taskExamBtn">
                  ${todayExam >= 1 ? 'Làm tiếp' : 'Vào thi'}
                </button>
              </div>
            </div>

            <div class="divider"></div>
            <div class="card-header" style="margin-bottom:10px">
              <h3 class="card-title">📅 Nhật ký 30 ngày gần nhất</h3>
              <span class="muted-text" style="margin:0">Mỗi ô = 1 ngày học</span>
            </div>
            ${renderHeatmap(state)}
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">📊 Độ chính xác theo từng Part (1 → 7)</h3>
              <span class="muted-text" style="margin:0">Chuẩn cấu trúc TOEIC</span>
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
              💡 <strong>Mẹo đạt 800+:</strong> Duy trì tỷ lệ đúng ≥ 80% ở Part 1, 2, 5 và ≥ 75% ở Part 3, 4, 6, 7.
            </div>
          </div>
        </section>

        <!-- Score Progression Chart -->
        <section class="card">
          <div class="card-header">
            <h3 class="card-title">📈 Biểu đồ tiến bộ điểm TOEIC</h3>
            <span class="muted-text" style="margin:0">Mục tiêu: ${targetScore} điểm</span>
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
      cells.push(`<div class="heat-cell ${lvl}" title="${key}: ${act.vocabCount} từ, ${act.examCount} đề"></div>`);
      d.setDate(d.getDate() + 1);
    }
    return `<div class="heatmap-grid">${cells.join('')}</div>`;
  }

  function renderScoreChart(attempts, targetScore) {
    if (!attempts.length) {
      return `<div class="muted-text" style="text-align:center;padding:28px 0">Chưa có dữ liệu điểm thi. Hãy hoàn thành Bộ đề #01 để xem biểu đồ tiến bộ của bạn!</div>`;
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
        <text x="${w - padR - 4}" y="${Number(targetY) - 6}" text-anchor="end" fill="#10b981" font-size="11" font-weight="700">Mục tiêu ${targetScore}</text>
        <polyline points="${points}" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        ${recent
          .map(
            (a, i) => `
          <circle cx="${xFor(i)}" cy="${yFor(a.totalScore)}" r="5" fill="var(--primary)" stroke="var(--surface)" stroke-width="2" />
          <text x="${xFor(i)}" y="${yFor(a.totalScore) - 10}" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${a.totalScore}</text>
          <text x="${xFor(i)}" y="${h - 10}" text-anchor="middle" fill="var(--text-muted)" font-size="10">Đề #${a.testId}</text>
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
        title: 'Tháng 1 (Ngày 1 – 30): Xây nền tảng 550 – 650',
        desc: 'Nắm vững 200 từ vựng cốt lõi (Ngày 1–10) + ngữ pháp trọng tâm Part 5–6 và phản xạ nghe Part 1–2 qua Bộ đề 01–10.',
        vocabDays: [1, 10],
        testIds: [1, 10]
      },
      {
        num: 2,
        cls: 'p2',
        title: 'Tháng 2 (Ngày 31 – 60): Tăng tốc 650 – 750',
        desc: 'Mở rộng 200 từ vựng thương mại & nhân sự (Ngày 11–20), luyện tốc độ nghe Part 3–4 và đọc hiểu đoạn đơn Part 7 qua Bộ đề 11–20.',
        vocabDays: [11, 20],
        testIds: [11, 20]
      },
      {
        num: 3,
        cls: 'p3',
        title: 'Tháng 3 (Ngày 61 – 90): Về đích TOEIC 800+',
        desc: 'Chinh phục 200 từ vựng nâng cao Tài chính/Quản trị (Ngày 21–30), bẫy câu gián tiếp và đoạn đôi Part 7 qua Bộ đề 21–30.',
        vocabDays: [21, 30],
        testIds: [21, 30]
      }
    ];

    container.innerHTML = `
      <div class="stack-lg">
        <div class="card">
          <h2 class="card-title" style="margin-bottom:6px">🗺️ Lộ trình 90 ngày chinh phục TOEIC 800+</h2>
          <p class="muted-text" style="margin:0">Kỷ luật mỗi ngày: <strong>20 từ vựng mới</strong> (15–20 phút) + <strong>1 bộ đề 60 câu chuẩn 7 Part</strong> (36 phút làm bài + 20 phút chữa lỗi chi tiết).</p>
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
                  <span class="level-pill m${p.num}">Giai đoạn ${p.num}</span>
                  <h3 style="margin:10px 0 8px;font-size:16px">${p.title}</h3>
                  <p class="muted-text">${p.desc}</p>
                  <div style="margin-top:14px">
                    <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:600;margin-bottom:4px">
                      <span>Từ vựng (Ngày ${p.vocabDays[0]}–${p.vocabDays[1]})</span>
                      <span>${vDone} / 200</span>
                    </div>
                    <div class="progress-track"><div class="progress-fill green" style="width:${Math.round((vDone / 200) * 100)}%"></div></div>
                  </div>
                  <div style="margin-top:12px">
                    <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:600;margin-bottom:4px">
                      <span>Bộ đề (#${p.testIds[0]}–#${p.testIds[1]})</span>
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
          <h3 class="card-title" style="margin-bottom:12px">📋 Cấu trúc bộ đề luyện tập 60 câu (tỷ lệ chuẩn TOEIC 7 Part — tham khảo Zenlish TOEIC)</h3>
          <div style="overflow-x:auto">
            <table class="vocab-table">
              <thead>
                <tr>
                  <th>Phần thi</th>
                  <th>Part</th>
                  <th>Dạng bài</th>
                  <th>Đề chuẩn 200 câu</th>
                  <th>Đề luyện ngày 60 câu</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Listening</td><td><strong>Part 1</strong></td><td>Photographs (Mô tả tranh)</td><td>6 câu</td><td><strong>2 câu</strong> (Câu 1–2)</td></tr>
                <tr><td>Listening</td><td><strong>Part 2</strong></td><td>Question – Response (Hỏi – Đáp)</td><td>25 câu</td><td><strong>7 câu</strong> (Câu 3–9)</td></tr>
                <tr><td>Listening</td><td><strong>Part 3</strong></td><td>Short Conversations (Hội thoại ngắn)</td><td>39 câu</td><td><strong>12 câu</strong> (4 đoạn × 3 câu, Câu 10–21)</td></tr>
                <tr><td>Listening</td><td><strong>Part 4</strong></td><td>Short Talks (Bài nói ngắn)</td><td>30 câu</td><td><strong>9 câu</strong> (3 đoạn × 3 câu, Câu 22–30)</td></tr>
                <tr><td>Reading</td><td><strong>Part 5</strong></td><td>Incomplete Sentences (Hoàn thành câu)</td><td>30 câu</td><td><strong>10 câu</strong> (Câu 31–40)</td></tr>
                <tr><td>Reading</td><td><strong>Part 6</strong></td><td>Text Completion (Hoàn thành đoạn văn)</td><td>16 câu</td><td><strong>8 câu</strong> (2 đoạn × 4 câu, Câu 41–48)</td></tr>
                <tr><td>Reading</td><td><strong>Part 7</strong></td><td>Reading Comprehension (Đọc hiểu đơn & đôi)</td><td>54 câu</td><td><strong>12 câu</strong> (3+4+5 câu, Câu 49–60)</td></tr>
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
            <h2 class="card-title">📈 Lịch sử làm bài (${rows.length} lượt thi)</h2>
            <button class="btn btn-sm btn-primary" id="histGoExams">+ Làm bộ đề mới</button>
          </div>
          ${
            rows.length === 0
              ? '<p class="muted-text">Bạn chưa hoàn thành bộ đề nào. Hãy bắt đầu với Bộ đề #01!</p>'
              : `
                <div style="overflow-x:auto">
                  <table class="vocab-table">
                    <thead>
                      <tr>
                        <th>Bộ đề</th>
                        <th>Ngày làm</th>
                        <th>Số câu đúng</th>
                        <th>Listening</th>
                        <th>Reading</th>
                        <th>Điểm quy đổi</th>
                        <th>Thời gian</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${rows
                        .map((a) => {
                          const d = new Date(a.date);
                          const dateFmt = `${d.toLocaleDateString('vi-VN')} ${d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}`;
                          const mins = Math.floor((a.durationSec || 0) / 60);
                          const secs = (a.durationSec || 0) % 60;
                          return `
                            <tr>
                              <td><strong>Bộ đề #${String(a.testId).padStart(2, '0')}</strong></td>
                              <td>${dateFmt}</td>
                              <td>${a.correct} / ${a.total} (${Math.round((a.correct / a.total) * 100)}%)</td>
                              <td>${a.listeningScore}</td>
                              <td>${a.readingScore}</td>
                              <td><strong style="color:var(--primary)">${a.totalScore}</strong></td>
                              <td>${mins}p ${secs}s</td>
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
