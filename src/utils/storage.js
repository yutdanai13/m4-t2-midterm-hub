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
  gameStats: {
    bestMatchScore: 0,
    bestMatchTimeSec: null,
    bestBlitzScore: 0,
    bestBlitzStreak: 0,
    gamesPlayed: 0,
  },
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState, gameStats: { ...defaultState.gameStats } };
    const parsed = JSON.parse(raw);
    return {
      ...defaultState,
      ...parsed,
      gameStats: {
        ...defaultState.gameStats,
        ...(parsed?.gameStats || {}),
      },
    };
  } catch {
    return { ...defaultState, gameStats: { ...defaultState.gameStats } };
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}
