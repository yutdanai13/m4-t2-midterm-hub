// Lightweight Web Speech API helper for Thai + English Audio Review
// Zero external dependencies, works offline using device voices.

let activeSessionId = 0;

export function isSpeechSupported() {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export function detectLang(text) {
  if (!text) return 'th-TH';
  const thaiCount = (text.match(/[\u0E00-\u0E7F]/g) || []).length;
  const latinCount = (text.match(/[A-Za-z]/g) || []).length;
  if (latinCount >= 6 && thaiCount === 0) return 'en-US';
  if (latinCount > thaiCount * 2.2 && latinCount >= 12) return 'en-US';
  return 'th-TH';
}

export function cleanTextForSpeech(raw, lang = 'th-TH') {
  if (!raw) return '';
  const isEn = lang.startsWith('en');
  let s = String(raw)
    .replace(/\r\n/g, '\n')
    .replace(/\n+/g, '. ')
    .replace(/[•▪▸►✓✗✕★☆⚡🎯🔊📝]/g, ', ')
    .replace(/→|⇒/g, isEn ? ' becomes ' : ' คือ ')
    .replace(/↔/g, isEn ? ' pairs with ' : ' คู่กับ ')
    .replace(/≠/g, isEn ? ' is not equal to ' : ' ไม่เท่ากับ ')
    .replace(/≤/g, isEn ? ' less than or equal to ' : ' น้อยกว่าหรือเท่ากับ ')
    .replace(/≥/g, isEn ? ' greater than or equal to ' : ' มากกว่าหรือเท่ากับ ')
    .replace(/≈/g, isEn ? ' approximately ' : ' ประมาณ ')
    .replace(/×/g, isEn ? ' times ' : ' คูณ ')
    .replace(/÷/g, isEn ? ' divided by ' : ' หาร ')
    .replace(/±/g, isEn ? ' plus or minus ' : ' บวกลบ ')
    .replace(/\s+/g, ' ')
    .trim();

  // Keep length reasonable per utterance to avoid Chrome TTS cutoff bug
  if (s.length > 420) {
    s = s.slice(0, 420);
  }
  return s;
}

/**
 * Extract clean English example sentences from bilingual Thai/English grammar content
 * so students can tap to hear authentic English pronunciation.
 */
export function extractEnglishSentences(text) {
  if (!text) return [];
  const found = [];

  // 1. Quoted English sentences: "She has lived here since 2020."
  const quoteRegex = /["“]([^"”\u0E00-\u0E7F]{8,180})["”]/g;
  let m;
  while ((m = quoteRegex.exec(text)) !== null) {
    const candidate = m[1].trim();
    const words = candidate.match(/[A-Za-z]+/g) || [];
    if (words.length >= 3 && !found.includes(candidate)) {
      found.push(candidate);
    }
  }

  // 2. Fallback: standalone English clauses split by newline/pipe if no quotes found
  if (found.length === 0) {
    const parts = String(text).split(/\n|\||→/);
    for (const part of parts) {
      const cleaned = part.replace(/^[-–•\d.)\s]+/, '').trim();
      const thaiCount = (cleaned.match(/[\u0E00-\u0E7F]/g) || []).length;
      const words = cleaned.match(/[A-Za-z]+/g) || [];
      if (thaiCount === 0 && words.length >= 4 && cleaned.length <= 160 && !found.includes(cleaned)) {
        found.push(cleaned);
      }
    }
  }

  return found.slice(0, 4);
}

function pickBestVoice(lang) {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  const prefix = lang.toLowerCase().slice(0, 2);
  const matching = voices.filter((v) => (v.lang || '').toLowerCase().startsWith(prefix));
  if (!matching.length) return null;

  // Prefer natural/local/Google/Apple voices
  const preferred =
    matching.find((v) => /google|samantha|kanya|narisa|premwadee|niwat|natural|enhanced/i.test(v.name)) ||
    matching.find((v) => v.default) ||
    matching[0];
  return preferred;
}

export function stopSpeech() {
  activeSessionId += 1;
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

/**
 * Split any long text into safe chunks (~220 chars) so mobile Chrome never drops long utterances.
 */
function chunkText(text, maxLen = 220) {
  if (text.length <= maxLen) return [text];
  const chunks = [];
  let rest = text;
  while (rest.length > maxLen) {
    let splitAt = rest.lastIndexOf('. ', maxLen);
    if (splitAt < 80) splitAt = rest.lastIndexOf(' ', maxLen);
    if (splitAt < 60) splitAt = maxLen;
    chunks.push(rest.slice(0, splitAt + 1).trim());
    rest = rest.slice(splitAt + 1).trim();
  }
  if (rest) chunks.push(rest);
  return chunks;
}

/**
 * Speak an array of segments ({ text, lang? } or string) sequentially.
 * Returns a cancel function.
 */
export function speakSegments(rawSegments, { rate = 1, onProgress, onEnd, onError } = {}) {
  if (!isSpeechSupported()) {
    onError?.('เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียง');
    return () => {};
  }

  stopSpeech();
  const sessionId = activeSessionId;

  const queue = [];
  for (const item of rawSegments) {
    const rawText = typeof item === 'string' ? item : item?.text;
    const explicitLang = typeof item === 'string' ? null : item?.lang;
    if (!rawText || !rawText.trim()) continue;
    const lang = explicitLang || detectLang(rawText);
    const cleaned = cleanTextForSpeech(rawText, lang);
    if (!cleaned) continue;
    for (const part of chunkText(cleaned)) {
      queue.push({ text: part, lang });
    }
  }

  if (queue.length === 0) {
    onEnd?.();
    return () => {};
  }

  const synth = window.speechSynthesis;

  const speakNext = (index) => {
    if (sessionId !== activeSessionId) return;
    if (index >= queue.length) {
      onEnd?.();
      return;
    }

    onProgress?.(index, queue.length);
    const seg = queue[index];
    const utter = new window.SpeechSynthesisUtterance(seg.text);
    utter.lang = seg.lang;
    utter.rate = rate;
    utter.pitch = 1;

    const voice = pickBestVoice(seg.lang);
    if (voice) utter.voice = voice;

    utter.onend = () => {
      if (sessionId !== activeSessionId) return;
      speakNext(index + 1);
    };

    utter.onerror = (ev) => {
      if (sessionId !== activeSessionId) return;
      if (ev?.error === 'canceled' || ev?.error === 'interrupted') return;
      // Skip problematic chunk and keep going rather than hanging
      speakNext(index + 1);
    };

    try {
      synth.speak(utter);
    } catch {
      onError?.('ไม่สามารถเริ่มอ่านออกเสียงได้');
      onEnd?.();
    }
  };

  speakNext(0);

  return () => {
    if (sessionId === activeSessionId) {
      stopSpeech();
    }
  };
}
