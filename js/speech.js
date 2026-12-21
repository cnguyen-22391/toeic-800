// Enhanced Web Speech API audio engine for TOEIC Listening (Parts 1–4) & Vocabulary
// Prioritizes Natural/Neural (Edge) and Google (Chrome) voices for crystal-clear articulation
window.ToeicSpeech = (function () {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  let voices = [];
  let speakingQueueId = 0;

  function loadVoices() {
    if (!supported) return [];
    voices = (window.speechSynthesis.getVoices() || []).slice();
    return voices;
  }

  if (supported) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  // Score English voices so Neural/Natural & Google voices always rank first
  function scoreVoice(v) {
    const name = (v.name || '').toLowerCase();
    const lang = (v.lang || '').toLowerCase();
    if (!/^en(-|_)/.test(lang)) return -1;

    let score = 0;
    // Tier 1: Edge Online Natural (Neural) voices — closest to real human TOEIC speakers
    if (name.includes('natural') || name.includes('neural')) score += 100;
    // Tier 2: Google Chrome high-clarity voices & Apple Enhanced voices
    if (name.includes('google us english') || name.includes('google uk english')) score += 80;
    if (name.includes('enhanced') || name.includes('premium')) score += 75;
    // Prefer standard TOEIC accents: US, UK, AU, CA
    if (lang === 'en-us') score += 20;
    else if (lang === 'en-gb') score += 18;
    else if (lang === 'en-au' || lang === 'en-ca') score += 14;
    else score += 5;

    // Penalize legacy robotic Windows SAPI5 voices when better ones exist
    if (name.includes('microsoft david') || name.includes('microsoft zira') || name.includes('microsoft mark')) {
      score -= 30;
    }
    return score;
  }

  function isLikelyFemale(v) {
    return /aria|jenny|emma|ana|michelle|sonia|libby|natasha|clara|female|zira|samantha|karen|moira|victoria|susan|hazel/i.test(v.name || '');
  }

  function isLikelyMale(v) {
    return /guy|andrew|brian|christopher|eric|ryan|thomas|william|liam|male|david|mark|daniel|alex|george/i.test(v.name || '');
  }

  function getEnglishVoices() {
    if (!voices.length) loadVoices();
    return voices
      .filter((v) => /^en(-|_)/i.test(v.lang))
      .sort((a, b) => scoreVoice(b) - scoreVoice(a));
  }

  function getSettings() {
    try {
      return window.ToeicStorage.getState().settings || {};
    } catch {
      return {};
    }
  }

  function getRate() {
    const r = Number(getSettings().speechRate);
    return r && r >= 0.5 && r <= 1.5 ? r : 0.85;
  }

  function pickVoice(gender) {
    const enVoices = getEnglishVoices();
    if (!enVoices.length) return null;

    // If user manually selected a specific voice (for single speaker or vocab)
    const preferredName = getSettings().voiceName;
    if (preferredName && preferredName !== 'auto' && !gender) {
      const exact = enVoices.find((v) => v.name === preferredName);
      if (exact) return exact;
    }

    if (gender === 'F') {
      const fem = enVoices.find(isLikelyFemale);
      if (fem) return fem;
    } else if (gender === 'M') {
      const male = enVoices.find(isLikelyMale);
      if (male) return male;
    }

    if (preferredName && preferredName !== 'auto') {
      const exact = enVoices.find((v) => v.name === preferredName);
      if (exact) return exact;
    }

    return enVoices[0];
  }

  function getActiveVoiceLabel() {
    const v = pickVoice();
    if (!v) return 'Browser Default';
    return v.name.replace(/Microsoft\s+/i, '').replace(/\s*-\s*English.*/i, '');
  }

  function stop() {
    speakingQueueId++;
    if (supported) {
      window.speechSynthesis.cancel();
    }
  }

  // Split long paragraphs into natural sentences so speechSynthesis never rushes or cuts off
  function splitIntoSentences(text) {
    const raw = String(text || '').trim();
    if (!raw) return [];
    const parts = raw.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
    return (parts || [raw]).map((s) => s.trim()).filter(Boolean);
  }

  function buildUtterance(text, opts = {}) {
    const u = new SpeechSynthesisUtterance(text);
    const voice = pickVoice(opts.gender);
    if (voice) {
      u.voice = voice;
      u.lang = voice.lang || 'en-US';
    } else {
      u.lang = 'en-US';
    }
    u.rate = opts.rate || getRate();
    // Keep pitch natural (1.0) so Neural/Google voices stay crystal clear
    const isHighQuality = voice && scoreVoice(voice) >= 60;
    if (opts.pitch) {
      u.pitch = opts.pitch;
    } else if (!isHighQuality && opts.gender === 'F') {
      u.pitch = 1.04;
    } else if (!isHighQuality && opts.gender === 'M') {
      u.pitch = 0.96;
    } else {
      u.pitch = 1.0;
    }
    u.volume = 1.0;
    return u;
  }

  function speakText(text, opts = {}) {
    if (!supported) {
      if (opts.onEnd) opts.onEnd();
      return false;
    }
    // For multi-sentence passages (like Part 4 talks), speak sentence by sentence with clear pauses
    const sentences = splitIntoSentences(text);
    if (sentences.length > 1) {
      const seq = sentences.map((s) => ({
        text: s,
        gender: opts.gender,
        rate: opts.rate,
        pauseMs: opts.sentencePauseMs || 380
      }));
      return speakSequence(seq, opts.onProgress, opts.onEnd);
    }

    stop();
    const myId = speakingQueueId;
    const u = buildUtterance(text, opts);
    u.onend = () => {
      if (myId === speakingQueueId && opts.onEnd) opts.onEnd();
    };
    u.onerror = () => {
      if (myId === speakingQueueId && opts.onEnd) opts.onEnd();
    };
    window.speechSynthesis.speak(u);
    return true;
  }

  // Speak a sequence of turns: [{ text, gender: 'M'|'F', pauseMs, rate }]
  function speakSequence(items, onProgress, onComplete) {
    if (!supported) {
      if (onComplete) onComplete();
      return false;
    }
    stop();
    const myId = speakingQueueId;
    let idx = 0;

    function next() {
      if (myId !== speakingQueueId) return;
      if (idx >= items.length) {
        if (onComplete) onComplete();
        return;
      }
      const item = items[idx];
      if (onProgress) onProgress(idx, items.length);
      const u = buildUtterance(item.text, {
        gender: item.gender,
        rate: item.rate
      });
      u.onend = () => {
        if (myId !== speakingQueueId) return;
        idx++;
        const pause = item.pauseMs != null ? item.pauseMs : 480;
        setTimeout(next, pause);
      };
      u.onerror = () => {
        if (myId !== speakingQueueId) return;
        idx++;
        setTimeout(next, 250);
      };
      window.speechSynthesis.speak(u);
    }

    next();
    return true;
  }

  // Real native dictionary MP3 audio for single vocabulary words (falls back to Web Speech API)
  const dictAudioCache = {};
  let activeAudioEl = null;

  function stopAudioEl() {
    if (activeAudioEl) {
      try {
        activeAudioEl.pause();
        activeAudioEl.currentTime = 0;
      } catch {}
      activeAudioEl = null;
    }
  }

  function speakVocabWord(word, opts = {}) {
    stop();
    stopAudioEl();
    const clean = String(word || '').trim().toLowerCase();
    const fallback = () => speakText(word, { rate: Math.min(0.85, getRate()), ...opts });

    // Multi-word phrases use Web Speech API directly
    if (!clean || /\s/.test(clean) || typeof fetch !== 'function') {
      return fallback();
    }

    const playUrl = (url) => {
      try {
        const audio = new Audio(url);
        activeAudioEl = audio;
        audio.onerror = () => fallback();
        audio.play().catch(() => fallback());
      } catch {
        fallback();
      }
    };

    if (dictAudioCache[clean] === null) return fallback();
    if (dictAudioCache[clean]) return playUrl(dictAudioCache[clean]);

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 1800) : null;

    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`, controller ? { signal: controller.signal } : undefined)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (timer) clearTimeout(timer);
        if (!Array.isArray(data)) {
          dictAudioCache[clean] = null;
          return fallback();
        }
        const urls = [];
        data.forEach((entry) => {
          (entry.phonetics || []).forEach((p) => {
            if (p.audio && p.audio.trim()) urls.push(p.audio.trim());
          });
        });
        const best =
          urls.find((u) => /-us\.mp3$/i.test(u)) ||
          urls.find((u) => /-uk\.mp3$/i.test(u)) ||
          urls[0] ||
          null;
        dictAudioCache[clean] = best;
        if (best) playUrl(best);
        else fallback();
      })
      .catch(() => {
        if (timer) clearTimeout(timer);
        fallback();
      });
    return true;
  }

  const origStop = stop;
  function stopAll() {
    origStop();
    stopAudioEl();
  }

  return {
    supported,
    stop: stopAll,
    speakText,
    speakVocabWord,
    speakSequence,
    getEnglishVoices,
    scoreVoice,
    getActiveVoiceLabel,
    getRate
  };
})();
