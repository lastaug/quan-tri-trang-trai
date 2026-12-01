import { state, toggleBookmark, recordAnswer, addActivity } from "../state.js?v=20261201_01";
import { escapeHtml, getStatusBadge } from "../utils.js?v=20261201_01";

/**
 * Renders a single interactive question card.
 */
export function renderQuestionCard(q, {
  indexLabel = "",
  showExplanation = true,
  selectedKey = null,
  isSubmitted = false,
  onSelect = null
} = {}) {
  const isBookmarked = state.bookmarks.includes(q.id);
  const isUnverified = q.verification_status === "Chưa xác minh" || q.verified_answer === null;
  const shouldReveal = isSubmitted || (selectedKey !== null && showExplanation);

  const card = document.createElement("div");
  card.className = "question-card";

  card.innerHTML = `
    <div class="question-meta">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        ${indexLabel ? `<span class="badge badge-neutral">${escapeHtml(indexLabel)}</span>` : ""}
        <span class="badge badge-neutral">Chương ${q.chapter} • ${escapeHtml(q.topic)}</span>
        ${getStatusBadge(q.verification_status)}
      </div>
      <button type="button" class="btn-secondary apple-btn-press bookmark-btn" title="Đánh dấu câu hỏi">
        <span>${isBookmarked ? "★ Đã đánh dấu" : "☆ Đánh dấu"}</span>
      </button>
    </div>

    ${isUnverified ? `
      <div style="margin-bottom:12px;padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;">
        <strong>Lưu ý:</strong> Câu hỏi này chưa đủ căn cứ xác minh trong Giáo trình gốc (2020) và sẽ không được tính vào điểm thi thử chính thức.
      </div>
    ` : ""}

    <p class="question-text">${escapeHtml(q.question)}</p>

    <div class="options-list">
      ${Object.entries(q.options)
        .map(([key, text]) => {
          let cls = "option-btn apple-btn-press";
          if (selectedKey === key) cls += " selected";
          if (shouldReveal && !isUnverified) {
            if (key === q.verified_answer) cls += " correct";
            else if (selectedKey === key && key !== q.verified_answer) cls += " wrong";
          }
          return `
            <button type="button" class="${cls}" data-key="${key}">
              <span class="option-key">${key}</span>
              <span>${escapeHtml(text)}</span>
            </button>
          `;
        })
        .join("")}
    </div>

    ${shouldReveal && showExplanation ? `
      <div class="explanation-box">
        <p><strong>Đáp án đúng:</strong> ${isUnverified ? "Chưa xác minh (Đáp án nguồn: " + escapeHtml(q.original_answer || "N/A") + ")" : `${q.verified_answer}. ${escapeHtml(q.options[q.verified_answer])}`}</p>
        <p><strong>Giải thích:</strong> ${escapeHtml(q.explanation)}</p>
        ${q.related_knowledge ? `<p><strong>Kiến thức liên quan:</strong> ${escapeHtml(q.related_knowledge)}</p>` : ""}
        ${q.reference ? `<p><strong>Tham chiếu giáo trình:</strong> ${escapeHtml(q.reference)}</p>` : ""}
        ${q.note ? `<p><strong>Lưu ý:</strong> ${escapeHtml(q.note)}</p>` : ""}
        <p style="font-size:11.5px;color:var(--text-tertiary);margin-top:6px;">Nguồn: ${escapeHtml(q.sources.join(" • "))}</p>
      </div>
    ` : ""}
  `;

  card.querySelector(".bookmark-btn").addEventListener("click", () => {
    const nowBookmarked = toggleBookmark(q.id);
    card.querySelector(".bookmark-btn span").textContent = nowBookmarked ? "★ Đã đánh dấu" : "☆ Đánh dấu";
  });

  card.querySelectorAll(".option-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.key;
      if (onSelect) {
        onSelect(key);
      } else {
        recordAnswer(q.id, key, q.verified_answer, q.verification_status);
        addActivity("study", `Trả lời ${q.id} (Chương ${q.chapter})`);
      }
    });
  });

  return card;
}
