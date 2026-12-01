const STORAGE_KEY = "qttt_study_state_v1";

const DEFAULT_STATE = {
  theme: "light", // "light" | "dark"
  focusMode: false,
  progress: {}, // { [questionId]: { selected, isCorrect, attempts, wrongCount, mastered, updatedAt } }
  bookmarks: [], // [questionId]
  examHistory: [], // [{ id, date, total, scoredTotal, correct, wrong, blank, score10, durationSec, chapterFilter }]
  recentActivity: [], // [{ type, label, timestamp }]
  activeExam: null // { questionIds, optionMaps, answers, flagged, currentIndex, remainingSec, totalSec, chapterFilter, startedAt }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      progress: parsed.progress || {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      recentActivity: Array.isArray(parsed.recentActivity) ? parsed.recentActivity : []
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export const state = loadState();

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn("Không thể lưu trạng thái vào localStorage:", err);
  }
}

export function recordAnswer(questionId, selectedKey, verifiedAnswer, verificationStatus) {
  const prev = state.progress[questionId] || {
    selected: null,
    isCorrect: null,
    attempts: 0,
    wrongCount: 0,
    mastered: false,
    updatedAt: null
  };

  const isScorable = verificationStatus !== "Chưa xác minh" && verifiedAnswer !== null;
  const isCorrect = isScorable ? selectedKey === verifiedAnswer : null;

  state.progress[questionId] = {
    selected: selectedKey,
    isCorrect,
    attempts: prev.attempts + 1,
    wrongCount: isCorrect === false ? prev.wrongCount + 1 : prev.wrongCount,
    mastered: isCorrect === true ? true : prev.mastered,
    updatedAt: new Date().toISOString()
  };

  saveState();
  return state.progress[questionId];
}

export function toggleBookmark(questionId) {
  const idx = state.bookmarks.indexOf(questionId);
  if (idx >= 0) {
    state.bookmarks.splice(idx, 1);
  } else {
    state.bookmarks.push(questionId);
  }
  saveState();
  return state.bookmarks.includes(questionId);
}

export function toggleMastered(questionId) {
  if (!state.progress[questionId]) return;
  state.progress[questionId].mastered = !state.progress[questionId].mastered;
  saveState();
}

export function addActivity(type, label) {
  state.recentActivity.unshift({
    type,
    label,
    timestamp: new Date().toISOString()
  });
  state.recentActivity = state.recentActivity.slice(0, 12);
  saveState();
}

export function saveExamResult(result) {
  state.examHistory.unshift(result);
  state.examHistory = state.examHistory.slice(0, 20);
  state.activeExam = null;
  addActivity("exam", `Thi thử: ${result.score10.toFixed(1)}/10 (${result.correct}/${result.scoredTotal} câu)`);
  saveState();
}
