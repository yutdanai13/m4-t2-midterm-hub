const STORAGE_KEY = 'm4_t2_midterm_hub_v1';

const defaultState = {
  theme: 'light',
  glassLevel: 70, // 0 (solid) to 100 (ultra crystal), default 70 = Liquid Glass
  backdropTheme: 'aurora', // 'aurora' | 'rose' | 'mint' | 'royal'
  liteMode: false, // true = disable even floating-bar blur for max FPS on older phones
  reviewedTopics: [],
  summaryRead: [],
  quizScores: {},
  wrongBank: {}, // { topicId: [questionId, ...] }
  bookmarks: [], // ["topicId::cheatIndex"]
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    return { ...defaultState, ...JSON.parse(raw) };
  } catch {
    return { ...defaultState };
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}
