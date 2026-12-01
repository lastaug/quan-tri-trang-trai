import { state, saveState } from "./state.js?v=20261201_01";
import { getEnrichedQuestions } from "./utils.js?v=20261201_01";
import { Icons } from "./components/icons.js?v=20261201_01";
import { renderDashboard } from "./views/dashboard.js?v=20261201_01";
import { renderChapterStudy } from "./views/chapterStudy.js?v=20261201_01";
import { renderPractice } from "./views/practice.js?v=20261201_01";
import { renderMockExam, stopExamTimer } from "./views/mockExam.js?v=20261201_01";
import { renderWrongAnswers } from "./views/wrongAnswers.js?v=20261201_01";
import { renderBookmarks } from "./views/bookmarks.js?v=20261201_01";
import { renderSearch } from "./views/search.js?v=20261201_01";
import { renderStats } from "./views/stats.js?v=20261201_01";

const ALL_QUESTIONS = getEnrichedQuestions();

const NAV_ITEMS = [
  { id: "dashboard", label: "Tổng quan", icon: Icons.home },
  { id: "chapters", label: "Học theo chương", icon: Icons.book },
  { id: "practice", label: "Luyện tập", icon: Icons.zap },
  { id: "exam", label: "Thi thử", icon: Icons.clock },
  { id: "wrong", label: "Câu sai", icon: Icons.alert },
  { id: "bookmarks", label: "Đã đánh dấu", icon: Icons.bookmark },
  { id: "search", label: "Tìm kiếm", icon: Icons.search },
  { id: "stats", label: "Thống kê", icon: Icons.chart }
];

let currentRoute = "dashboard";
let mobileMenuOpen = false;

function applyThemeAndFocus() {
  document.documentElement.classList.toggle("dark", state.theme === "dark");
  const shell = document.getElementById("app");
  shell.classList.toggle("focus-mode", state.focusMode);
  document.getElementById("focus-restore-btn").hidden = !state.focusMode;
}

function renderSidebar() {
  const sidebar = document.getElementById("sidebar");
  const wrongCount = Object.values(state.progress).filter((p) => p.wrongCount > 0).length;
  const bmCount = state.bookmarks.length;

  sidebar.classList.toggle("open", mobileMenuOpen);
  document.getElementById("sidebar-backdrop").hidden = !mobileMenuOpen;

  sidebar.innerHTML = `
    <div class="brand">
      <h1 class="brand-title">Quản Trị Trang Trại</h1>
      <p class="brand-sub">Giáo trình ĐH Nông Lâm (2020)</p>
    </div>
    <nav class="nav-list">
      ${NAV_ITEMS.map((item) => {
        let badge = "";
        if (item.id === "wrong" && wrongCount > 0) badge = `<span class="nav-badge">${wrongCount}</span>`;
        if (item.id === "bookmarks" && bmCount > 0) badge = `<span class="nav-badge">${bmCount}</span>`;
        return `
          <button type="button" class="nav-item ${currentRoute === item.id ? "active" : ""}" data-route="${item.id}">
            ${item.icon}
            <span>${item.label}</span>
            ${badge}
          </button>
        `;
      }).join("")}
    </nav>
  `;

  sidebar.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      mobileMenuOpen = false;
      navigate(btn.dataset.route);
    });
  });
}

function renderHeader() {
  const header = document.getElementById("app-header");
  const activeNav = NAV_ITEMS.find((n) => n.id === currentRoute) || NAV_ITEMS[0];

  header.innerHTML = `
    <div class="header-left">
      <button type="button" class="btn-secondary mobile-menu-btn apple-btn-press" id="mobile-menu-toggle" aria-label="Mở menu">
        ${Icons.menu}
      </button>
      <h2 class="header-title">${activeNav.label}</h2>
    </div>
    <div class="header-actions">
      <button type="button" class="btn-secondary apple-btn-press" id="focus-toggle-btn" title="Chế độ tập trung (ẩn thanh điều hướng)">
        ${Icons.focus}
        <span>Tập trung</span>
      </button>
      <button type="button" class="btn-secondary apple-btn-press" id="theme-toggle-btn" title="Đổi giao diện Sáng / Tối">
        ${state.theme === "dark" ? Icons.sun : Icons.moon}
        <span>${state.theme === "dark" ? "Sáng" : "Tối"}</span>
      </button>
    </div>
  `;

  header.querySelector("#mobile-menu-toggle").addEventListener("click", () => {
    mobileMenuOpen = !mobileMenuOpen;
    renderSidebar();
  });

  header.querySelector("#focus-toggle-btn").addEventListener("click", () => {
    state.focusMode = !state.focusMode;
    saveState();
    applyThemeAndFocus();
  });

  header.querySelector("#theme-toggle-btn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyThemeAndFocus();
    renderHeader();
  });
}

export function navigate(route) {
  if (currentRoute === "exam" && route !== "exam") {
    stopExamTimer();
  }
  currentRoute = route;
  renderSidebar();
  renderHeader();

  const main = document.getElementById("main-content");
  main.innerHTML = "";

  switch (route) {
    case "dashboard":
      renderDashboard(main, ALL_QUESTIONS, navigate);
      break;
    case "chapters":
      renderChapterStudy(main, ALL_QUESTIONS);
      break;
    case "practice":
      renderPractice(main, ALL_QUESTIONS);
      break;
    case "exam":
      renderMockExam(main, ALL_QUESTIONS);
      break;
    case "wrong":
      renderWrongAnswers(main, ALL_QUESTIONS);
      break;
    case "bookmarks":
      renderBookmarks(main, ALL_QUESTIONS);
      break;
    case "search":
      renderSearch(main, ALL_QUESTIONS);
      break;
    case "stats":
      renderStats(main, ALL_QUESTIONS);
      break;
    default:
      renderDashboard(main, ALL_QUESTIONS, navigate);
  }
}

document.getElementById("sidebar-backdrop").addEventListener("click", () => {
  mobileMenuOpen = false;
  renderSidebar();
});

document.getElementById("focus-restore-btn").addEventListener("click", () => {
  state.focusMode = false;
  saveState();
  applyThemeAndFocus();
});

applyThemeAndFocus();
navigate("dashboard");
