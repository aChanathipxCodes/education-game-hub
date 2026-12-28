const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" };

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);
}

const ICONS = {
    steps: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="10" y="10" width="44" height="12" rx="6" fill="#FFFFFF" />
        <circle cx="17" cy="16" r="3.5" fill="#0284C7" />
        <rect x="24" y="14" width="23" height="4" rx="2" fill="#7DD3FC" />

        <rect x="10" y="26" width="44" height="12" rx="6" fill="#FEF9C3" />
        <circle cx="17" cy="32" r="3.5" fill="#EAB308" />
        <rect x="24" y="30" width="20" height="4" rx="2" fill="#FACC15" />

        <rect x="10" y="42" width="44" height="12" rx="6" fill="#DCFCE7" />
        <circle cx="17" cy="48" r="3.5" fill="#16A34A" />
        <rect x="24" y="46" width="24" height="4" rx="2" fill="#4ADE80" />
      </svg>`,
    grid: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="9" y="9" width="20" height="20" rx="5" fill="#FFFFFF" />
        <rect x="35" y="9" width="20" height="20" rx="5" fill="#DCFCE7" />
        <rect x="9" y="35" width="20" height="20" rx="5" fill="#FEF9C3" />
        <rect x="35" y="35" width="20" height="20" rx="5" fill="#FFFFFF" />
        <path d="M19 14V24M19 24L15 20M19 24L23 20" stroke="#16A34A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M14 45H24M24 45L20 41M24 45L20 49" stroke="#CA8A04" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M45 40L47 44L51 44.5L48 47.5L48.8 51.5L45 49.5L41.2 51.5L42 47.5L39 44.5L43 44Z" fill="#FACC15" stroke="#B45309" stroke-width="1.5"/>
      </svg>`,
    default: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="14" y="18" width="36" height="28" rx="10" fill="#FFFFFF" />
        <circle cx="25" cy="32" r="4" fill="#0284C7" />
        <circle cx="39" cy="29" r="3" fill="#F97316" />
        <circle cx="43" cy="35" r="3" fill="#22C55E" />
      </svg>`
};

const PALETTES = ["sky", "coral", "mint", "violet", "sun"];

async function loadHub() {
    const container = document.getElementById("game-list");
    try {
        const res = await fetch("./data/games.json", { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const games = await res.json();

        container.innerHTML = games.map((g, idx) => {
            const color = g.color || PALETTES[idx % PALETTES.length];
            const isImagePath = typeof g.icon === "string" && (g.icon.includes("/") || g.icon.includes("."));
            const fallbackSvg = ICONS[g.slug === "step-order" ? "steps" : g.icon] || ICONS.default;
            const iconInner = isImagePath
                ? `<img class="app-icon-img" src="${escapeHtml(g.icon)}" alt="" /><span class="app-icon-fallback" hidden>${fallbackSvg}</span>`
                : fallbackSvg;
            const iconClass = `app-icon app-icon--${escapeHtml(color)}${isImagePath ? " app-icon--image" : ""}`;
            const badge = g.tag
                ? `<span class="app-badge">${escapeHtml(g.tag)}</span>`
                : "";

            return `
      <a class="app-tile" href="${escapeHtml(g.path)}" title="${escapeHtml(g.subtitle || g.title)}">
        <span class="${iconClass}">
          ${iconInner}
          ${badge}
        </span>
        <span class="app-name">${escapeHtml(g.title)}</span>
      </a>`;
        }).join("");

        // If an icon image file hasn't been placed yet, fall back to the built-in SVG.
        container.querySelectorAll(".app-icon-img").forEach((img) => {
            img.addEventListener("error", () => {
                const iconBox = img.closest(".app-icon");
                const fallback = iconBox?.querySelector(".app-icon-fallback");
                img.remove();
                if (iconBox) iconBox.classList.remove("app-icon--image");
                if (fallback) fallback.hidden = false;
            });
        });
    } catch (err) {
        container.innerHTML = "<p class=\"hub-error\">โหลดรายชื่อเกมไม่สำเร็จ กรุณาเปิดผ่าน HTTP server</p>";
    }
}

async function loadVersion() {
    const el = document.getElementById("app-version");
    if (!el || el.textContent.trim()) return;
    for (const url of ["/__app_info.json", "./package.json"]) {
        try {
            const res = await fetch(url, { cache: "no-store" });
            if (!res.ok) continue;
            const data = await res.json();
            if (data && data.version) {
                el.textContent = `Version ${data.version}`;
                return;
            }
        } catch (err) {
            /* try next source */
        }
    }
}

loadHub();
loadVersion();
