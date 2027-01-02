/* ---------- 20 Progressive Levels (4×4 → 5×5 → 6×6 → 7×7; easy to moderate-hard, expandable to 50–100+) ---------- */

const LEVELS = [
    {
        title: "ด่านที่ 1",
        rows: 4,
        cols: 4,
        start: [0, 0],
        goal: [3, 0],
        obstacles: [],
        inventory: { up: 3, down: 3, left: 3, right: 3 }
    },
    {
        title: "ด่านที่ 2",
        rows: 4,
        cols: 4,
        start: [0, 0],
        goal: [2, 3],
        obstacles: [[1, 1]],
        inventory: { up: 2, down: 3, left: 2, right: 4 }
    },
    {
        title: "ด่านที่ 3",
        rows: 4,
        cols: 4,
        start: [0, 0],
        goal: [3, 3],
        obstacles: [[1, 0], [1, 1]],
        inventory: { up: 2, down: 4, left: 2, right: 4 }
    },
    {
        title: "ด่านที่ 4",
        rows: 4,
        cols: 4,
        start: [3, 0],
        goal: [0, 3],
        obstacles: [[2, 0], [2, 1], [1, 3]],
        inventory: { up: 4, down: 2, left: 2, right: 4 }
    },
    {
        title: "ด่านที่ 5",
        rows: 5,
        cols: 5,
        start: [0, 0],
        goal: [4, 4],
        obstacles: [[1, 1], [1, 2], [3, 3]],
        inventory: { up: 2, down: 5, left: 2, right: 5 }
    },
    {
        title: "ด่านที่ 6",
        rows: 5,
        cols: 5,
        start: [0, 0],
        goal: [4, 4],
        obstacles: [[0, 2], [1, 2], [3, 1], [3, 2]],
        inventory: { up: 2, down: 5, left: 2, right: 5 }
    },
    {
        title: "ด่านที่ 7",
        rows: 5,
        cols: 5,
        start: [2, 0],
        goal: [2, 4],
        obstacles: [[1, 2], [2, 2], [3, 2], [0, 4], [4, 4]],
        inventory: { up: 3, down: 3, left: 2, right: 5 }
    },
    {
        title: "ด่านที่ 8",
        rows: 5,
        cols: 5,
        start: [4, 0],
        goal: [0, 4],
        obstacles: [[3, 0], [3, 1], [3, 2], [1, 2], [1, 3], [1, 4]],
        inventory: { up: 5, down: 2, left: 3, right: 7 }
    },
    {
        title: "ด่านที่ 9",
        rows: 5,
        cols: 5,
        start: [0, 0],
        goal: [4, 1],
        obstacles: [[1, 0], [1, 1], [1, 2], [3, 1], [3, 2], [3, 3]],
        inventory: { up: 2, down: 5, left: 4, right: 5 }
    },
    {
        title: "ด่านที่ 10",
        rows: 5,
        cols: 5,
        start: [0, 0],
        goal: [2, 2],
        obstacles: [[0, 2], [1, 1], [1, 2], [2, 1], [3, 1], [3, 2], [3, 3]],
        inventory: { up: 3, down: 5, left: 3, right: 5 }
    },
    {
        title: "ด่านที่ 11",
        rows: 6,
        cols: 6,
        start: [0, 0],
        goal: [5, 5],
        obstacles: [[1, 1], [1, 2], [2, 4], [3, 2], [3, 3], [4, 1]],
        inventory: { up: 2, down: 6, left: 2, right: 6 }
    },
    {
        title: "ด่านที่ 12",
        rows: 6,
        cols: 6,
        start: [0, 0],
        goal: [5, 5],
        obstacles: [[0, 3], [1, 1], [1, 3], [2, 1], [2, 4], [3, 1], [3, 2], [4, 4]],
        inventory: { up: 2, down: 6, left: 2, right: 6 }
    },
    {
        title: "ด่านที่ 13",
        rows: 6,
        cols: 6,
        start: [5, 0],
        goal: [0, 5],
        obstacles: [[4, 0], [4, 1], [4, 2], [2, 2], [2, 3], [2, 4], [1, 4], [0, 2], [3, 5]],
        inventory: { up: 6, down: 2, left: 3, right: 7 }
    },
    {
        title: "ด่านที่ 14",
        rows: 6,
        cols: 6,
        start: [0, 0],
        goal: [5, 1],
        obstacles: [[1, 0], [1, 1], [1, 2], [1, 3], [3, 1], [3, 2], [3, 3], [3, 4], [4, 4], [5, 4]],
        inventory: { up: 2, down: 6, left: 5, right: 6 }
    },
    {
        title: "ด่านที่ 15",
        rows: 6,
        cols: 6,
        start: [2, 0],
        goal: [2, 5],
        obstacles: [[0, 2], [1, 2], [2, 2], [3, 2], [1, 4], [2, 4], [3, 4], [4, 4], [4, 1], [0, 5]],
        inventory: { up: 5, down: 5, left: 2, right: 6 }
    },
    {
        title: "ด่านที่ 16",
        rows: 6,
        cols: 6,
        start: [0, 0],
        goal: [3, 3],
        obstacles: [[0, 3], [1, 1], [1, 2], [1, 3], [2, 1], [2, 4], [3, 1], [3, 2], [4, 1], [4, 3], [4, 4]],
        inventory: { up: 4, down: 6, left: 3, right: 6 }
    },
    {
        title: "ด่านที่ 17",
        rows: 7,
        cols: 7,
        start: [0, 0],
        goal: [6, 6],
        obstacles: [[1, 1], [1, 2], [2, 4], [2, 5], [3, 2], [3, 3], [4, 5], [5, 1], [5, 2], [5, 4]],
        inventory: { up: 2, down: 7, left: 2, right: 7 }
    },
    {
        title: "ด่านที่ 18",
        rows: 7,
        cols: 7,
        start: [6, 0],
        goal: [0, 6],
        obstacles: [[5, 0], [5, 1], [5, 2], [5, 3], [3, 2], [3, 3], [3, 4], [3, 5], [1, 1], [1, 2], [1, 4], [1, 5]],
        inventory: { up: 7, down: 2, left: 4, right: 8 }
    },
    {
        title: "ด่านที่ 19",
        rows: 7,
        cols: 7,
        start: [0, 0],
        goal: [6, 1],
        obstacles: [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [3, 2], [3, 3], [3, 4], [3, 5], [3, 6], [5, 1], [5, 2], [5, 3]],
        inventory: { up: 2, down: 7, left: 6, right: 7 }
    },
    {
        title: "ด่านที่ 20",
        rows: 7,
        cols: 7,
        start: [3, 0],
        goal: [3, 3],
        obstacles: [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [2, 1], [2, 5], [3, 1], [3, 2], [4, 1], [4, 5], [5, 2], [5, 3], [5, 4]],
        inventory: { up: 6, down: 5, left: 5, right: 7 }
    }
];

const DIR_DELTA = {
    up: [-1, 0],
    down: [1, 0],
    left: [0, -1],
    right: [0, 1]
};

/* ---------- State ---------- */

const STORAGE_UNLOCK_KEY = "grid_quest_unlocked_level";
const STORAGE_CHAR_KEY = "grid_quest_char_index";

function loadSavedUnlocked() {
    try {
        const raw = Number(localStorage.getItem(STORAGE_UNLOCK_KEY));
        if (Number.isInteger(raw) && raw >= 0) return Math.min(raw, LEVELS.length);
    } catch (_) { /* ignore */ }
    return 0;
}

function loadSavedCharIndex() {
    try {
        const raw = Number(localStorage.getItem(STORAGE_CHAR_KEY));
        if (Number.isInteger(raw) && raw >= 0 && raw < CHARACTERS.length) return raw;
    } catch (_) { /* ignore */ }
    return 0;
}

function saveProgress() {
    try {
        localStorage.setItem(STORAGE_UNLOCK_KEY, String(unlockedLevel));
        localStorage.setItem(STORAGE_CHAR_KEY, String(currentCharIndex));
    } catch (_) { /* ignore */ }
}

let currentScreen = "home"; // "home" | "levels" | "play"
let unlockedLevel = loadSavedUnlocked(); // 0-based highest unlocked level (=== LEVELS.length when all cleared)
let currentCharIndex = loadSavedCharIndex();
let currentLevelIndex = 0;
// Map<"r,c", "up"|"down"|"left"|"right">
let placedArrows = new Map();
let selectedDir = null;
let dragState = null;
let isRunning = false;
let playerPos = [0, 0];
let playerFacing = "right";
let playerState = "idle";
let playerMoveClass = "";
let visitedKeys = new Set();
let runToken = 0;
let orbFxTimer = null;
let pirateChestTimer = null;
let pirateChestOpenCount = 0;
let coinVortexRaf = null;

/* ---------- Elements ---------- */

const homeScreenEl = document.getElementById("home-screen");
const homeBackdropEl = document.getElementById("home-backdrop");
const homeThemeBadgeEl = document.getElementById("home-theme-badge");
const homeStartBtn = document.getElementById("home-start-btn");
const homeCharAvatarEl = document.getElementById("home-char-avatar");
const homeCharStarsEl = document.getElementById("home-char-stars");
const homeCharNameEl = document.getElementById("home-char-name");
const homeCharBtn = document.getElementById("home-char-btn");

const levelScreenEl = document.getElementById("level-screen");
const levelBackdropEl = document.getElementById("level-backdrop");
const levelBackBtn = document.getElementById("level-back-btn");
const levelUnlockInfoEl = document.getElementById("level-unlock-info");
const levelCharBtn = document.getElementById("level-char-btn");
const levelCharAvatarEl = document.getElementById("level-char-avatar");
const levelCharNameEl = document.getElementById("level-char-name");
const levelCharStarsEl = document.getElementById("level-char-stars");
const levelGridEl = document.getElementById("level-grid");

const playScreenEl = document.getElementById("play-screen");
const playBackBtn = document.getElementById("play-back-btn");

const sceneFxEl = document.getElementById("scene-fx");
const stageBackdropEl = document.getElementById("stage-backdrop");
const themeSubtitleEl = document.getElementById("theme-subtitle");
const charPickerBtn = document.getElementById("char-picker-btn");
const charPillAvatarEl = document.getElementById("char-pill-avatar");
const charPillNameEl = document.getElementById("char-pill-name");
const charPillStarsEl = document.getElementById("char-pill-stars");
const levelProgressEl = document.getElementById("level-progress");
const levelTitleEl = document.getElementById("level-title");
const gridEl = document.getElementById("grid");
const coinVortexBackEl = document.getElementById("coin-vortex-back");
const coinVortexFrontEl = document.getElementById("coin-vortex-front");
const inventoryEl = document.getElementById("inventory");
const runBtn = document.getElementById("run-btn");
const clearBtn = document.getElementById("clear-btn");
const feedbackEl = document.getElementById("feedback");

const charModalEl = document.getElementById("char-modal");
const charModalCloseBtn = document.getElementById("char-modal-close");
const charGridEl = document.getElementById("char-grid");

const resultModalEl = document.getElementById("result-modal");
const resultCardEl = document.getElementById("result-card");
const resultIconEl = document.getElementById("result-icon");
const resultTitleEl = document.getElementById("result-title");
const resultMessageEl = document.getElementById("result-message");
const resultHomeBtn = document.getElementById("result-home-btn");
const resultNextBtn = document.getElementById("result-next-btn");

/* ---------- Helpers ---------- */

function getChar() {
    return CHARACTERS[currentCharIndex];
}

function getLevel() {
    return LEVELS[currentLevelIndex];
}

function getRarityInfo(stars) {
    if (stars >= 5) return { label: "LEGENDARY", cls: "rarity-legendary" };
    if (stars === 4) return { label: "EPIC", cls: "rarity-epic" };
    if (stars === 3) return { label: "RARE", cls: "rarity-rare" };
    return { label: "COMMON", cls: "rarity-common" };
}

function applyRarityBadge(el, stars, extraClasses = "") {
    if (!el) return;
    const info = getRarityInfo(stars);
    el.textContent = info.label;
    el.className = `${extraClasses} rarity-badge ${info.cls}`.trim();
}

function keyOf(r, c) {
    return `${r},${c}`;
}

function scopeSvgIds(svg, prefix) {
    return svg
        .replace(/\bid="([^"]+)"/g, `id="${prefix}_$1"`)
        .replace(/url\(#([^)]+)\)/g, `url(#${prefix}_$1)`);
}

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function setFeedback(msg) {
    feedbackEl.textContent = msg;
}

function getObstacleSet() {
    return new Set(getLevel().obstacles.map(([r, c]) => keyOf(r, c)));
}

function getWaitingPos(level) {
    return [level.start[0], level.start[1] - 1];
}

function isCellPlaceable(r, c) {
    const level = getLevel();
    if (r === level.goal[0] && c === level.goal[1]) return false;
    if (getObstacleSet().has(keyOf(r, c))) return false;
    return true;
}

function getRemainingInventory() {
    const rem = { ...getLevel().inventory };
    for (const dir of placedArrows.values()) {
        rem[dir] = Math.max(0, (rem[dir] || 0) - 1);
    }
    return rem;
}

/* ---------- Theme & Ambient Scene FX ---------- */

function renderSceneFx(char) {
    if (char.id === "ninja") {
        let html = "";
        for (let i = 0; i < 10; i += 1) {
            const left = 6 + ((i * 11) % 88);
            const top = 12 + ((i * 19) % 74);
            const delay = (i * 0.6).toFixed(1);
            html += `<span class="fx-firefly" style="left:${left}%;top:${top}%;animation-delay:${delay}s"></span>`;
        }
        sceneFxEl.innerHTML = html;
        return;
    }

    if (char.id === "dragon-warrior") {
        let html = "";
        for (let i = 0; i < 12; i += 1) {
            const left = (i * 9) % 96;
            const dur = (7 + (i % 5) * 1.4).toFixed(1);
            const delay = (i * 0.7).toFixed(1);
            html += `<span class="fx-petal" style="left:${left}%;animation-duration:${dur}s;animation-delay:-${delay}s"></span>`;
        }
        sceneFxEl.innerHTML = html;
        return;
    }

    if (char.id === "captain-jack") {
        let html = "";
        for (let i = 0; i < 14; i += 1) {
            const left = 4 + ((i * 7.5) % 92);
            const size = 10 + (i % 4) * 5;
            const dur = (6 + (i % 5) * 1.6).toFixed(1);
            const delay = (i * 0.8).toFixed(1);
            html += `<span class="fx-bubble" style="left:${left}%;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:-${delay}s"></span>`;
        }
        const fishes = [
            { top: "14%", dur: "16s", delay: "-2s", color: "#fb923c", stripe: "#fef3c7", rev: false },
            { top: "36%", dur: "21s", delay: "-9s", color: "#facc15", stripe: "#0284c7", rev: true },
            { top: "68%", dur: "18s", delay: "-5s", color: "#f472b6", stripe: "#fdf2f8", rev: false },
            { top: "84%", dur: "24s", delay: "-13s", color: "#34d399", stripe: "#ecfdf5", rev: true }
        ];
        fishes.forEach((f) => {
            html += `
            <svg class="fx-fish${f.rev ? " reverse" : ""}" style="top:${f.top};animation-duration:${f.dur};animation-delay:${f.delay}" viewBox="0 0 60 32" fill="none">
                <path d="M12 16L2 6V26L12 16Z" fill="${f.color}"/>
                <ellipse cx="34" cy="16" rx="22" ry="11" fill="${f.color}"/>
                <path d="M26 6C29 12 29 20 26 26M36 6C39 12 39 20 36 26" stroke="${f.stripe}" stroke-width="3.5"/>
                <circle cx="46" cy="13" r="2.6" fill="#0f172a"/>
                <circle cx="47" cy="12" r="0.9" fill="#ffffff"/>
            </svg>`;
        });
        sceneFxEl.innerHTML = html;
        return;
    }

    sceneFxEl.innerHTML = "";
}

function applyCharacterTheme() {
    const char = getChar();
    CHARACTERS.forEach((c) => document.body.classList.remove(c.themeClass));
    document.body.classList.add(char.themeClass);

    const idleSvg = char.renderAvatar("idle");
    const backdropSvg = renderStageBackdrop(char.id);

    // Home screen showcase (seamless endless left-scrolling panorama)
    if (homeBackdropEl) {
        homeBackdropEl.innerHTML = `
            <div class="home-bg-track">
                <div class="home-bg-slide">${scopeSvgIds(backdropSvg, "homeBgA")}</div>
                <div class="home-bg-slide is-mirror">${scopeSvgIds(backdropSvg, "homeBgB")}</div>
                <div class="home-bg-slide">${scopeSvgIds(backdropSvg, "homeBgC")}</div>
            </div>`;
    }
    if (homeThemeBadgeEl) homeThemeBadgeEl.textContent = char.themeName;
    if (homeCharAvatarEl) homeCharAvatarEl.innerHTML = scopeSvgIds(idleSvg, "homeChar");
    applyRarityBadge(homeCharStarsEl, char.stars, "home-char-stars");
    if (homeCharNameEl) homeCharNameEl.textContent = char.name;

    // Level select screen
    if (levelBackdropEl) levelBackdropEl.innerHTML = scopeSvgIds(backdropSvg, "lvlBg");
    if (levelCharAvatarEl) levelCharAvatarEl.innerHTML = scopeSvgIds(idleSvg, "lvlChar");
    if (levelCharNameEl) levelCharNameEl.textContent = char.name;
    applyRarityBadge(levelCharStarsEl, char.stars, "char-pill-stars");

    // Gameplay screen
    themeSubtitleEl.textContent = char.themeName;
    charPillAvatarEl.innerHTML = scopeSvgIds(idleSvg, "pillChar");
    charPillNameEl.textContent = char.name;
    applyRarityBadge(charPillStarsEl, char.stars, "char-pill-stars");

    stageBackdropEl.innerHTML = scopeSvgIds(backdropSvg, "playBg");
    renderSceneFx(char);
    initDockIcons();
    renderBoard();
    startDragonOrbFxLoop();
}

function showScreen(name) {
    currentScreen = name;
    homeScreenEl.hidden = name !== "home";
    levelScreenEl.hidden = name !== "levels";
    playScreenEl.hidden = name !== "play";

    if (name !== "play") {
        runToken += 1;
        isRunning = false;
        cleanupDrag();
        clearPirateCoinVortex();
        resultModalEl.hidden = true;
    }

    if (name === "levels") {
        renderLevelGrid();
    } else if (name === "play") {
        startDragonOrbFxLoop();
    }
}

function renderLevelGrid() {
    if (!levelGridEl) return;
    const unlockedCount = Math.min(unlockedLevel + 1, LEVELS.length);
    if (levelUnlockInfoEl) {
        levelUnlockInfoEl.textContent = `ปลดล็อก ${unlockedCount}/${LEVELS.length} ด่าน`;
    }

    levelGridEl.innerHTML = LEVELS.map((lv, idx) => {
        const isCleared = idx < unlockedLevel;
        const isCurrent = idx === unlockedLevel;
        const isLocked = idx > unlockedLevel;
        const cls = isCleared ? "is-cleared" : isCurrent ? "is-current" : "is-locked";
        const statusText = isCleared ? "★ ผ่านแล้ว" : isCurrent ? "▶ เล่นเลย" : "🔒 ล็อค";
        return `
            <button type="button" class="level-card ${cls}" data-level-index="${idx}" ${isLocked ? "disabled" : ""} aria-label="ด่านที่ ${idx + 1} ${statusText}">
                <span class="level-card-num">${idx + 1}</span>
                <span class="level-card-status">${statusText}</span>
            </button>`;
    }).join("");
}

function clearPirateCoinVortex() {
    if (coinVortexRaf) {
        cancelAnimationFrame(coinVortexRaf);
        coinVortexRaf = null;
    }
    if (coinVortexBackEl) coinVortexBackEl.innerHTML = "";
    if (coinVortexFrontEl) coinVortexFrontEl.innerHTML = "";
}

function createVortexCoinSvg(isSparkle = false) {
    if (isSparkle) {
        return `<svg viewBox="0 0 28 28" fill="none"><path d="M14 2L16.5 11.5L26 14L16.5 16.5L14 26L11.5 16.5L2 14L11.5 11.5Z" fill="#fef9c3" stroke="#facc15" stroke-width="1.2"/></svg>`;
    }
    return `<svg viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="11.5" fill="#facc15" stroke="#92400e" stroke-width="2"/>
        <circle cx="14" cy="14" r="8.2" fill="#fde047" stroke="#b45309" stroke-width="1.2"/>
        <path d="M14 8L15.6 12.2L20 12.6L16.6 15.4L17.6 19.6L14 17.3L10.4 19.6L11.4 15.4L8 12.6L12.4 12.2Z" fill="#fef9c3"/>
        <path d="M8.5 7.5Q12 5 16.5 6" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.8"/>
    </svg>`;
}

function spawnPirateCoinVortex() {
    if (!coinVortexBackEl || !coinVortexFrontEl) return;
    const stageEl = gridEl.parentElement;
    const goalCell = gridEl.querySelector(".cell.is-goal");
    if (!stageEl || !goalCell) return;

    clearPirateCoinVortex();

    const stageRect = stageEl.getBoundingClientRect();
    const boardRect = gridEl.getBoundingClientRect();
    const goalRect = goalCell.getBoundingClientRect();

    const startX = goalRect.left + goalRect.width * 0.5 - stageRect.left;
    const startY = goalRect.top + goalRect.height * 0.35 - stageRect.top;

    const boardCx = boardRect.left + boardRect.width * 0.5 - stageRect.left;
    const boardBottomY = boardRect.bottom - stageRect.top - 10;
    const boardTopY = boardRect.top - stageRect.top - 42;
    const baseRx = boardRect.width * 0.62;
    const baseRy = Math.max(26, boardRect.height * 0.13);

    const startAngle = Math.atan2(0.4, startX - boardCx);
    const totalCoins = 28;
    const particles = [];

    for (let i = 0; i < totalCoins; i += 1) {
        const isSparkle = i % 5 === 4;
        const el = document.createElement("div");
        el.className = "vortex-coin";
        el.innerHTML = createVortexCoinSvg(isSparkle);
        coinVortexFrontEl.appendChild(el);

        particles.push({
            el,
            isFront: true,
            isSparkle,
            delay: i * 52,
            duration: 2650 + (i % 4) * 140,
            turns: 1.85 + (i % 3) * 0.14,
            rxFactor: 0.92 + (i % 5) * 0.055,
            ryFactor: 0.85 + (i % 4) * 0.1,
            spinSpeed: (isSparkle ? 4 : 9) + (i % 3) * 2.5,
            baseSize: isSparkle ? 0.72 : 0.86 + (i % 3) * 0.12,
            startOffsetX: (Math.random() - 0.5) * 14
        });
    }

    const t0 = performance.now();

    function tick(now) {
        const elapsed = now - t0;
        let alive = 0;

        for (let i = 0; i < particles.length; i += 1) {
            const p = particles[i];
            const localT = elapsed - p.delay;
            if (localT < 0) {
                p.el.style.opacity = "0";
                alive += 1;
                continue;
            }
            const u = localT / p.duration;
            if (u >= 1) {
                p.el.style.opacity = "0";
                continue;
            }
            alive += 1;

            let x;
            let y;
            let z;
            let opacity = 1;

            if (u < 0.14) {
                // Launch upward from the open treasure chest into the orbit ring
                const k = u / 0.14;
                const ease = 1 - Math.pow(1 - k, 2);
                const targetX = boardCx + Math.cos(startAngle) * baseRx * p.rxFactor;
                const targetY = boardBottomY + Math.sin(startAngle) * baseRy * p.ryFactor;
                x = startX + p.startOffsetX + (targetX - startX) * ease;
                y = startY + (targetY - startY) * ease - Math.sin(k * Math.PI) * 34;
                z = 0.6;
                opacity = Math.min(1, k * 2.2);
            } else if (u < 0.82) {
                // 3D spiral orbiting IN FRONT of and BEHIND the grid board while rising
                const k = (u - 0.14) / 0.68;
                const angle = startAngle + k * Math.PI * 2 * p.turns;
                const rx = baseRx * p.rxFactor * (1 + 0.08 * Math.sin(k * Math.PI));
                const ry = baseRy * p.ryFactor;
                const riseY = boardBottomY + (boardTopY - boardBottomY) * k;
                z = Math.sin(angle);
                x = boardCx + Math.cos(angle) * rx;
                y = riseY + z * ry;
            } else {
                // Ascend high into the sky & fade away
                const k = (u - 0.82) / 0.18;
                const angle = startAngle + Math.PI * 2 * p.turns + k * 1.15;
                const rx = baseRx * p.rxFactor * (1 + k * 0.25);
                z = Math.sin(angle);
                x = boardCx + Math.cos(angle) * rx;
                y = boardTopY - k * 135 + z * baseRy * 0.4;
                opacity = 1 - k;
            }

            // Seamlessly switch between Front and Back layers at the side edges of the board
            const shouldBeFront = z >= 0;
            if (shouldBeFront !== p.isFront) {
                p.isFront = shouldBeFront;
                (shouldBeFront ? coinVortexFrontEl : coinVortexBackEl).appendChild(p.el);
            }

            const depthScale = (0.72 + 0.44 * ((z + 1) * 0.5)) * p.baseSize;
            const coinSpinX = p.isSparkle ? 1 : (0.28 + 0.72 * Math.abs(Math.cos(u * Math.PI * p.spinSpeed)));
            const tiltDeg = Math.cos(u * Math.PI * 4) * 16;
            const brightness = shouldBeFront ? 1.12 : 0.78;
            const glow = shouldBeFront ? "drop-shadow(0 0 6px rgba(254, 240, 138, 0.9))" : "drop-shadow(0 2px 3px rgba(8, 47, 73, 0.45))";

            p.el.style.opacity = opacity.toFixed(3);
            p.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(depthScale * coinSpinX).toFixed(3)}, ${depthScale.toFixed(3)}) rotate(${tiltDeg.toFixed(1)}deg)`;
            p.el.style.filter = `brightness(${brightness}) ${glow}`;
        }

        if (alive > 0) {
            coinVortexRaf = requestAnimationFrame(tick);
        } else {
            clearPirateCoinVortex();
        }
    }

    coinVortexRaf = requestAnimationFrame(tick);
}

function startDragonOrbFxLoop() {
    if (orbFxTimer) {
        clearInterval(orbFxTimer);
        orbFxTimer = null;
    }
    if (pirateChestTimer) {
        clearInterval(pirateChestTimer);
        pirateChestTimer = null;
    }
    clearPirateCoinVortex();

    const charId = getChar().id;
    if (charId === "dragon-warrior") {
        orbFxTimer = setInterval(() => {
            const orb = gridEl.querySelector(".dragon-orb-svg");
            if (orb) {
                orb.classList.remove("fx-sheen", "fx-glow");
                void orb.getBoundingClientRect();
                orb.classList.add(Math.random() < 0.5 ? "fx-sheen" : "fx-glow");
            }

            gridEl.querySelectorAll(".obs-brazier-svg").forEach((brazier) => {
                brazier.classList.remove("fx-sway", "fx-flare");
                void brazier.getBoundingClientRect();
                brazier.classList.add(Math.random() < 0.5 ? "fx-sway" : "fx-flare");
            });
        }, 3500);
    } else if (charId === "captain-jack") {
        // Random lightning strikes on 2-cell Haunted Ghost Ships
        orbFxTimer = setInterval(() => {
            gridEl.querySelectorAll(".ghost-ship-svg").forEach((ship) => {
                if (Math.random() < 0.55) {
                    ship.classList.remove("fx-lightning");
                    void ship.getBoundingClientRect();
                    ship.classList.add("fx-lightning");
                }
            });
        }, 2800);

        // Treasure chest opens every ~3s; every 3rd open triggers a 3D orbital coin vortex around the board!
        pirateChestOpenCount = 0;
        pirateChestTimer = setInterval(() => {
            const chest = gridEl.querySelector(".pirate-chest-svg");
            if (!chest) return;

            pirateChestOpenCount += 1;
            const isGrand = pirateChestOpenCount % 3 === 0;
            chest.classList.remove("fx-open", "fx-grand-open");
            void chest.getBoundingClientRect();
            chest.classList.add(isGrand ? "fx-grand-open" : "fx-open");

            if (isGrand) {
                setTimeout(() => {
                    if (getChar().id === "captain-jack") {
                        spawnPirateCoinVortex();
                    }
                }, 220);
            }
        }, 4200);
    }
}

/* ---------- Rendering ---------- */

function initDockIcons() {
    const charId = getChar().id;
    Object.keys(DIR_DELTA).forEach((dir) => {
        const btn = inventoryEl.querySelector(`.arrow-block[data-dir="${dir}"]`);
        if (btn) btn.innerHTML = renderArrowTileSvg(dir, charId);
    });
}

function renderBoard() {
    const level = getLevel();
    const char = getChar();
    const obstacleMap = new Map();
    level.obstacles.forEach(([r, c], i) => obstacleMap.set(keyOf(r, c), i));

    gridEl.style.setProperty("--rows", level.rows);
    gridEl.style.setProperty("--cols", level.cols);

    let cellsHtml = "";
    // 5★ Captain Jack special: pair adjacent horizontal obstacles into a 2-cell Haunted Ghost Ship!
    const ghostAnchors = new Set();
    const ghostPaired = new Set();
    if (char.id === "captain-jack" && typeof char.renderGhostShip === "function") {
        for (let r = 0; r < level.rows; r += 1) {
            for (let c = 0; c < level.cols - 1; c += 1) {
                const k1 = keyOf(r, c);
                const k2 = keyOf(r, c + 1);
                if (obstacleMap.has(k1) && obstacleMap.has(k2) && !ghostPaired.has(k1)) {
                    ghostAnchors.add(k1);
                    ghostPaired.add(k2);
                    c += 1;
                }
            }
        }
    }

    for (let r = 0; r < level.rows; r += 1) {
        for (let c = 0; c < level.cols; c += 1) {
            const key = keyOf(r, c);
            const isAlt = (r + c) % 2 === 1;
            const isStart = r === level.start[0] && c === level.start[1];
            const isGoal = r === level.goal[0] && c === level.goal[1];
            const isObs = obstacleMap.has(key);
            const isGhostAnchor = ghostAnchors.has(key);
            const isGhostPaired = ghostPaired.has(key);
            const arrowDir = placedArrows.get(key);
            const isVisited = visitedKeys.has(key);

            const classes = [
                "cell",
                isAlt ? "alt" : "",
                isStart ? "is-start" : "",
                isGoal ? "is-goal" : "",
                isObs ? "is-obstacle" : "",
                isGhostAnchor ? "is-ghost-anchor" : "",
                isGhostPaired ? "is-ghost-paired" : "",
                !isGoal && !isObs ? "walkable" : "",
                arrowDir ? "has-arrow" : "",
                isVisited ? "is-visited" : ""
            ].filter(Boolean).join(" ");

            let inner = "";
            if (isGoal) {
                inner = char.renderGoal();
            } else if (isGhostAnchor) {
                inner = char.renderGhostShip();
            } else if (isObs && !isGhostPaired) {
                inner = char.renderObstacle(obstacleMap.get(key));
            } else if (arrowDir) {
                inner = `<span class="cell-arrow">${renderArrowTileSvg(arrowDir, char.id)}</span>`;
            }

            cellsHtml += `<div class="${classes}" data-r="${r}" data-c="${c}">${inner}</div>`;
        }
    }

    cellsHtml += `
        <div id="player-actor" class="player-actor state-${playerState}${playerFacing === "left" ? " facing-left" : ""}">
            <div class="player-inner">${scopeSvgIds(char.renderAvatar(playerState), "playChar")}</div>
        </div>`;

    gridEl.innerHTML = cellsHtml;
    updatePlayerTransform(false);
}

function updatePlayerTransform(animate = true) {
    const actor = document.getElementById("player-actor");
    if (!actor) return;

    const [r, c] = playerPos;
    const extraX = c < 0 ? " - 14px" : "";
    if (!animate) {
        actor.style.transition = "none";
    }
    actor.style.transform = `translate3d(calc(${c} * (100% + 5px)${extraX}), calc(${r} * (100% + 5px)), 0)`;
    if (!animate) {
        void actor.offsetWidth;
        actor.style.transition = "";
    }
}

function setPlayerVisualState(state, facing = playerFacing, moveClass = "", restartMove = false) {
    const prevState = playerState;
    playerState = state;
    playerFacing = facing;
    playerMoveClass = state === "walk" ? moveClass : "";
    const actor = document.getElementById("player-actor");
    if (!actor) return;

    const baseClass = `player-actor state-${state}${facing === "left" ? " facing-left" : ""}`;
    if (restartMove && playerMoveClass) {
        actor.className = baseClass;
        void actor.offsetWidth;
    }
    actor.className = playerMoveClass ? `${baseClass} ${playerMoveClass}` : baseClass;

    if (prevState !== state) {
        const inner = actor.querySelector(".player-inner");
        if (inner) {
            inner.innerHTML = scopeSvgIds(getChar().renderAvatar(state), "playChar");
        }
    }
}

function pickWalkMove(charId, prevMove = "") {
    let pool = null;
    if (charId === "ninja") {
        pool = [
            { move: "move-ninja-dash", blocks: 1, restartPerStep: true },
            { move: "move-ninja-jump", blocks: 1, restartPerStep: true }
        ];
    } else if (charId === "dragon-warrior") {
        pool = [
            { move: "move-dragon-thrust", blocks: 1, restartPerStep: true },
            { move: "move-dragon-leap-cleave", blocks: 1, restartPerStep: true },
            { move: "move-dragon-dance", blocks: 3, restartPerStep: false }
        ];
    } else if (charId === "captain-jack") {
        const span = () => 1 + Math.floor(Math.random() * 3);
        pool = [
            { move: "move-pirate-water-dance", blocks: span(), restartPerStep: false },
            { move: "move-pirate-coin-dash", blocks: span(), restartPerStep: false },
            { move: "move-pirate-leap", blocks: span(), restartPerStep: false }
        ];
    }
    if (!pool) return { move: "", blocks: 1, restartPerStep: false };

    const candidates = pool.length > 1 ? pool.filter((item) => item.move !== prevMove) : pool;
    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    return picked;
}

function renderDock() {
    const rem = getRemainingInventory();
    if (selectedDir && rem[selectedDir] <= 0) {
        selectedDir = null;
    }
    Object.keys(DIR_DELTA).forEach((dir) => {
        const btn = inventoryEl.querySelector(`.arrow-block[data-dir="${dir}"]`);
        const countEl = inventoryEl.querySelector(`[data-count="${dir}"]`);
        if (countEl) countEl.textContent = `×${rem[dir]}`;
        if (btn) {
            btn.disabled = isRunning || rem[dir] <= 0;
            btn.classList.toggle("is-selected", selectedDir === dir);
        }
    });
}

function renderAll() {
    const levelLabel = `Level ${currentLevelIndex + 1}/${LEVELS.length}`;
    levelProgressEl.textContent = levelLabel;
    levelTitleEl.textContent = levelLabel;
    runBtn.disabled = isRunning || placedArrows.size === 0;
    clearBtn.disabled = isRunning || placedArrows.size === 0;
    charPickerBtn.disabled = isRunning;

    renderBoard();
    renderDock();
}

/* ---------- Grid Arrow Placement ---------- */

function placeArrowAt(r, c, dir) {
    if (isRunning || !isCellPlaceable(r, c)) return false;
    const key = keyOf(r, c);
    const existing = placedArrows.get(key);
    if (existing === dir) return true;

    const rem = getRemainingInventory();
    if (rem[dir] <= 0) return false;

    placedArrows.set(key, dir);
    renderAll();
    return true;
}

function removeArrowAt(r, c) {
    if (isRunning) return;
    const key = keyOf(r, c);
    if (!placedArrows.has(key)) return;
    placedArrows.delete(key);
    renderAll();
}

/* ---------- Pointer Drag from Dock to Grid ---------- */

function clearDragOver() {
    gridEl.querySelectorAll(".cell.drag-over").forEach((el) => el.classList.remove("drag-over"));
}

function cleanupDrag() {
    clearDragOver();
    if (dragState && dragState.ghost) dragState.ghost.remove();
    dragState = null;
}

function getWalkableCellAt(x, y) {
    const el = document.elementFromPoint(x, y);
    const cell = el ? el.closest(".cell.walkable") : null;
    return cell;
}

inventoryEl.addEventListener("pointerdown", (e) => {
    if (isRunning) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const btn = e.target.closest(".arrow-block[data-dir]");
    if (!btn || btn.disabled) return;

    e.preventDefault();
    cleanupDrag();

    const dir = btn.dataset.dir;
    dragState = {
        dir,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
        ghost: null
    };
});

window.addEventListener("pointermove", (e) => {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;
    if (!dragState.moved && Math.hypot(dx, dy) < 6) return;

    if (!dragState.moved) {
        dragState.moved = true;
        const ghost = document.createElement("div");
        ghost.className = "drag-ghost";
        ghost.innerHTML = renderArrowTileSvg(dragState.dir, getChar().id);
        document.body.appendChild(ghost);
        dragState.ghost = ghost;
    }

    dragState.ghost.style.transform = `translate3d(${e.clientX - 34}px, ${e.clientY - 34}px, 0)`;

    clearDragOver();
    const cell = getWalkableCellAt(e.clientX, e.clientY);
    if (cell) cell.classList.add("drag-over");
});

function finishDrag(e, cancelled) {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    const state = dragState;
    cleanupDrag();

    if (!state.moved) {
        if (!cancelled) {
            selectedDir = selectedDir === state.dir ? null : state.dir;
            renderDock();
        }
        return;
    }

    if (cancelled) return;
    const cell = getWalkableCellAt(e.clientX, e.clientY);
    if (cell) {
        selectedDir = null;
        placeArrowAt(Number(cell.dataset.r), Number(cell.dataset.c), state.dir);
    }
}

window.addEventListener("pointerup", (e) => finishDrag(e, false));
window.addEventListener("pointercancel", (e) => finishDrag(e, true));
window.addEventListener("blur", cleanupDrag);

gridEl.addEventListener("click", (e) => {
    if (isRunning) return;
    const cell = e.target.closest(".cell.walkable");
    if (!cell) return;
    const r = Number(cell.dataset.r);
    const c = Number(cell.dataset.c);
    const key = keyOf(r, c);

    if (selectedDir) {
        if (placedArrows.get(key) === selectedDir) {
            removeArrowAt(r, c);
        } else {
            placeArrowAt(r, c, selectedDir);
        }
    } else if (placedArrows.has(key)) {
        removeArrowAt(r, c);
    }
});

/* ---------- Level Setup ---------- */

function initLevel(index) {
    runToken += 1;
    isRunning = false;
    cleanupDrag();
    selectedDir = null;
    currentLevelIndex = index;
    const level = getLevel();
    placedArrows = new Map();
    playerPos = getWaitingPos(level);
    playerFacing = "right";
    playerState = "idle";
    visitedKeys = new Set();
    resultModalEl.hidden = true;

    setFeedback(`ลากบล็อกลูกศรไปวางบนช่องตาราง เพื่อให้ ${getChar().name} เดินถึง${getChar().goalLabel}`);
    renderAll();
}

/* ---------- Run Simulation (Follow Arrows on Grid) ---------- */

async function runSimulation() {
    if (isRunning || placedArrows.size === 0) return;

    const myToken = ++runToken;
    const level = getLevel();
    const obstacleSet = getObstacleSet();

    isRunning = true;
    selectedDir = null;
    playerPos = getWaitingPos(level);
    playerFacing = "right";
    visitedKeys = new Set();
    renderAll();
    setFeedback(`${getChar().name} กำลังออกเดิน...`);

    await sleep(160);
    if (myToken !== runToken) return;

    // Step from outside the left edge into the starting cell first.
    const charId = getChar().id;
    const stepDelayMs = charId === "captain-jack"
        ? 640
        : charId === "dragon-warrior"
            ? 600
            : charId === "ninja"
                ? 520
                : 340;
    let activeMove = pickWalkMove(charId);
    let moveBlocksLeft = activeMove.blocks;

    setPlayerVisualState("walk", "right", activeMove.move, true);
    moveBlocksLeft -= 1;
    playerPos = [...level.start];
    updatePlayerTransform(true);
    await sleep(stepDelayMs);

    const stepPath = new Set();
    const maxSteps = level.rows * level.cols + 2;

    for (let step = 0; step < maxSteps; step += 1) {
        if (myToken !== runToken) return;

        const [r, c] = playerPos;
        const curKey = keyOf(r, c);

        if (r === level.goal[0] && c === level.goal[1]) {
            setPlayerVisualState("win", playerFacing);
            setFeedback(`เย้! ${getChar().name} ไปถึง${getChar().goalLabel}แล้ว 🎉`);
            await sleep(650);
            if (myToken !== runToken) return;
            isRunning = false;
            openResultModal();
            return;
        }

        const dir = placedArrows.get(curKey);
        if (!dir) {
            setPlayerVisualState("surprised", playerFacing);
            setFeedback("เอ๊ะ! ไม่มีลูกศรบอกทางต่อ ลองวางบล็อกลูกศรให้ครบเส้นทางดูนะ");
            await sleep(950);
            if (myToken !== runToken) return;
            resetCharacterToStart();
            return;
        }

        if (stepPath.has(curKey)) {
            setPlayerVisualState("surprised", playerFacing);
            setFeedback("เอ๊ะ! เดินวนเป็นวงกลมแล้ว ลองเปลี่ยนทิศลูกศรดูนะ");
            await sleep(950);
            if (myToken !== runToken) return;
            resetCharacterToStart();
            return;
        }
        stepPath.add(curKey);

        gridEl.querySelectorAll(".cell.is-step-active").forEach((el) => el.classList.remove("is-step-active"));
        const curCell = gridEl.querySelector(`.cell[data-r="${r}"][data-c="${c}"]`);
        if (curCell) curCell.classList.add("is-step-active");

        const [dr, dc] = DIR_DELTA[dir];
        const nextFacing = dir === "left" ? "left" : dir === "right" ? "right" : playerFacing;
        const nr = r + dr;
        const nc = c + dc;

        const outOfBounds = nr < 0 || nr >= level.rows || nc < 0 || nc >= level.cols;
        const hitObstacle = obstacleSet.has(keyOf(nr, nc));

        if (outOfBounds || hitObstacle) {
            setPlayerVisualState("crash", nextFacing);
            setFeedback(outOfBounds
                ? "โอ๊ะ! เดินชนขอบตาราง ลองปรับลูกศรดูนะ"
                : "โอ๊ะ! เดินชนสิ่งกีดขวาง ลองเปลี่ยนเส้นทางดูนะ");
            await sleep(950);
            if (myToken !== runToken) return;
            resetCharacterToStart();
            return;
        }

        let switchedMove = false;
        if (moveBlocksLeft <= 0) {
            activeMove = pickWalkMove(charId, activeMove.move);
            moveBlocksLeft = activeMove.blocks;
            switchedMove = true;
        }
        moveBlocksLeft -= 1;

        setPlayerVisualState("walk", nextFacing, activeMove.move, switchedMove || activeMove.restartPerStep);
        playerPos = [nr, nc];
        visitedKeys.add(curKey);
        updatePlayerTransform(true);

        if (curCell) curCell.classList.add("is-visited");
        await sleep(stepDelayMs);
    }

    if (myToken !== runToken) return;
    resetCharacterToStart();
}

function resetCharacterToStart() {
    isRunning = false;
    const level = getLevel();
    playerPos = getWaitingPos(level);
    playerFacing = "right";
    playerState = "idle";
    visitedKeys = new Set();
    renderAll();
}

/* ---------- Modals ---------- */

function openResultModal() {
    if (currentLevelIndex + 1 > unlockedLevel) {
        unlockedLevel = Math.min(LEVELS.length, currentLevelIndex + 1);
        saveProgress();
    }

    const isLast = currentLevelIndex === LEVELS.length - 1;
    resultCardEl.classList.toggle("is-complete", isLast);

    if (isLast) {
        resultIconEl.textContent = "🏆";
        resultTitleEl.textContent = "ยินดีด้วย!";
        resultMessageEl.textContent = `เก่งมาก! ผ่านครบทั้ง ${LEVELS.length} ด่านแล้ว`;
        resultHomeBtn.hidden = false;
        resultNextBtn.textContent = "เริ่มเล่นใหม่ ↺";
    } else {
        resultIconEl.textContent = "🎉";
        resultTitleEl.textContent = "ผ่านด่านแล้ว!";
        resultMessageEl.textContent = `${getChar().name} เดินถึง${getChar().goalLabel}เรียบร้อย`;
        resultHomeBtn.hidden = true;
        resultNextBtn.textContent = "ด่านถัดไป →";
    }

    resultModalEl.hidden = false;
    resultNextBtn.focus();
}

function renderCharModal() {
    charGridEl.innerHTML = CHARACTERS.map((char, idx) => {
        const selected = idx === currentCharIndex ? " is-selected" : "";
        const rarity = getRarityInfo(char.stars);
        return `
            <button type="button" class="char-card theme-card-${char.id} ${rarity.cls}${selected}" data-char-index="${idx}">
                <span class="char-card-avatar">${scopeSvgIds(char.renderAvatar("idle"), `cardChar${idx}`)}</span>
                <span class="char-card-rarity rarity-badge ${rarity.cls}">${rarity.label}</span>
                <span class="char-card-name">${char.name}</span>
            </button>`;
    }).join("");
}

/* ---------- Controls ---------- */

homeStartBtn.addEventListener("click", () => {
    showScreen("levels");
});

levelBackBtn.addEventListener("click", () => {
    showScreen("home");
});

playBackBtn.addEventListener("click", () => {
    showScreen("levels");
});

levelGridEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".level-card[data-level-index]");
    if (!btn || btn.disabled) return;
    const idx = Number(btn.dataset.levelIndex);
    if (idx > unlockedLevel) return;
    initLevel(idx);
    showScreen("play");
});

resultHomeBtn.addEventListener("click", () => {
    showScreen("levels");
});

runBtn.addEventListener("click", runSimulation);

clearBtn.addEventListener("click", () => {
    if (isRunning) return;
    placedArrows = new Map();
    selectedDir = null;
    setFeedback("ล้างบล็อกบนตารางแล้ว ลากวางใหม่ได้เลย");
    resetCharacterToStart();
});

resultNextBtn.addEventListener("click", () => {
    const isLast = currentLevelIndex === LEVELS.length - 1;
    initLevel(isLast ? 0 : currentLevelIndex + 1);
});

function openCharModal() {
    if (isRunning) return;
    renderCharModal();
    charModalEl.hidden = false;
}

homeCharBtn.addEventListener("click", openCharModal);
levelCharBtn.addEventListener("click", openCharModal);
charPickerBtn.addEventListener("click", openCharModal);

charModalCloseBtn.addEventListener("click", () => {
    charModalEl.hidden = true;
});

charModalEl.addEventListener("click", (e) => {
    if (e.target === charModalEl) {
        charModalEl.hidden = true;
        return;
    }
    const card = e.target.closest("[data-char-index]");
    if (!card) return;
    currentCharIndex = Number(card.dataset.charIndex);
    saveProgress();
    applyCharacterTheme();
    setFeedback(`เปลี่ยนเป็น ${getChar().name} (${getRarityInfo(getChar().stars).label})`);
    charModalEl.hidden = true;
});

/* ---------- Boot ---------- */

initDockIcons();
applyCharacterTheme();
initLevel(0);
showScreen("home");
