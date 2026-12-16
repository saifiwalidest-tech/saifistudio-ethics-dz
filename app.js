// Interactive controller for Algerian Ethics & Conduct Portal
// Intellectual Property © 2026 saifistudio

(function () {
  const data = window.ETHICS_DATA;
  if (!data) return;

  const ICONS = {
    "sparkles": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2L12 3z"/></svg>`,
    "book-open": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    "compass": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    "scale": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M3 14l2-7 2 7a2 2 0 0 1-4 0z"/><path d="M17 14l2-7 2 7a2 2 0 0 1-4 0z"/><path d="M8 21h8"/></svg>`,
    "shield-check": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`,
    "users": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    "briefcase": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    "alert-triangle": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    "gavel": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 13l-8.5 8.5a2.12 2.12 0 1 1-3-3L11 10"/><path d="M16 16l6-6"/><path d="M8 8l6-6"/><path d="M9 7l8 8"/></svg>`,
    "landmark": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,
    "cpu": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
    "file-check": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M9 15l2 2 4-4"/></svg>`,
    "award": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
    "help-circle": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    "library": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`
  };

  const CHEVRON_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;

  const iconGridEl = document.getElementById("icon-grid");
  const lecturesListEl = document.getElementById("lectures-list");
  const searchInput = document.getElementById("search-input");
  const searchStatsEl = document.getElementById("search-stats");
  const expandAllBtn = document.getElementById("expand-all-btn");
  const collapseAllBtn = document.getElementById("collapse-all-btn");
  const filterBtns = document.querySelectorAll(".pill-btn");

  let activeFilter = "all";
  let searchTerm = "";
  let activeSectionId = null;

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(text, query) {
    let html = escapeHtml(text);

    // Linkify URLs
    html = html.replace(/(https?:\/\/[^\s)]+)/g, (url) => {
      return `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`;
    });

    // Highlight verification markers honestly
    html = html.replace(/(«?يُتحقق[^»)]*»?|تُراجع[^.)]*)/g, (m) => {
      return `<span class="verify-chip">${m}</span>`;
    });

    // Highlight Algerian legal references
    html = html.replace(
      /(الأمر\s*(?:رقم\s*)?\d{2}-\d{2}|القانون(?:\s+العضوي)?\s*(?:رقم\s*)?\d{2}-\d{2}|المرسوم(?:\s+التنفيذي|\s+الرئاسي)?\s*(?:رقم\s*)?\d{2}-\d{2,3}|القرار\s*\d{3}|المادتان\s*\d+\s*و\d+|المواد\s*من\s*\d+\s*إلى\s*\d+|المادة\s*\d+(?:\s*مكرر)?)/g,
      (m) => `<span class="law-chip">${m}</span>`
    );

    if (query) {
      const safeQ = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rx = new RegExp(`(${safeQ})`, "gi");
      // Avoid breaking HTML tags by only replacing text outside tags
      html = html.replace(/(<[^>]+>)|([^<]+)/g, (full, tag, txt) => {
        if (tag) return tag;
        return txt.replace(rx, '<mark class="search-hit">$1</mark>');
      });
    }

    return html;
  }

  function renderBlock(block, query) {
    if (block.type === "p") {
      return `<p>${formatRichText(block.text, query)}</p>`;
    }
    if (block.type === "table") {
      const headers = block.headers
        .map((h) => `<th>${formatRichText(h, query)}</th>`)
        .join("");
      const rows = block.rows
        .map(
          (r) =>
            `<tr>${r.map((c) => `<td>${formatRichText(c, query)}</td>`).join("")}</tr>`
        )
        .join("");
      return `
        <div class="table-wrap">
          <table class="legal-table">
            <thead><tr>${headers}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    }
    return "";
  }

  function matchesFilter(sec) {
    if (activeFilter === "all") return true;
    if (activeFilter === "axes") return sec.kind === "axis";
    if (activeFilter === "laws") {
      return ["axis-2", "axis-4", "axis-5", "axis-7", "axis-8"].includes(sec.id);
    }
    if (activeFilter === "cases") return sec.id === "axis-10";
    if (activeFilter === "extras") {
      return ["overview", "intro", "conclusion", "questions", "references"].includes(sec.id);
    }
    return true;
  }

  function sectionMatchesSearch(sec, q) {
    if (!q) return true;
    const ql = q.toLowerCase();
    if (sec.title.toLowerCase().includes(ql)) return true;
    if (sec.introBlocks.some((b) => JSON.stringify(b).toLowerCase().includes(ql))) return true;
    return sec.subsections.some(
      (sub) =>
        sub.title.toLowerCase().includes(ql) ||
        sub.blocks.some((b) => JSON.stringify(b).toLowerCase().includes(ql))
    );
  }

  function subMatchesSearch(sub, q) {
    if (!q) return true;
    const ql = q.toLowerCase();
    return (
      sub.title.toLowerCase().includes(ql) ||
      sub.blocks.some((b) => JSON.stringify(b).toLowerCase().includes(ql))
    );
  }

  function getKicker(sec) {
    if (sec.kind === "axis") return `المحور ${String(sec.number).padStart(2, "0")}`;
    if (sec.kind === "overview") return "البطاقة التمهيدية";
    if (sec.kind === "intro") return "المدخل المنهجي";
    if (sec.kind === "conclusion") return "الخلاصة والتوصيات";
    if (sec.kind === "questions") return "التقييم الذاتي";
    return "المصادر والمراجع";
  }

  function renderIconGrid(filteredSections) {
    iconGridEl.innerHTML = filteredSections
      .map((sec) => {
        const isActive = activeSectionId === sec.id;
        return `
          <button type="button" class="icon-card ${isActive ? "active" : ""}" data-target="${sec.id}">
            <div class="icon-card-head">
              <div class="icon-circle">${ICONS[sec.icon] || ICONS["book-open"]}</div>
              <span class="icon-tag">${getKicker(sec)}</span>
            </div>
            <div class="icon-card-title">${escapeHtml(sec.title)}</div>
            <div class="icon-card-count">${sec.subsections.length} عناوين فرعية قابلة للفتح</div>
          </button>
        `;
      })
      .join("");

    iconGridEl.querySelectorAll(".icon-card").forEach((card) => {
      card.addEventListener("click", () => {
        const targetId = card.getAttribute("data-target");
        activeSectionId = targetId;
        const axisCard = document.getElementById(`sec-${targetId}`);
        if (axisCard) {
          axisCard.classList.add("open");
          axisCard.scrollIntoView({ behavior: "smooth", block: "start" });
          // Auto-open first subtopic if none open
          const firstSub = axisCard.querySelector(".subtopic-item");
          if (firstSub && !axisCard.querySelector(".subtopic-item.open")) {
            firstSub.classList.add("open");
          }
        }
        renderIconGrid(filteredSections);
      });
    });
  }

  function renderLectures() {
    const q = searchTerm.trim();
    const filtered = data.sections.filter(
      (sec) => matchesFilter(sec) && sectionMatchesSearch(sec, q)
    );

    renderIconGrid(filtered);

    if (q) {
      searchStatsEl.textContent = `تم العثور على ${filtered.length} أقسام مطابقة لعبارة "${q}"`;
    } else {
      searchStatsEl.textContent = `يعرض ${filtered.length} من أصل ${data.sections.length} أقسام — اضغط على أي أيقونة أو عنوان لفتح نافذته المذيلة`;
    }

    if (filtered.length === 0) {
      lecturesListEl.innerHTML = `
        <div class="empty-state">
          <h3>لا توجد نتائج مطابقة</h3>
          <p>جرّب البحث بكلمة أخرى مثل: <strong>الأمر 06-03</strong> أو <strong>السر المهني</strong> أو <strong>تضارب المصالح</strong>.</p>
        </div>
      `;
      return;
    }

    lecturesListEl.innerHTML = filtered
      .map((sec, idx) => {
        const autoOpenAxis = Boolean(q) || idx === 0;
        const introHtml = sec.introBlocks.length
          ? `<div class="axis-intro">${sec.introBlocks.map((b) => renderBlock(b, q)).join("")}</div>`
          : "";

        const visibleSubs = q
          ? sec.subsections.filter((sub) => subMatchesSearch(sub, q))
          : sec.subsections;

        const subsHtml = (visibleSubs.length ? visibleSubs : sec.subsections)
          .map((sub) => {
            const autoOpenSub = Boolean(q);
            const blocksHtml = sub.blocks.map((b) => renderBlock(b, q)).join("");
            return `
              <div class="subtopic-item ${autoOpenSub ? "open" : ""}">
                <button type="button" class="subtopic-trigger" aria-expanded="${autoOpenSub}">
                  <span class="subtopic-trigger-left">
                    <span class="sub-dot"></span>
                    <span>${formatRichText(sub.title, q)}</span>
                  </span>
                  <span class="sub-arrow">${CHEVRON_SVG}</span>
                </button>
                <div class="tailed-panel">
                  ${blocksHtml}
                </div>
              </div>
            `;
          })
          .join("");

        return `
          <article class="axis-card ${autoOpenAxis ? "open" : ""}" id="sec-${sec.id}" data-kind="${sec.kind}">
            <button type="button" class="axis-trigger" aria-expanded="${autoOpenAxis}">
              <div class="axis-trigger-main">
                <div class="axis-icon">${ICONS[sec.icon] || ICONS["book-open"]}</div>
                <div>
                  <span class="axis-kicker">${getKicker(sec)}</span>
                  <h3 class="axis-title">${formatRichText(sec.title, q)}</h3>
                </div>
              </div>
              <span class="axis-chevron">${CHEVRON_SVG}</span>
            </button>
            <div class="axis-drawer">
              ${introHtml}
              <div class="subtopics-list">
                ${subsHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Bind Level 1 (Axis) toggles
    lecturesListEl.querySelectorAll(".axis-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".axis-card");
        const isOpen = card.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });

    // Bind Level 2 (Tailed Subtopic) toggles
    lecturesListEl.querySelectorAll(".subtopic-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".subtopic-item");
        const isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderLectures();
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter");
      renderLectures();
    });
  });

  expandAllBtn.addEventListener("click", () => {
    lecturesListEl.querySelectorAll(".axis-card, .subtopic-item").forEach((el) => {
      el.classList.add("open");
    });
    lecturesListEl
      .querySelectorAll(".axis-trigger, .subtopic-trigger")
      .forEach((btn) => btn.setAttribute("aria-expanded", "true"));
  });

  collapseAllBtn.addEventListener("click", () => {
    lecturesListEl.querySelectorAll(".axis-card, .subtopic-item").forEach((el) => {
      el.classList.remove("open");
    });
    lecturesListEl
      .querySelectorAll(".axis-trigger, .subtopic-trigger")
      .forEach((btn) => btn.setAttribute("aria-expanded", "false"));
  });

  renderLectures();

  // Pause any currently playing video when another video is clicked or played
  const videos = Array.from(document.querySelectorAll(".videos-section video"));
  function pauseOtherVideos(activeVideo) {
    videos.forEach((other) => {
      if (other !== activeVideo && !other.paused) {
        other.pause();
      }
    });
  }
  videos.forEach((video) => {
    video.addEventListener("play", () => pauseOtherVideos(video));
    video.addEventListener("click", () => pauseOtherVideos(video));
  });
})();
