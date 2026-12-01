import { CHAPTERS, SUBJECT_INFO } from "../../data/chapters.js?v=20261201_01";
import { state } from "../state.js?v=20261201_01";
import { escapeHtml } from "../utils.js?v=20261201_01";

export function renderDashboard(container, questions, navigate) {
  const total = questions.length;
  const attemptedIds = Object.keys(state.progress);
  const attempted = attemptedIds.length;
  const correct = attemptedIds.filter((id) => state.progress[id].isCorrect === true).length;
  const wrong = attemptedIds.filter((id) => state.progress[id].isCorrect === false).length;
  const bookmarked = state.bookmarks.length;
  const pct = total > 0 ? Math.round((attempted / total) * 100) : 0;

  container.innerHTML = `
    <div class="hero-card">
      <div style="max-width:620px;">
        <h2 style="margin:0 0 6px;font-size:20px;letter-spacing:-0.02em;">${escapeHtml(SUBJECT_INFO.title)}</h2>
        <p style="margin:0;font-size:13.5px;color:var(--text-secondary);">${escapeHtml(SUBJECT_INFO.subtitle)}</p>
        <div style="margin-top:12px;display:flex;align-items:center;gap:10px;">
          <div class="progress-track" style="max-width:260px;">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
          <span style="font-size:12.5px;font-weight:600;color:var(--text-secondary);">${pct}% hoàn thành (${attempted}/${total})</span>
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn-primary apple-btn-press" id="dash-start-chapter">Học theo chương</button>
        <button type="button" class="btn-secondary apple-btn-press" id="dash-start-exam">Thi thử ngay</button>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <p class="stat-label">Tổng số câu hỏi</p>
        <p class="stat-value">${total}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Đã làm</p>
        <p class="stat-value">${attempted}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Trả lời đúng</p>
        <p class="stat-value" style="color:var(--success);">${correct}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Trả lời sai</p>
        <p class="stat-value" style="color:var(--danger);">${wrong}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Đã đánh dấu</p>
        <p class="stat-value" style="color:var(--accent);">${bookmarked}</p>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h3 style="margin:0;font-size:15px;">Tiến độ theo chương</h3>
          <button type="button" class="btn-ghost" id="dash-view-chapters">Xem tất cả</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${CHAPTERS.map((ch) => {
            const chQs = questions.filter((q) => q.chapter === ch.id);
            const chDone = chQs.filter((q) => state.progress[q.id]).length;
            const chPct = chQs.length ? Math.round((chDone / chQs.length) * 100) : 0;
            return `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:4px;">
                  <span style="font-weight:600;">${escapeHtml(ch.code)}: ${escapeHtml(ch.shortTitle)}</span>
                  <span style="color:var(--text-secondary);">${chDone}/${chQs.length}</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${chPct}%"></div></div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h3 style="margin:0;font-size:15px;">Lần thi thử & Hoạt động gần đây</h3>
          <button type="button" class="btn-ghost" id="dash-view-stats">Thống kê</button>
        </div>
        ${state.examHistory.length === 0 && state.recentActivity.length === 0
          ? `<p style="font-size:13px;color:var(--text-secondary);margin:8px 0;">Chưa có hoạt động học tập nào. Hãy bắt đầu học theo chương hoặc làm bài thi thử.</p>`
          : `
            <div style="display:flex;flex-direction:column;gap:8px;font-size:13px;">
              ${state.examHistory.slice(0, 3).map((ex) => `
                <div style="display:flex;justify-content:space-between;padding:8px 10px;border-radius:10px;background:var(--bg-surface-secondary);">
                  <span>Thi thử (${ex.correct}/${ex.scoredTotal} câu đúng)</span>
                  <strong>${ex.score10.toFixed(1)}/10</strong>
                </div>
              `).join("")}
              ${state.recentActivity.slice(0, 4).map((act) => `
                <div style="display:flex;justify-content:space-between;color:var(--text-secondary);font-size:12.5px;">
                  <span>• ${escapeHtml(act.label)}</span>
                  <span>${new Date(act.timestamp).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}</span>
                </div>
              `).join("")}
            </div>
          `}
      </div>
    </div>
  `;

  container.querySelector("#dash-start-chapter").addEventListener("click", () => navigate("chapters"));
  container.querySelector("#dash-start-exam").addEventListener("click", () => navigate("exam"));
  container.querySelector("#dash-view-chapters").addEventListener("click", () => navigate("chapters"));
  container.querySelector("#dash-view-stats").addEventListener("click", () => navigate("stats"));
}
