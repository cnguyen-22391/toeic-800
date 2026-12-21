// Vocabulary Module — 20 New Words/Day (30 Decks = 600 TOEIC 800 Words)
window.ToeicVocab = (function () {
  let activeDay = null; // null = Deck overview, 1..30 = Studying a deck
  let studyMode = 'flashcard'; // 'flashcard' | 'quiz' | 'list'
  let cardIndex = 0;
  let isFlipped = false;
  let filterPhase = 'all';
  let searchQuery = '';

  // Quiz state
  let quizIndex = 0;
  let quizScore = 0;
  let quizQuestions = [];
  let quizAnswered = false;

  function render(container, opts = {}) {
    if (opts && opts.day) {
      activeDay = opts.day;
      studyMode = 'flashcard';
      cardIndex = 0;
      isFlipped = false;
    }

    if (activeDay !== null) {
      renderDeckStudy(container);
    } else {
      renderOverview(container);
    }
  }

  function renderOverview(container) {
    const state = window.ToeicStorage.getState();
    const mastered = new Set(state.vocab.masteredIds);
    const todayCount = window.ToeicStorage.getTodayVocabCount(state);
    const dayNum = window.ToeicStorage.getDayNumber(state);
    const recommendedDay = ((dayNum - 1) % 30) + 1;

    const filteredDecks = window.TOEIC_VOCAB_DECKS.filter((d) => {
      if (filterPhase !== 'all' && String(d.phase) !== filterPhase) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          d.topic.toLowerCase().includes(q) ||
          d.words.some(
            (w) =>
              w.word.toLowerCase().includes(q) ||
              w.meaning.toLowerCase().includes(q) ||
              (w.meaningVi && w.meaningVi.toLowerCase().includes(q))
          )
        );
      }
      return true;
    });

    container.innerHTML = `
      <div class="stack-lg">
        <div class="card">
          <div class="card-header" style="flex-wrap:wrap">
            <div>
              <h2 class="card-title">📚 Today's Goal: ${todayCount} / 20 New Words</h2>
              <p class="muted-text" style="margin:4px 0 0">Total mastered: <strong>${mastered.size} / ${window.TOEIC_ALL_VOCAB.length}</strong> TOEIC 800 words (30 topics × 20 words)</p>
            </div>
            <button class="btn btn-primary" id="openRecommendedDeck">⚡ Study Day ${recommendedDay} Deck</button>
          </div>
          <div class="progress-track"><div class="progress-fill green" style="width:${Math.min(100, Math.round((todayCount / 20) * 100))}%"></div></div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <div class="tabs">
            <button class="tab-btn ${filterPhase === 'all' ? 'active' : ''}" data-phase="all">All (30 Days)</button>
            <button class="tab-btn ${filterPhase === '1' ? 'active' : ''}" data-phase="1">Month 1 (Days 1–10)</button>
            <button class="tab-btn ${filterPhase === '2' ? 'active' : ''}" data-phase="2">Month 2 (Days 11–20)</button>
            <button class="tab-btn ${filterPhase === '3' ? 'active' : ''}" data-phase="3">Month 3 (Days 21–30)</button>
          </div>
          <input type="text" id="vocabSearchInput" value="${searchQuery}" placeholder="🔍 Search word or topic..." style="padding:9px 14px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text);min-width:240px" />
        </div>

        <div class="deck-grid">
          ${filteredDecks
            .map((deck) => {
              const done = deck.words.filter((w) => mastered.has(w.id)).length;
              const pct = Math.round((done / deck.words.length) * 100);
              const isComplete = done === deck.words.length;
              return `
                <div class="deck-card ${isComplete ? 'completed' : ''}" data-day="${deck.day}">
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <span class="deck-day-badge">${isComplete ? '✓' : '📅'} Day ${deck.day}</span>
                    <span class="level-pill m${deck.phase}">Month ${deck.phase}</span>
                  </div>
                  <strong style="font-size:14.5px;line-height:1.35">${deck.topic}</strong>
                  <div class="progress-track"><div class="progress-fill ${isComplete ? 'green' : ''}" style="width:${pct}%"></div></div>
                  <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--text-muted)">
                    <span>${done} / ${deck.words.length} mastered</span>
                    <strong>${pct}%</strong>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;

    document.getElementById('openRecommendedDeck').addEventListener('click', () => {
      activeDay = recommendedDay;
      studyMode = 'flashcard';
      cardIndex = 0;
      isFlipped = false;
      render(container);
    });

    container.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        filterPhase = btn.dataset.phase;
        render(container);
      });
    });

    const searchEl = document.getElementById('vocabSearchInput');
    searchEl.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      render(container);
    });

    container.querySelectorAll('.deck-card').forEach((card) => {
      card.addEventListener('click', () => {
        activeDay = Number(card.dataset.day);
        studyMode = 'flashcard';
        cardIndex = 0;
        isFlipped = false;
        render(container);
      });
    });
  }

  function renderDeckStudy(container) {
    const deck = window.TOEIC_VOCAB_DECKS[activeDay - 1];
    const state = window.ToeicStorage.getState();
    const mastered = new Set(state.vocab.masteredIds);
    const doneCount = deck.words.filter((w) => mastered.has(w.id)).length;

    container.innerHTML = `
      <div class="stack-lg">
        <div class="card">
          <div class="card-header" style="flex-wrap:wrap;margin-bottom:10px">
            <div style="display:flex;align-items:center;gap:12px">
              <button class="btn btn-sm btn-secondary" id="backToDecksBtn">← All 30 Decks</button>
              <div>
                <h2 class="card-title">Day ${deck.day}: ${deck.topic}</h2>
                <div class="muted-text" style="margin:0">Mastered ${doneCount} / ${deck.words.length} words in this deck</div>
              </div>
            </div>
            <div class="tabs">
              <button class="tab-btn ${studyMode === 'flashcard' ? 'active' : ''}" data-mode="flashcard">🗂️ Flashcards</button>
              <button class="tab-btn ${studyMode === 'quiz' ? 'active' : ''}" data-mode="quiz">⚡ 20-Word Quiz</button>
              <button class="tab-btn ${studyMode === 'list' ? 'active' : ''}" data-mode="list">📋 Word List</button>
            </div>
          </div>
          <div class="progress-track"><div class="progress-fill green" style="width:${Math.round((doneCount / deck.words.length) * 100)}%"></div></div>
        </div>

        <div id="vocabModeContent"></div>
      </div>
    `;

    document.getElementById('backToDecksBtn').addEventListener('click', () => {
      window.ToeicSpeech.stop();
      activeDay = null;
      render(container);
    });

    container.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.ToeicSpeech.stop();
        studyMode = btn.dataset.mode;
        if (studyMode === 'quiz') initQuiz(deck);
        renderDeckStudy(container);
      });
    });

    const modeContainer = document.getElementById('vocabModeContent');
    if (studyMode === 'flashcard') renderFlashcardMode(modeContainer, deck, mastered, container);
    else if (studyMode === 'quiz') renderQuizMode(modeContainer, deck, container);
    else renderListMode(modeContainer, deck, mastered, container);
  }

  function renderFlashcardMode(el, deck, mastered, rootContainer) {
    const word = deck.words[cardIndex];
    const isMastered = mastered.has(word.id);

    el.innerHTML = `
      <div class="flashcard-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
          <span class="muted-text" style="margin:0">Card <strong>${cardIndex + 1} / ${deck.words.length}</strong> — Click the card to flip</span>
          <span class="level-pill ${isMastered ? 'm1' : 'm2'}">${isMastered ? '✓ Mastered' : 'Learning'}</span>
        </div>

        <div class="flashcard ${isFlipped ? 'flipped' : ''}" id="flashcardEl">
          <div class="flashcard-face">
            <span class="fc-pos">${word.pos}</span>
            <div class="fc-word">${word.word}</div>
            <div class="fc-ipa">${word.ipa}</div>
            <button class="btn btn-sm btn-secondary" id="speakWordBtn">🔊 Pronounce</button>
            <p class="muted-text" style="margin-top:20px;margin-bottom:0">Click card to view definition & example</p>
          </div>
          <div class="flashcard-face flashcard-back">
            <div class="fc-meaning">${word.meaning}</div>
            ${word.meaningVi ? `<div style="font-size:17px;font-weight:700;color:var(--emerald);margin:-6px 0 14px">🇻🇳 ${word.meaningVi}</div>` : ''}
            <div class="fc-example">"${word.example}"</div>
            ${word.note ? `<div class="fc-example-vi">${word.note}</div>` : ''}
            <button class="btn btn-sm btn-secondary" id="speakExampleBtn" style="margin-top:16px">🔊 Listen to Example</button>
          </div>
        </div>

        <div class="fc-controls">
          <button class="btn btn-secondary" id="prevCardBtn" ${cardIndex === 0 ? 'disabled' : ''}>← Previous</button>
          <button class="btn btn-danger-outline" id="markReviewBtn">🔄 Review Again</button>
          <button class="btn btn-emerald" id="markMasteredBtn">✓ Mark as Mastered</button>
          <button class="btn btn-secondary" id="nextCardBtn" ${cardIndex === deck.words.length - 1 ? 'disabled' : ''}>Next →</button>
        </div>
      </div>
    `;

    document.getElementById('flashcardEl').addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      isFlipped = !isFlipped;
      e.currentTarget.classList.toggle('flipped', isFlipped);
    });

    document.getElementById('speakWordBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      window.ToeicSpeech.speakText(word.word, { rate: Math.min(0.85, window.ToeicSpeech.getRate()) });
    });

    document.getElementById('speakExampleBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      window.ToeicSpeech.speakText(word.example, { rate: window.ToeicSpeech.getRate() });
    });

    document.getElementById('prevCardBtn').addEventListener('click', () => {
      if (cardIndex > 0) {
        cardIndex--;
        isFlipped = false;
        renderDeckStudy(rootContainer);
      }
    });

    document.getElementById('nextCardBtn').addEventListener('click', () => {
      if (cardIndex < deck.words.length - 1) {
        cardIndex++;
        isFlipped = false;
        renderDeckStudy(rootContainer);
      }
    });

    document.getElementById('markMasteredBtn').addEventListener('click', () => {
      window.ToeicStorage.markVocabMastered(word.id, true);
      window.ToeicApp.refreshBadges();
      window.ToeicApp.toast(`Marked as mastered: "${word.word}"`);
      if (cardIndex < deck.words.length - 1) {
        cardIndex++;
        isFlipped = false;
      }
      renderDeckStudy(rootContainer);
    });

    document.getElementById('markReviewBtn').addEventListener('click', () => {
      window.ToeicStorage.markVocabMastered(word.id, false);
      window.ToeicApp.refreshBadges();
      if (cardIndex < deck.words.length - 1) {
        cardIndex++;
        isFlipped = false;
      }
      renderDeckStudy(rootContainer);
    });
  }

  function initQuiz(deck) {
    quizIndex = 0;
    quizScore = 0;
    quizAnswered = false;
    const pool = deck.words.slice();
    quizQuestions = pool.map((w) => {
      const distractors = window.TOEIC_ALL_VOCAB.filter((x) => x.id !== w.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((x) => x.meaning);
      const options = [w.meaning, ...distractors].sort(() => Math.random() - 0.5);
      return {
        word: w,
        options,
        answer: options.indexOf(w.meaning)
      };
    });
  }

  function renderQuizMode(el, deck, rootContainer) {
    if (!quizQuestions.length) initQuiz(deck);

    if (quizIndex >= quizQuestions.length) {
      const pct = Math.round((quizScore / quizQuestions.length) * 100);
      el.innerHTML = `
        <div class="card" style="text-align:center;max-width:560px;margin:0 auto;padding:34px">
          <div style="font-size:48px;margin-bottom:10px">${pct >= 80 ? '🏆' : '💪'}</div>
          <h2 style="margin:0 0 8px">20-Word Quiz Complete!</h2>
          <p class="muted-text">You scored <strong>${quizScore} / ${quizQuestions.length}</strong> (${pct}%). All correctly answered words have been automatically marked as Mastered!</p>
          <div style="display:flex;justify-content:center;gap:12px;margin-top:20px">
            <button class="btn btn-primary" id="retryQuizBtn">🔄 Retake Quiz</button>
            <button class="btn btn-secondary" id="goBackFlashcards">🗂️ Back to Flashcards</button>
          </div>
        </div>
      `;
      document.getElementById('retryQuizBtn').addEventListener('click', () => {
        initQuiz(deck);
        renderDeckStudy(rootContainer);
      });
      document.getElementById('goBackFlashcards').addEventListener('click', () => {
        studyMode = 'flashcard';
        renderDeckStudy(rootContainer);
      });
      return;
    }

    const q = quizQuestions[quizIndex];
    el.innerHTML = `
      <div class="card" style="max-width:660px;margin:0 auto">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <span class="part-banner" style="margin:0">Question ${quizIndex + 1} / ${quizQuestions.length}</span>
          <strong>Score: ${quizScore}</strong>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:6px">
          <div>
            <div style="font-size:28px;font-weight:800">${q.word.word} <span style="font-size:14px;color:var(--text-muted);font-weight:600">(${q.word.pos})</span></div>
            <div style="color:var(--primary);font-size:14px;font-weight:600">${q.word.ipa}</div>
          </div>
          <button class="btn btn-sm btn-secondary" id="quizSpeakBtn">🔊 Listen</button>
        </div>
        <p class="muted-text">Choose the best definition:</p>
        <div class="options-list">
          ${q.options
            .map(
              (opt, idx) => `
            <button class="option-btn" data-idx="${idx}">
              <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
              <span>${opt}</span>
            </button>
          `
            )
            .join('')}
        </div>
        <div id="quizFeedback" style="margin-top:16px"></div>
      </div>
    `;

    document.getElementById('quizSpeakBtn').addEventListener('click', () => {
      window.ToeicSpeech.speakText(q.word.word, { rate: Math.min(0.85, window.ToeicSpeech.getRate()) });
    });

    quizAnswered = false;
    el.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const picked = Number(btn.dataset.idx);
        const isRight = picked === q.answer;
        if (isRight) {
          quizScore++;
          window.ToeicStorage.markVocabMastered(q.word.id, true);
          window.ToeicApp.refreshBadges();
        }
        el.querySelectorAll('.option-btn').forEach((b, i) => {
          b.disabled = true;
          if (i === q.answer) b.classList.add('correct');
          else if (i === picked && !isRight) b.classList.add('wrong');
        });
        document.getElementById('quizFeedback').innerHTML = `
          <div class="explanation-box" style="${isRight ? '' : 'background:var(--rose-soft);border-color:rgba(239,68,68,0.3)'}">
            <strong>${isRight ? '✅ Correct!' : '❌ Incorrect.'}</strong>
            ${q.word.meaningVi ? ` — <strong style="color:var(--emerald)">🇻🇳 ${q.word.meaningVi}</strong>` : ''}<br/>
            <em>"${q.word.example}"</em>
          </div>
          <div style="margin-top:14px;text-align:right">
            <button class="btn btn-primary" id="nextQuizQBtn">${quizIndex === quizQuestions.length - 1 ? 'View Results' : 'Next Question →'}</button>
          </div>
        `;
        document.getElementById('nextQuizQBtn').addEventListener('click', () => {
          quizIndex++;
          renderDeckStudy(rootContainer);
        });
      });
    });
  }

  function renderListMode(el, deck, mastered, rootContainer) {
    el.innerHTML = `
      <div class="card" style="overflow-x:auto">
        <table class="vocab-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Word</th>
              <th>Pronunciation</th>
              <th>Definition</th>
              <th>Example</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${deck.words
              .map((w, idx) => {
                const isDone = mastered.has(w.id);
                return `
                  <tr>
                    <td>${idx + 1}</td>
                    <td><strong>${w.word}</strong> <span class="muted-text">(${w.pos})</span></td>
                    <td>
                      <button class="btn btn-sm btn-ghost speak-row-btn" data-word="${w.word}">🔊 ${w.ipa}</button>
                    </td>
                    <td>
                      <div><strong>${w.meaning}</strong></div>
                      ${w.meaningVi ? `<div style="color:var(--emerald);font-weight:600;font-size:13px;margin-top:2px">🇻🇳 ${w.meaningVi}</div>` : ''}
                    </td>
                    <td>
                      <div>${w.example}</div>
                      ${w.note ? `<div class="muted-text" style="margin:0">${w.note}</div>` : ''}
                    </td>
                    <td>
                      <button class="btn btn-sm ${isDone ? 'btn-emerald' : 'btn-secondary'} toggle-master-btn" data-id="${w.id}" data-done="${isDone ? '1' : '0'}">
                        ${isDone ? '✓ Mastered' : 'Mark Mastered'}
                      </button>
                    </td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    `;

    el.querySelectorAll('.speak-row-btn').forEach((btn) => {
      btn.addEventListener('click', () => window.ToeicSpeech.speakText(btn.dataset.word, { rate: Math.min(0.85, window.ToeicSpeech.getRate()) }));
    });

    el.querySelectorAll('.toggle-master-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextVal = btn.dataset.done !== '1';
        window.ToeicStorage.markVocabMastered(btn.dataset.id, nextVal);
        window.ToeicApp.refreshBadges();
        renderDeckStudy(rootContainer);
      });
    });
  }

  return { render };
})();
