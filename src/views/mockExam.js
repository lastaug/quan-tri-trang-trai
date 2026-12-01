import { CHAPTERS } from "../../data/chapters.js?v=20261201_01";
import { state, saveState, saveExamResult, recordAnswer } from "../state.js?v=20261201_01";
import { createPopover } from "../components/popover.js?v=20261201_01";
import { shuffleArray, formatTime, escapeHtml, getStatusBadge } from "../utils.js?v=20261201_01";

let timerId = null;
let examConfig = {
  chapter: "all",
  count: "30",
  minutes: "30"
};
let lastResult = null;

export function stopExamTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

export function renderMockExam(container, allQuestions) {
  if (lastResult) {
    renderExamResult(container, allQuestions);
    return;
  }
  if (state.activeExam) {
    renderActiveExam(container, allQuestions);
    return;
  }
  renderExamSetup(container, allQuestions);
}

function renderExamSetup(container, allQuestions) {
  stopExamTimer();
  container.innerHTML = `
    <div class="card" style="max-width:680px;margin:0 auto;">
      <h2 style="margin:0 0 6px;font-size:18px;">Thi thử trắc nghiệm</h2>
      <p style="margin:0 0 16px;font-size:13px;color:var(--text-secondary);">
        Giao diện thi thử nghiêm túc với đồng hồ đếm ngược, tự động nộp bài khi hết giờ. Chỉ tính điểm trên các câu đã được xác minh đáp án.
      </p>

      <div class="grid-3" style="margin-bottom:16px;">
        <div>
          <label style="display:block;font-size:13px;font-weight:600;margin-bottom:6px;">Phạm vi:</label>
          <div id="ex-ch-slot"></div>
        </div>
        <div>
          <label style="display:block;font-size:13px;font-weight:600;margin-bottom:6px;">Số lượng câu:</label>
          <div id="ex-cnt-slot"></div>
        </div>
        <div>
          <label style="display:block;font-size:13px;font-weight:600;margin-bottom:6px;">Thời gian:</label>
          <div id="ex-time-slot"></div>
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn-primary apple-btn-press" id="ex-start">Bắt đầu làm bài</button>
      </div>
    </div>
  `;

  container.querySelector("#ex-ch-slot").appendChild(
    createPopover({
      id: "ex-ch-pop",
      value: examConfig.chapter,
      options: [
        { value: "all", label: "Toàn bộ ngân hàng" },
        ...CHAPTERS.map((c) => ({ value: String(c.id), label: `${c.code}` }))
      ],
      onChange: (v) => {
        examConfig.chapter = v;
        renderExamSetup(container, allQuestions);
      }
    })
  );

  container.querySelector("#ex-cnt-slot").appendChild(
    createPopover({
      id: "ex-cnt-pop",
      value: examConfig.count,
      options: [
        { value: "15", label: "15 câu" },
        { value: "30", label: "30 câu" },
        { value: "50", label: "50 câu" },
        { value: "all", label: "Tất cả" }
      ],
      onChange: (v) => {
        examConfig.count = v;
        renderExamSetup(container, allQuestions);
      }
    })
  );

  container.querySelector("#ex-time-slot").appendChild(
    createPopover({
      id: "ex-time-pop",
      value: examConfig.minutes,
      options: [
        { value: "10", label: "10 phút" },
        { value: "20", label: "20 phút" },
        { value: "30", label: "30 phút" },
        { value: "45", label: "45 phút" }
      ],
      onChange: (v) => {
        examConfig.minutes = v;
        renderExamSetup(container, allQuestions);
      }
    })
  );

  container.querySelector("#ex-start").addEventListener("click", () => {
    let pool = examConfig.chapter === "all"
      ? [...allQuestions]
      : allQuestions.filter((q) => q.chapter === Number(examConfig.chapter));
    pool = shuffleArray(pool);
    if (examConfig.count !== "all") pool = pool.slice(0, Number(examConfig.count));

    const totalSec = Number(examConfig.minutes) * 60;
    state.activeExam = {
      questionIds: pool.map((q) => q.id),
      answers: {},
      flagged: [],
      currentIndex: 0,
      remainingSec: totalSec,
      totalSec,
      chapterFilter: examConfig.chapter,
      startedAt: new Date().toISOString()
    };
    saveState();
    renderActiveExam(container, allQuestions);
  });
}

function submitExam(container, allQuestions) {
  stopExamTimer();
  const ex = state.activeExam;
  if (!ex) return;

  const qs = ex.questionIds.map((id) => allQuestions.find((q) => q.id === id)).filter(Boolean);
  const scorable = qs.filter((q) => q.verification_status !== "Chưa xác minh" && q.verified_answer);

  let correct = 0;
  let wrong = 0;
  let blank = 0;

  qs.forEach((q) => {
    const ans = ex.answers[q.id];
    if (!ans) {
      blank++;
      return;
    }
    recordAnswer(q.id, ans, q.verified_answer, q.verification_status);
    if (q.verification_status !== "Chưa xác minh" && q.verified_answer) {
      if (ans === q.verified_answer) correct++;
      else wrong++;
    }
  });

  const scoredTotal = scorable.length;
  const score10 = scoredTotal > 0 ? (correct / scoredTotal) * 10 : 0;
  const durationSec = ex.totalSec - ex.remainingSec;

  const result = {
    id: "EX_" + Date.now(),
    date: new Date().toISOString(),
    total: qs.length,
    scoredTotal,
    correct,
    wrong,
    blank,
    score10,
    durationSec,
    chapterFilter: ex.chapterFilter,
    questions: qs,
    answers: { ...ex.answers }
  };

  saveExamResult({
    id: result.id,
    date: result.date,
    total: result.total,
    scoredTotal: result.scoredTotal,
    correct: result.correct,
    wrong: result.wrong,
    blank: result.blank,
    score10: result.score10,
    durationSec: result.durationSec,
    chapterFilter: result.chapterFilter
  });

  lastResult = result;
  renderExamResult(container, allQuestions);
}

function renderActiveExam(container, allQuestions) {
  const ex = state.activeExam;
  const qs = ex.questionIds.map((id) => allQuestions.find((q) => q.id === id)).filter(Boolean);
  const q = qs[ex.currentIndex];
  const selected = ex.answers[q.id] || null;
  const isFlagged = ex.flagged.includes(q.id);

  stopExamTimer();
  timerId = setInterval(() => {
    if (!state.activeExam) {
      stopExamTimer();
      return;
    }
    state.activeExam.remainingSec--;
    const clockEl = container.querySelector("#ex-clock");
    if (clockEl) clockEl.textContent = formatTime(state.activeExam.remainingSec);
    if (state.activeExam.remainingSec % 5 === 0) saveState();
    if (state.activeExam.remainingSec <= 0) {
      submitExam(container, allQuestions);
    }
  }, 1000);

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:10px;flex-wrap:wrap;">
      <div style="display:flex;align-items:center;gap:10px;">
        <span class="badge badge-neutral" style="font-size:13px;padding:5px 10px;">⏱ <strong id="ex-clock">${formatTime(ex.remainingSec)}</strong></span>
        <span style="font-size:13.5px;font-weight:600;">Câu ${ex.currentIndex + 1}/${qs.length}</span>
      </div>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn-secondary apple-btn-press" id="ex-flag">${isFlagged ? "★ Bỏ đánh dấu" : "☆ Đánh dấu"}</button>
        <button type="button" class="btn-primary apple-btn-press" id="ex-submit">Nộp bài</button>
      </div>
    </div>

    <div class="exam-layout">
      <div>
        <div class="question-card">
          <div class="question-meta">
            <span class="badge badge-neutral">Chương ${q.chapter} • ${escapeHtml(q.topic)}</span>
            ${getStatusBadge(q.verification_status)}
          </div>
          <p class="question-text">${escapeHtml(q.question)}</p>
          <div class="options-list">
            ${Object.entries(q.options).map(([key, text]) => `
              <button type="button" class="option-btn apple-btn-press ${selected === key ? "selected" : ""}" data-key="${key}">
                <span class="option-key">${key}</span>
                <span>${escapeHtml(text)}</span>
              </button>
            `).join("")}
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;margin-top:14px;">
          <button type="button" class="btn-secondary apple-btn-press" id="ex-prev" ${ex.currentIndex === 0 ? "disabled" : ""}>← Câu trước</button>
          <button type="button" class="btn-secondary apple-btn-press" id="ex-next" ${ex.currentIndex >= qs.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
        </div>
      </div>

      <div class="card">
        <h4 style="margin:0 0 10px;font-size:13.5px;">Bảng câu hỏi</h4>
        <div class="palette-grid">
          ${qs.map((item, idx) => {
            const cls = [
              "palette-btn",
              idx === ex.currentIndex ? "current" : "",
              ex.answers[item.id] ? "answered" : "",
              ex.flagged.includes(item.id) ? "flagged" : ""
            ].filter(Boolean).join(" ");
            return `<button type="button" class="${cls}" data-idx="${idx}">${idx + 1}</button>`;
          }).join("")}
        </div>
      </div>
    </div>
  `;

  container.querySelectorAll(".option-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      ex.answers[q.id] = btn.dataset.key;
      saveState();
      renderActiveExam(container, allQuestions);
    });
  });

  container.querySelector("#ex-flag").addEventListener("click", () => {
    const i = ex.flagged.indexOf(q.id);
    if (i >= 0) ex.flagged.splice(i, 1);
    else ex.flagged.push(q.id);
    saveState();
    renderActiveExam(container, allQuestions);
  });

  container.querySelector("#ex-prev").addEventListener("click", () => {
    if (ex.currentIndex > 0) {
      ex.currentIndex--;
      saveState();
      renderActiveExam(container, allQuestions);
    }
  });

  container.querySelector("#ex-next").addEventListener("click", () => {
    if (ex.currentIndex < qs.length - 1) {
      ex.currentIndex++;
      saveState();
      renderActiveExam(container, allQuestions);
    }
  });

  container.querySelectorAll(".palette-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      ex.currentIndex = Number(btn.dataset.idx);
      saveState();
      renderActiveExam(container, allQuestions);
    });
  });

  container.querySelector("#ex-submit").addEventListener("click", () => {
    const answeredCount = Object.keys(ex.answers).length;
    if (confirm(`Bạn đã làm ${answeredCount}/${qs.length} câu. Xác nhận nộp bài?`)) {
      submitExam(container, allQuestions);
    }
  });
}

function renderExamResult(container, allQuestions) {
  const r = lastResult;
  const pct = r.scoredTotal > 0 ? Math.round((r.correct / r.scoredTotal) * 100) : 0;

  container.innerHTML = `
    <div class="card" style="margin-bottom:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <h2 style="margin:0 0 4px;font-size:20px;">Kết quả bài thi: ${r.score10.toFixed(1)} / 10 điểm</h2>
          <p style="margin:0;font-size:13px;color:var(--text-secondary);">
            Đúng ${r.correct}/${r.scoredTotal} câu tính điểm (${pct}%) • Sai: ${r.wrong} • Bỏ trống: ${r.blank} • Thời gian: ${formatTime(r.durationSec)}
          </p>
        </div>
        <button type="button" class="btn-primary apple-btn-press" id="ex-new">Làm đề thi mới</button>
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:10px;">
      ${r.questions.map((q, idx) => {
        const userAns = r.answers[q.id];
        const isUnverified = q.verification_status === "Chưa xác minh" || !q.verified_answer;
        const isCorrect = !isUnverified && userAns === q.verified_answer;
        return `
          <div class="card" style="padding:14px 16px;">
            <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
              <strong>Câu ${idx + 1} (Chương ${q.chapter})</strong>
              ${isUnverified ? `<span class="badge badge-unverified">Không tính điểm</span>` : isCorrect ? `<span class="badge badge-verified">Đúng</span>` : `<span class="badge badge-neutral" style="color:var(--danger);">Sai</span>`}
            </div>
            <p style="margin:0 0 6px;font-size:14px;font-weight:600;">${escapeHtml(q.question)}</p>
            <p style="margin:0 0 4px;font-size:13px;">
              Bạn chọn: <strong>${userAns || "Bỏ trống"}</strong> •
              Đáp án đúng: <strong style="color:var(--success);">${isUnverified ? "Chưa xác minh" : q.verified_answer}</strong>
            </p>
            <p style="margin:0;font-size:12.5px;color:var(--text-secondary);">${escapeHtml(q.explanation)} (${escapeHtml(q.reference)})</p>
          </div>
        `;
      }).join("")}
    </div>
  `;

  container.querySelector("#ex-new").addEventListener("click", () => {
    lastResult = null;
    renderMockExam(container, allQuestions);
  });
}
