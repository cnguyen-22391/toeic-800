// Web Speech API audio engine for TOEIC Listening (Parts 1-4) & Vocabulary
window.ToeicSpeech = (function () {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  let voices = [];
  let speakingQueueId = 0;

  function loadVoices() {
    if (!supported) return;
    voices = window.speechSynthesis.getVoices() || [];
  }

  if (supported) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function pickVoice(gender) {
    if (!voices.length) loadVoices();
    const enVoices = voices.filter((v) => /^en(-|_)/i.test(v.lang));
    if (!enVoices.length) return voices[0] || null;
    if (gender === 'F') {
      return (
        enVoices.find((v) => /zira|samantha|aria|jenny|female|google us english/i.test(v.name)) ||
        enVoices[0]
      );
    }
    if (gender === 'M') {
      return (
        enVoices.find((v) => /david|mark|guy|alex|daniel|male/i.test(v.name)) ||
        enVoices[enVoices.length > 1 ? 1 : 0]
      );
    }
    return enVoices[0];
  }

  function getRate() {
    try {
      const s = window.ToeicStorage.getState();
      return Number(s.settings.speechRate) || 0.95;
    } catch {
      return 0.95;
    }
  }

  function stop() {
    speakingQueueId++;
    if (supported) {
      window.speechSynthesis.cancel();
    }
  }

  function speakText(text, opts = {}) {
    if (!supported) {
      if (opts.onEnd) opts.onEnd();
      return false;
    }
    stop();
    const myId = speakingQueueId;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = opts.rate || getRate();
    u.pitch = opts.pitch || 1.0;
    const voice = pickVoice(opts.gender);
    if (voice) u.voice = voice;
    u.onend = () => {
      if (myId === speakingQueueId && opts.onEnd) opts.onEnd();
    };
    u.onerror = () => {
      if (myId === speakingQueueId && opts.onEnd) opts.onEnd();
    };
    window.speechSynthesis.speak(u);
    return true;
  }

  // Speak a sequence of turns: [{ text, gender: 'M'|'F', pauseMs }]
  function speakSequence(items, onProgress, onComplete) {
    if (!supported) {
      if (onComplete) onComplete();
      return false;
    }
    stop();
    const myId = speakingQueueId;
    const rate = getRate();
    let idx = 0;

    function next() {
      if (myId !== speakingQueueId) return;
      if (idx >= items.length) {
        if (onComplete) onComplete();
        return;
      }
      const item = items[idx];
      if (onProgress) onProgress(idx, items.length);
      const u = new SpeechSynthesisUtterance(item.text);
      u.lang = 'en-US';
      u.rate = item.rate || rate;
      u.pitch = item.gender === 'F' ? 1.12 : item.gender === 'M' ? 0.92 : 1.0;
      const v = pickVoice(item.gender);
      if (v) u.voice = v;
      u.onend = () => {
        if (myId !== speakingQueueId) return;
        idx++;
        const pause = item.pauseMs || 350;
        setTimeout(next, pause);
      };
      u.onerror = () => {
        if (myId !== speakingQueueId) return;
        idx++;
        setTimeout(next, 200);
      };
      window.speechSynthesis.speak(u);
    }

    next();
    return true;
  }

  return {
    supported,
    stop,
    speakText,
    speakSequence
  };
})();
