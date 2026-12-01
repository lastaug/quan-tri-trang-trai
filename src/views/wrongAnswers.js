import { CHAPTERS } from "../../data/chapters.js?v=20261201_01";
import { state, toggleMastered, recordAnswer } from "../state.js?v=20261201_01";
import { createPopover } from "../components/popover.js?v=20261201_01";
import { renderQuestionCard } from "../components/questionView.js?v=20261201_01";
import { escapeHtml } from "../utils.js?v=20261201_01";

let waChapterFilter = "all";
let retryQueue = null;
let retryIndex = 0;

export function renderWrongAnswers(container, allQuestions) {
  if (retryQueue) {
    const q = retryQueue[retryIndex];
    const prog = state.progress[q.id];
    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <strong>Ôn tập câu sai • Câu ${retryIndex + 1}/${retryQueue.length}</strong>
        <button type="button" class="btn-secondary apple-btn-press" id="wa-exit-retry">Quay lại danh sách</button>
      </div>
      <div id="wa-retry-slot"></div>
      <div style="display:flex;justify-content:space-between;margin-top:14px;">
        <button type="button" class="btn-secondary apple-btn-press" id="wa-prev" ${retryIndex === 0 ? "disabled" : ""}>← Câu trước</button>
        <button type="button" class="btn-primary apple-btn-press" id="wa-next" ${retryIndex >= retryQueue.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
      </div>
    `;
    container.querySelector("#wa-retry-slot").appendChild(
      renderQuestionCard(q, {
        indexLabel: `Sai ${prog?.wrongCount || 1} lần`,
        showExplanation: true,
        selectedKey: null,
        isSubmitted: false,
        onSelect: (key) => {
          recordAnswer(q.id, key, q.verified_answer, q.verification_status);
          const cardSlot = container.querySelector("#wa-retry-slot");
          cardSlot.innerHTML = "";
          cardSlot.appendChild(
            renderQuestionCard(q, {
              indexLabel: `Sai ${state.progress[q.id]?.wrongCount || 1} lần`,
              showExplanation: true,
              selectedKey: key,
              isSubmitted: true
            })
          );
        }
      })
    );
    container.querySelector("#wa-exit-retry").addEventListener("click", () => {
      retryQueue = null;
      renderWrongAnswers(container, allQuestions);
    });
    container.querySelector("#wa-prev").addEventListener("click", () => {
      if (retryIndex > 0) {
        retryIndex--;
        renderWrongAnswers(container, allQuestions);
      }
    });
    container.querySelector("#wa-next").addEventListener("click", () => {
      if (retryIndex < retryQueue.length - 1) {
        retryIndex++;
        renderWrongAnswers(container, allQuestions);
      }
    });
    return;
  }

  let wrongList = allQuestions.filter((q) => {
    const p = state.progress[q.id];
    return p && p.wrongCount > 0;
  });
  if (waChapterFilter !== "all") {
    wrongList = wrongList.filter((q) => q.chapter === Number(waChapterFilter));
  }

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:10px;flex-wrap:wrap;">
      <div id="wa-filter-slot"></div>
      <button type="button" class="btn-primary apple-btn-press" id="wa-retry-all" ${wrongList.length === 0 ? "disabled" : ""}>
        Làm lại ${wrongList.length} câu sai
      </button>
    </div>

    ${wrongList.length === 0
      ? `<div class="card"><p style="margin:0;font-size:13.5px;color:var(--text-secondary);">Chưa có câu trả lời sai nào trong phạm vi đã chọn.</p></div>`
      : `<div style="display:flex;flex-direction:column;gap:10px;">
          ${wrongList.map((q) => {
            const p = state.progress[q.id];
            return `
              <div class="card" style="padding:14px 16px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
                  <div style="display:flex;gap:6px;align-items:center;">
                    <span class="badge badge-neutral">Chương ${q.chapter}</span>
                    <span class="badge badge-neutral" style="color:var(--danger);">Sai ${p.wrongCount} lần</span>
                    ${p.mastered ? `<span class="badge badge-verified">✓ Đã nắm vững</span>` : ""}
                  </div>
                  <button type="button" class="btn-secondary apple-btn-press wa-master-btn" data-id="${q.id}">
                    ${p.mastered ? "Bỏ đánh dấu nắm vững" : "Đánh dấu đã nắm vững"}
                  </button>
                </div>
                <p style="margin:0 0 6px;font-size:14px;font-weight:600;">${escapeHtml(q.question)}</p>
                <p style="margin:0;font-size:13px;color:var(--text-secondary);">Đáp án đúng: <strong style="color:var(--success);">${q.verified_answer || "Chưa xác minh"}</strong> — ${escapeHtml(q.explanation)}</p>
              </div>
            `;
          }).join("")}
        </div>`
    }
  `;

  container.querySelector("#wa-filter-slot").appendChild(
    createPopover({
      id: "wa-ch-pop",
      value: waChapterFilter,
      options: [
        { value: "all", label: "Tất cả các chương" },
        ...CHAPTERS.map((c) => ({ value: String(c.id), label: c.code }))
      ],
      onChange: (v) => {
        waChapterFilter = v;
        renderWrongAnswers(container, allQuestions);
      }
    })
  );

  container.querySelector("#wa-retry-all").addEventListener("click", () => {
    if (wrongList.length > 0) {
      retryQueue = wrongList;
      retryIndex = 0;
      renderWrongAnswers(container, allQuestions);
    }
  });

  container.querySelectorAll(".wa-master-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleMastered(btn.dataset.id);
      renderWrongAnswers(container, allQuestions);
    });
  });
}
