import { CHAPTERS } from "../../data/chapters.js?v=20261201_01";
import { state, toggleBookmark } from "../state.js?v=20261201_01";
import { createPopover } from "../components/popover.js?v=20261201_01";
import { escapeHtml, getStatusBadge } from "../utils.js?v=20261201_01";

let bmChapterFilter = "all";

export function renderBookmarks(container, allQuestions) {
  let list = allQuestions.filter((q) => state.bookmarks.includes(q.id));
  if (bmChapterFilter !== "all") {
    list = list.filter((q) => q.chapter === Number(bmChapterFilter));
  }

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:10px;flex-wrap:wrap;">
      <div id="bm-filter-slot"></div>
      <span style="font-size:13px;color:var(--text-secondary);">Tổng cộng: <strong>${list.length}</strong> câu đã đánh dấu</span>
    </div>

    ${list.length === 0
      ? `<div class="card"><p style="margin:0;font-size:13.5px;color:var(--text-secondary);">Chưa có câu hỏi nào được đánh dấu.</p></div>`
      : `<div style="display:flex;flex-direction:column;gap:10px;">
          ${list.map((q) => `
            <div class="card" style="padding:14px 16px;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
                <div style="display:flex;gap:6px;align-items:center;">
                  <span class="badge badge-neutral">Chương ${q.chapter} • ${escapeHtml(q.topic)}</span>
                  ${getStatusBadge(q.verification_status)}
                </div>
                <button type="button" class="btn-secondary apple-btn-press bm-remove-btn" data-id="${q.id}">Xóa đánh dấu</button>
              </div>
              <p style="margin:0 0 6px;font-size:14px;font-weight:600;">${escapeHtml(q.question)}</p>
              <p style="margin:0;font-size:13px;color:var(--text-secondary);">
                Đáp án: <strong style="color:var(--success);">${q.verified_answer ? `${q.verified_answer}. ${escapeHtml(q.options[q.verified_answer])}` : "Chưa xác minh"}</strong>
              </p>
            </div>
          `).join("")}
        </div>`
    }
  `;

  container.querySelector("#bm-filter-slot").appendChild(
    createPopover({
      id: "bm-ch-pop",
      value: bmChapterFilter,
      options: [
        { value: "all", label: "Tất cả các chương" },
        ...CHAPTERS.map((c) => ({ value: String(c.id), label: c.code }))
      ],
      onChange: (v) => {
        bmChapterFilter = v;
        renderBookmarks(container, allQuestions);
      }
    })
  );

  container.querySelectorAll(".bm-remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleBookmark(btn.dataset.id);
      renderBookmarks(container, allQuestions);
    });
  });
}
