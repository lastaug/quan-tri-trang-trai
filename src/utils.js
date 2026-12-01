import { QUESTIONS } from "../data/questions.js?v=20261201_01";
import { VERIFICATIONS } from "../data/verifications.js?v=20261201_01";
import { EXPLANATIONS } from "../data/explanations.js?v=20261201_01";

export function getEnrichedQuestions() {
  return QUESTIONS.map((q) => {
    const v = VERIFICATIONS[q.id] || {
      original_answer: null,
      verified_answer: null,
      verification_status: "Chưa xác minh"
    };
    const e = EXPLANATIONS[q.id] || {
      explanation: "Chưa có giải thích chi tiết.",
      related_knowledge: "",
      reference: "",
      note: ""
    };
    return {
      ...q,
      ...v,
      ...e
    };
  });
}

export function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function escapeHtml(str) {
  if (str == null) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export function getStatusBadge(status) {
  if (status === "Đã xác minh") {
    return `<span class="badge badge-verified">✓ Đã xác minh</span>`;
  }
  if (status === "Đã điều chỉnh") {
    return `<span class="badge badge-adjusted">↻ Đã điều chỉnh</span>`;
  }
  return `<span class="badge badge-unverified">⚠ Chưa xác minh</span>`;
}
