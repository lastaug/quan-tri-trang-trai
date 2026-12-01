import { CHAPTERS } from "../../data/chapters.js?v=20261201_01";
import { state } from "../state.js?v=20261201_01";
import { createPopover } from "../components/popover.js?v=20261201_01";
import { escapeHtml, getStatusBadge } from "../utils.js?v=20261201_01";

let query = "";
let srChapterFilter = "all";
let statusFilter = "all";

export function renderSearch(container, allQuestions) {
  const qLower = query.trim().toLowerCase();
  const filtered = allQuestions.filter((q) => {
    if (srChapterFilter !== "all" && q.chapter !== Number(srChapterFilter)) return false;
    if (statusFilter === "verified" && q.verification_status !== "Đã xác minh") return false;
    if (statusFilter === "adjusted" && q.verification_status !== "Đã điều chỉnh") return false;
    if (statusFilter === "unverified" && q.verification_status !== "Chưa xác minh") return false;
    if (statusFilter === "learned" && !state.progress[q.id]) return false;
    if (statusFilter === "unlearned" && state.progress[q.id]) return false;
    if (qLower) {
      const hay = `${q.question} ${q.topic} ${Object.values(q.options).join(" ")} ${q.explanation}`.toLowerCase();
      if (!hay.includes(qLower)) return false;
    }
    return true;
  });

  container.innerHTML = `
    <div class="card" style="margin-bottom:14px;">
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
        <input type="search" id="sr-input" class="input-field" style="flex:1;min-width:220px;" placeholder="Tìm kiếm nội dung câu hỏi, từ khóa, chủ đề..." value="${escapeHtml(query)}" />
        <div id="sr-ch-slot"></div>
        <div id="sr-st-slot"></div>
      </div>
      <p style="margin:8px 0 0;font-size:12.5px;color:var(--text-secondary);">Tìm thấy <strong>${filtered.length}</strong> / ${allQuestions.length} câu hỏi</p>
    </div>

    <div style="display:flex;flex-direction:column;gap:10px;">
      ${filtered.map((q) => `
        <div class="card" style="padding:14px 16px;">
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">
            <span class="badge badge-neutral">${escapeHtml(q.id)} • Chương ${q.chapter} • ${escapeHtml(q.topic)}</span>
            ${getStatusBadge(q.verification_status)}
          </div>
          <p style="margin:0 0 6px;font-size:14px;font-weight:600;">${escapeHtml(q.question)}</p>
          <p style="margin:0 0 4px;font-size:13px;">
            Đáp án: <strong style="color:var(--success);">${q.verified_answer ? `${q.verified_answer}. ${escapeHtml(q.options[q.verified_answer])}` : "Chưa xác minh"}</strong>
          </p>
          <p style="margin:0;font-size:12.5px;color:var(--text-secondary);">${escapeHtml(q.explanation)} (${escapeHtml(q.reference)})</p>
        </div>
      `).join("")}
    </div>
  `;

  const input = container.querySelector("#sr-input");
  input.addEventListener("input", (e) => {
    query = e.target.value;
    renderSearch(container, allQuestions);
    const nextInput = container.querySelector("#sr-input");
    nextInput.focus();
    nextInput.setSelectionRange(query.length, query.length);
  });

  container.querySelector("#sr-ch-slot").appendChild(
    createPopover({
      id: "sr-ch-pop",
      value: srChapterFilter,
      options: [
        { value: "all", label: "Tất cả chương" },
        ...CHAPTERS.map((c) => ({ value: String(c.id), label: c.code }))
      ],
      onChange: (v) => {
        srChapterFilter = v;
        renderSearch(container, allQuestions);
      }
    })
  );

  container.querySelector("#sr-st-slot").appendChild(
    createPopover({
      id: "sr-st-pop",
      value: statusFilter,
      options: [
        { value: "all", label: "Mọi trạng thái" },
        { value: "verified", label: "Đã xác minh" },
        { value: "adjusted", label: "Đã điều chỉnh" },
        { value: "unverified", label: "Chưa xác minh" },
        { value: "learned", label: "Đã học" },
        { value: "unlearned", label: "Chưa học" }
      ],
      onChange: (v) => {
        statusFilter = v;
        renderSearch(container, allQuestions);
      }
    })
  );
}
