import { CHAPTERS } from "../../data/chapters.js?v=20261201_01";
import { state, recordAnswer, addActivity } from "../state.js?v=20261201_01";
import { createPopover } from "../components/popover.js?v=20261201_01";
import { renderQuestionCard } from "../components/questionView.js?v=20261201_01";
import { shuffleArray, escapeHtml } from "../utils.js?v=20261201_01";

let session = null; // { questions, index, answers, showExplanation, finished }
let config = {
  chapters: [1, 2, 3, 4, 5],
  count: "20",
  order: "random",
  filter: "all",
  showExplanation: true
};

export function renderPractice(container, allQuestions) {
  if (!session) {
    renderSetup(container, allQuestions);
    return;
  }
  if (session.finished) {
    renderSummary(container, allQuestions);
    return;
  }
  renderSession(container, allQuestions);
}

function renderSetup(container, allQuestions) {
  container.innerHTML = `
    <div class="card" style="max-width:720px;margin:0 auto;">
      <h2 style="margin:0 0 6px;font-size:18px;">Luyện tập tự do</h2>
      <p style="margin:0 0 16px;font-size:13px;color:var(--text-secondary);">Tùy chỉnh phạm vi chương, số lượng câu hỏi và chế độ hiển thị lời giải.</p>

      <div style="margin-bottom:14px;">
        <label style="display:block;font-size:13px;font-weight:600;margin-bottom:8px;">Chọn chương:</label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${CHAPTERS.map((ch) => {
            const checked = config.chapters.includes(ch.id);
            return `
              <button type="button" class="${checked ? "btn-primary" : "btn-secondary"} apple-btn-press pr-ch-btn" data-ch="${ch.id}">
                ${escapeHtml(ch.code)}
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:14px;">
        <div>
          <label style="display:block;font-size:13px;font-weight:600;margin-bottom:6px;">Số lượng câu:</label>
          <div id="pr-count-slot"></div>
        </div>
        <div>
          <label style="display:block;font-size:13px;font-weight:600;margin-bottom:6px;">Thứ tự câu hỏi:</label>
          <div id="pr-order-slot"></div>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:16px;">
        <div>
          <label style="display:block;font-size:13px;font-weight:600;margin-bottom:6px;">Bộ lọc câu hỏi:</label>
          <div id="pr-filter-slot"></div>
        </div>
        <div>
          <label style="display:block;font-size:13px;font-weight:600;margin-bottom:6px;">Hiển thị giải thích:</label>
          <button type="button" class="btn-secondary apple-btn-press" id="pr-toggle-exp">
            ${config.showExplanation ? "✓ Hiện giải thích sau mỗi câu" : "Ẩn giải thích khi làm"}
          </button>
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn-primary apple-btn-press" id="pr-start">Bắt đầu luyện tập</button>
      </div>
    </div>
  `;

  container.querySelectorAll(".pr-ch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ch = Number(btn.dataset.ch);
      if (config.chapters.includes(ch)) {
        if (config.chapters.length > 1) config.chapters = config.chapters.filter((c) => c !== ch);
      } else {
        config.chapters.push(ch);
      }
      renderSetup(container, allQuestions);
    });
  });

  container.querySelector("#pr-count-slot").appendChild(
    createPopover({
      id: "pr-count-pop",
      value: config.count,
      options: [
        { value: "10", label: "10 câu" },
        { value: "20", label: "20 câu" },
        { value: "40", label: "40 câu" },
        { value: "all", label: "Tất cả câu phù hợp" }
      ],
      onChange: (v) => {
        config.count = v;
        renderSetup(container, allQuestions);
      }
    })
  );

  container.querySelector("#pr-order-slot").appendChild(
    createPopover({
      id: "pr-order-pop",
      value: config.order,
      options: [
        { value: "random", label: "Ngẫu nhiên" },
        { value: "sequential", label: "Theo thứ tự" }
      ],
      onChange: (v) => {
        config.order = v;
        renderSetup(container, allQuestions);
      }
    })
  );

  container.querySelector("#pr-filter-slot").appendChild(
    createPopover({
      id: "pr-filter-pop",
      value: config.filter,
      options: [
        { value: "all", label: "Tất cả câu hỏi" },
        { value: "unattempted", label: "Chưa từng trả lời" },
        { value: "wrong", label: "Câu đã trả lời sai" },
        { value: "bookmarked", label: "Câu đã đánh dấu" }
      ],
      onChange: (v) => {
        config.filter = v;
        renderSetup(container, allQuestions);
      }
    })
  );

  container.querySelector("#pr-toggle-exp").addEventListener("click", () => {
    config.showExplanation = !config.showExplanation;
    renderSetup(container, allQuestions);
  });

  container.querySelector("#pr-start").addEventListener("click", () => {
    let pool = allQuestions.filter((q) => config.chapters.includes(q.chapter));
    if (config.filter === "unattempted") pool = pool.filter((q) => !state.progress[q.id]);
    if (config.filter === "wrong") pool = pool.filter((q) => state.progress[q.id]?.isCorrect === false);
    if (config.filter === "bookmarked") pool = pool.filter((q) => state.bookmarks.includes(q.id));

    if (pool.length === 0) {
      alert("Không có câu hỏi nào phù hợp với bộ lọc hiện tại.");
      return;
    }

    if (config.order === "random") pool = shuffleArray(pool);
    if (config.count !== "all") pool = pool.slice(0, Number(config.count));

    session = {
      questions: pool,
      index: 0,
      answers: {},
      showExplanation: config.showExplanation,
      finished: false
    };
    addActivity("practice", `Bắt đầu luyện tập (${pool.length} câu)`);
    renderPractice(container, allQuestions);
  });
}

function renderSession(container, allQuestions) {
  const q = session.questions[session.index];
  const selected = session.answers[q.id] || null;

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:10px;flex-wrap:wrap;">
      <span style="font-size:13.5px;font-weight:600;">Luyện tập • Câu ${session.index + 1}/${session.questions.length}</span>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn-secondary apple-btn-press" id="pr-finish">Kết thúc</button>
      </div>
    </div>
    <div id="pr-q-slot"></div>
    <div style="display:flex;justify-content:space-between;margin-top:14px;">
      <button type="button" class="btn-secondary apple-btn-press" id="pr-prev" ${session.index === 0 ? "disabled" : ""}>← Câu trước</button>
      <button type="button" class="btn-primary apple-btn-press" id="pr-next">
        ${session.index >= session.questions.length - 1 ? "Xem kết quả" : "Câu tiếp theo →"}
      </button>
    </div>
  `;

  container.querySelector("#pr-q-slot").appendChild(
    renderQuestionCard(q, {
      indexLabel: `Câu ${session.index + 1}/${session.questions.length}`,
      showExplanation: session.showExplanation,
      selectedKey: selected,
      isSubmitted: selected !== null && session.showExplanation,
      onSelect: (key) => {
        session.answers[q.id] = key;
        recordAnswer(q.id, key, q.verified_answer, q.verification_status);
        renderSession(container, allQuestions);
      }
    })
  );

  container.querySelector("#pr-prev").addEventListener("click", () => {
    if (session.index > 0) {
      session.index--;
      renderSession(container, allQuestions);
    }
  });

  container.querySelector("#pr-next").addEventListener("click", () => {
    if (session.index < session.questions.length - 1) {
      session.index++;
      renderSession(container, allQuestions);
    } else {
      session.finished = true;
      renderPractice(container, allQuestions);
    }
  });

  container.querySelector("#pr-finish").addEventListener("click", () => {
    session.finished = true;
    renderPractice(container, allQuestions);
  });
}

function renderSummary(container, allQuestions) {
  const qs = session.questions;
  const scorable = qs.filter((q) => q.verification_status !== "Chưa xác minh" && q.verified_answer);
  const correct = scorable.filter((q) => session.answers[q.id] === q.verified_answer).length;
  const wrongList = scorable.filter((q) => session.answers[q.id] && session.answers[q.id] !== q.verified_answer);

  container.innerHTML = `
    <div class="card" style="max-width:760px;margin:0 auto;">
      <h2 style="margin:0 0 6px;font-size:19px;">Kết quả luyện tập</h2>
      <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-secondary);">
        Đúng <strong>${correct}/${scorable.length}</strong> câu đã xác minh
        ${scorable.length < qs.length ? `(loại trừ ${qs.length - scorable.length} câu chưa xác minh khỏi mẫu số)` : ""}.
      </p>
      <div style="display:flex;gap:8px;margin-bottom:16px;">
        <button type="button" class="btn-primary apple-btn-press" id="pr-new">Luyện tập mới</button>
      </div>
      ${wrongList.length > 0 ? `
        <h3 style="font-size:15px;margin:12px 0 8px;">Các câu cần ôn lại (${wrongList.length})</h3>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${wrongList.map((q) => `
            <div style="padding:12px;border-radius:12px;background:var(--bg-surface-secondary);font-size:13px;">
              <p style="margin:0 0 4px;font-weight:600;">${escapeHtml(q.question)}</p>
              <p style="margin:0;color:var(--danger);">Bạn chọn: ${session.answers[q.id]} • Đáp án đúng: <strong style="color:var(--success);">${q.verified_answer}</strong></p>
              <p style="margin:4px 0 0;color:var(--text-secondary);">${escapeHtml(q.explanation)}</p>
            </div>
          `).join("")}
        </div>
      ` : `<p style="color:var(--success);font-size:13.5px;font-weight:600;">Tuyệt vời! Bạn không sai câu nào trong phiên luyện tập này.</p>`}
    </div>
  `;

  container.querySelector("#pr-new").addEventListener("click", () => {
    session = null;
    renderPractice(container, allQuestions);
  });
}
