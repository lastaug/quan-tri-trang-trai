import { CHAPTERS } from "../../data/chapters.js?v=20261201_01";
import { state } from "../state.js?v=20261201_01";
import { escapeHtml, formatTime } from "../utils.js?v=20261201_01";

export function renderStats(container, allQuestions) {
  const attemptedIds = Object.keys(state.progress);
  const totalAttempted = attemptedIds.length;
  const correct = attemptedIds.filter((id) => state.progress[id].isCorrect === true).length;
  const wrong = attemptedIds.filter((id) => state.progress[id].isCorrect === false).length;
  const accuracy = totalAttempted > 0 ? Math.round((correct / totalAttempted) * 100) : 0;

  container.innerHTML = `
    <div class="stats-grid" style="margin-top:0;">
      <div class="stat-card">
        <p class="stat-label">Tổng câu đã làm</p>
        <p class="stat-value">${totalAttempted} / ${allQuestions.length}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Tỷ lệ trả lời đúng</p>
        <p class="stat-value" style="color:var(--success);">${accuracy}%</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Số câu sai</p>
        <p class="stat-value" style="color:var(--danger);">${wrong}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Số lần thi thử</p>
        <p class="stat-value">${state.examHistory.length}</p>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 style="margin:0 0 12px;font-size:15px;">Kết quả theo từng chương</h3>
        <div style="display:flex;flex-direction:column;gap:12px;">
          ${CHAPTERS.map((ch) => {
            const qs = allQuestions.filter((q) => q.chapter === ch.id);
            const done = qs.filter((q) => state.progress[q.id]);
            const ok = done.filter((q) => state.progress[q.id].isCorrect === true).length;
            const rate = done.length ? Math.round((ok / done.length) * 100) : 0;
            return `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px;">
                  <strong>${escapeHtml(ch.code)}: ${escapeHtml(ch.shortTitle)}</strong>
                  <span>${ok}/${done.length} đúng (${rate}%)</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${rate}%"></div></div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 12px;font-size:15px;">Lịch sử các lần thi thử</h3>
        ${state.examHistory.length === 0
          ? `<p style="font-size:13px;color:var(--text-secondary);margin:0;">Chưa có lịch sử thi thử.</p>`
          : `<div style="display:flex;flex-direction:column;gap:8px;">
              ${state.examHistory.map((ex) => `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:10px;background:var(--bg-surface-secondary);font-size:13px;">
                  <div>
                    <strong>${ex.score10.toFixed(1)}/10 điểm</strong>
                    <div style="font-size:11.5px;color:var(--text-secondary);">Đúng ${ex.correct}/${ex.scoredTotal} • ${formatTime(ex.durationSec)}</div>
                  </div>
                  <span style="font-size:11.5px;color:var(--text-secondary);">${new Date(ex.date).toLocaleDateString("vi-VN")}</span>
                </div>
              `).join("")}
            </div>`
        }
      </div>
    </div>
  `;
}
