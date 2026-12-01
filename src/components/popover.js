import { Icons } from "./icons.js?v=20261201_01";
import { escapeHtml } from "../utils.js?v=20261201_01";

/**
 * Custom Apple-style Popover Dropdown (replaces native <select>).
 */
export function createPopover({ id, options, value, onChange, labelPrefix = "" }) {
  const selected = options.find((o) => String(o.value) === String(value)) || options[0];
  const wrap = document.createElement("div");
  wrap.className = "popover-wrap";
  wrap.id = id;

  wrap.innerHTML = `
    <button type="button" class="popover-trigger apple-btn-press" aria-haspopup="listbox" aria-expanded="false">
      <span>${escapeHtml(labelPrefix)}${escapeHtml(selected ? selected.label : "")}</span>
      ${Icons.chevronDown}
    </button>
    <div class="popover-menu" role="listbox" hidden>
      ${options
        .map(
          (opt) => `
        <button type="button" class="popover-item ${String(opt.value) === String(value) ? "active" : ""}" data-value="${escapeHtml(opt.value)}" role="option">
          <span>${escapeHtml(opt.label)}</span>
          ${String(opt.value) === String(value) ? Icons.check : ""}
        </button>
      `
        )
        .join("")}
    </div>
  `;

  const trigger = wrap.querySelector(".popover-trigger");
  const menu = wrap.querySelector(".popover-menu");

  const close = () => {
    wrap.classList.remove("open");
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
  };

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = !menu.hidden;
    if (isOpen) {
      close();
    } else {
      wrap.classList.add("open");
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
    }
  });

  menu.querySelectorAll(".popover-item").forEach((item) => {
    item.addEventListener("click", () => {
      const val = item.dataset.value;
      close();
      onChange(val);
    });
  });

  const onPointerDown = (e) => {
    if (!wrap.contains(e.target)) close();
  };
  document.addEventListener("pointerdown", onPointerDown);

  return wrap;
}
