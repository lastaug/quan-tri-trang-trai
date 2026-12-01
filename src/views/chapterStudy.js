import { CHAPTERS } from "../../data/chapters.js?v=20261201_01";
import { state, recordAnswer, addActivity } from "../state.js?v=20261201_01";
import { renderQuestionCard } from "../components/questionView.js?v=20261201_01";
import { escapeHtml } from "../utils.js?v=20261201_01";

let selectedChapterId = 1;
let currentIndex = 0;

export function renderChapterStudy(container, questions) {
  const chQuestions = questions.filter((q) => q.chapter === selectedChapterId);
  if (currentIndex >= chQuestions.length) currentIndex = 0;
  const currentQ = chQuestions[currentIndex];
  const chInfo = CHAPTERS.find((c) => c.id === selectedChapterId);
  const doneCount = chQuestions.filter((q) => state.progress[q.id]).length;
  const pct = chQuestions.length ? Math.round((doneCount / chQuestions.length) * 100) : 0;

  container.innerHTML = `
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
      ${CHAPTERS.map((ch) => {
        const count = questions.filter((q) => q.chapter === ch.id).length;
        const active = ch.id === selectedChapterId;
        return `
          <button type="button" class="${active ? "btn-primary" : "btn-secondary"} apple-btn-press ch-tab-btn" data-ch="${ch.id}">
            ${escapeHtml(ch.code)} (${count})
          </button>
        `;
      }).join("")}
    </div>

    <div class="card" style="margin-bottom:14px;padding:12px 16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:8px;">
        <div>
          <strong style="font-size:14.5px;">${escapeHtml(chInfo.code)}: ${escapeHtml(chInfo.title)}</strong>
          <p class="line-clamp-2" style="margin:2px 0 0;font-size:12.5px;color:var(--text-secondary);">${escapeHtml(chInfo.description)} (${escapeHtml(chInfo.pages)})</p>
        </div>
        <span style="font-size:12.5px;font-weight:600;color:var(--text-secondary);">Tiến độ: ${doneCount}/${chQuestions.length} (${pct}%)</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>

    <div id="chapter-question-slot"></div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;gap:10px;">
      <button type="button" class="btn-secondary apple-btn-press" id="ch-prev" ${currentIndex === 0 ? "disabled" : ""}>← Câu trước</button>
      <span style="font-size:13px;color:var(--text-secondary);">Câu ${currentIndex + 1} / ${chQuestions.length}</span>
      <button type="button" class="btn-primary apple-btn-press" id="ch-next" ${currentIndex >= chQuestions.length - 1 ? "disabled" : ""}>Câu tiếp theo →</button>
    </div>
  `;

  container.querySelectorAll(".ch-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedChapterId = Number(btn.dataset.ch);
      currentIndex = 0;
      renderChapterStudy(container, questions);
    });
  });

  if (currentQ) {
    const prog = state.progress[currentQ.id];
    const slot = container.querySelector("#chapter-question-slot");
    const qCard = renderQuestionCard(currentQ, {
      indexLabel: `Câu ${currentIndex + 1}/${chQuestions.length}`,
      showExplanation: true,
      selectedKey: prog ? prog.selected : null,
      isSubmitted: Boolean(prog),
      onSelect: (key) => {
        recordAnswer(currentQ.id, key, currentQ.verified_answer, currentQ.verification_status);
        addActivity("chapter", `Học ${chInfo.code} - ${currentQ.id}`);
        renderChapterStudy(container, questions);
      }
    });
    slot.appendChild(qCard);
  }

  container.querySelector("#ch-prev").addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      renderChapterStudy(container, questions);
    }
  });

  container.querySelector("#ch-next").addEventListener("click", () => {
    if (currentIndex < chQuestions.length - 1) {
      currentIndex++;
      renderChapterStudy(container, questions);
    }
  });
}
