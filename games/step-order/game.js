const SETS = [
    {
        id: "boil-egg",
        title: "ต้มไข่",
        steps: [
            "ใส่ไข่ลงในหม้อที่มีน้ำ",
            "เปิดเตาต้มจนน้ำเดือด",
            "รอจนไข่สุก",
            "แช่ไข่ให้เย็นแล้วปอกเปลือก"
        ]
    },
    {
        id: "wash-hands",
        title: "ล้างมือ",
        steps: [
            "ทำมือให้เปียกด้วยน้ำสะอาด",
            "ใส่สบู่แล้วถูให้ทั่ว",
            "ล้างสบู่ออกให้หมด",
            "เช็ดมือให้แห้งด้วยผ้า"
        ]
    }
];

/* ---------- State ---------- */

let currentSetIndex = 0;
let selectedTileId = null;
let dragState = null;
let poolItems = [];
let slotItems = [];
let checkResults = [];
let solved = false;
// Ignore the synthetic click that browsers fire right after a pointer tap/drag
// (pointer taps are already handled in finishPointerDrag).
let suppressClickUntil = 0;

/* ---------- Elements ---------- */

const appEl = document.querySelector(".app");
const tabsEl = document.getElementById("set-tabs");
const slotsEl = document.getElementById("slots");
const poolEl = document.getElementById("pool");
const slotsBadgeEl = document.getElementById("slots-badge");
const feedbackEl = document.getElementById("feedback");
const checkBtn = document.getElementById("check-btn");
const nextBtn = document.getElementById("next-btn");
const resetBtn = document.getElementById("reset-btn");

/* ---------- Helpers ---------- */

const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" };

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);
}

function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function setFeedback(text) {
    feedbackEl.textContent = text;
}

function isLastSet() {
    return currentSetIndex === SETS.length - 1;
}

function focusTile(tileId) {
    if (!tileId) return;
    const el = document.querySelector(`[data-tile-id="${CSS.escape(tileId)}"]`);
    if (el) el.focus();
}

/* ---------- Setup ---------- */

function initSet(index) {
    currentSetIndex = index;
    selectedTileId = null;
    solved = false;
    cleanupDragState();
    checkResults = [];

    const set = SETS[currentSetIndex];
    const count = set.steps.length;
    slotItems = Array(count).fill(null);

    const tiles = set.steps.map((text, idx) => ({
        id: `${set.id}-step-${idx}`,
        correctIndex: idx,
        text
    }));

    // Make sure the pool is never shown already in the correct order
    // (that would give the answer away from top to bottom).
    let shuffled = shuffle(tiles);
    if (tiles.length > 1 && shuffled.every((item, idx) => item.correctIndex === idx)) {
        shuffled = [...shuffled.slice(1), shuffled[0]];
    }
    poolItems = shuffled;

    slotsEl.style.setProperty("--rows", count);
    poolEl.style.setProperty("--rows", count);
    slotsBadgeEl.textContent = `1–${count}`;
    setFeedback(`ลากหรือแตะการ์ดไปวางในช่อง 1–${count}`);

    render();
}

/* ---------- Rendering ---------- */

function tileHtml(item, ariaLabel) {
    const isSelected = selectedTileId === item.id;
    const labelAttr = ariaLabel ? ` aria-label="${escapeHtml(ariaLabel)}"` : "";
    return `<button type="button" class="tile${isSelected ? " selected" : ""}" data-tile-id="${escapeHtml(item.id)}" aria-pressed="${isSelected}"${solved ? " aria-disabled=\"true\"" : ""}${labelAttr}>${escapeHtml(item.text)}</button>`;
}

function renderTabs() {
    tabsEl.innerHTML = SETS.map((set, idx) => {
        const isActive = idx === currentSetIndex;
        return `<button type="button" class="${isActive ? "active" : ""}" data-index="${idx}" aria-pressed="${isActive}">${escapeHtml(set.title)}</button>`;
    }).join("");
}

function renderSlots() {
    slotsEl.innerHTML = slotItems.map((item, idx) => {
        const num = idx + 1;
        const status = checkResults[idx] || "";
        const statusClass = status ? ` ${status}` : "";
        const statusLabel = status === "ok" ? " (ถูก)" : status === "bad" ? " (ผิด)" : "";

        if (item) {
            return `
      <div class="slot${statusClass}" data-slot-index="${idx}" role="listitem">
        <span class="slot-num" aria-hidden="true">${num}</span>
        ${tileHtml(item, `ช่อง ${num}${statusLabel}: ${item.text}`)}
      </div>`;
        }

        return `
      <div class="slot empty${statusClass}" data-slot-index="${idx}" role="listitem" tabindex="0" aria-label="ช่องว่าง ${num}">
        <span class="slot-num" aria-hidden="true">${num}</span>
        <span class="slot-placeholder">วางขั้นตอนที่ ${num} ที่นี่</span>
      </div>`;
    }).join("");
}

function renderPool() {
    if (poolItems.length === 0) {
        poolEl.innerHTML = solved
            ? `<div class="pool-empty">เสร็จแล้ว! 🎉</div>`
            : `<div class="pool-empty">วางการ์ดครบแล้ว — กด "ตรวจคำตอบ" ได้เลย!<br />ลากการ์ดมาที่นี่เพื่อนำกลับ</div>`;
        return;
    }

    poolEl.innerHTML = poolItems.map((item) => tileHtml(item)).join("");
}

function render() {
    appEl.classList.toggle("is-solved", solved);
    checkBtn.disabled = solved;
    nextBtn.hidden = !solved;
    nextBtn.textContent = isLastSet() ? "เล่นอีกครั้ง ↺" : "ชุดถัดไป →";

    renderTabs();
    renderSlots();
    renderPool();
}

/* ---------- Moves ---------- */

function findTileLocation(tileId) {
    const poolIndex = poolItems.findIndex((t) => t.id === tileId);
    if (poolIndex !== -1) {
        return { zone: "pool", index: poolIndex, item: poolItems[poolIndex] };
    }

    const slotIndex = slotItems.findIndex((t) => t && t.id === tileId);
    if (slotIndex !== -1) {
        return { zone: "slot", index: slotIndex, item: slotItems[slotIndex] };
    }

    return null;
}

function afterMove() {
    checkResults = [];
    selectedTileId = null;
    setFeedback("");
    render();
}

function placeTileInSlot(tileId, targetSlotIndex) {
    if (solved) return;
    const loc = findTileLocation(tileId);
    if (!loc) return;

    const existingInTarget = slotItems[targetSlotIndex];

    if (loc.zone === "pool") {
        poolItems.splice(loc.index, 1);
        slotItems[targetSlotIndex] = loc.item;
        if (existingInTarget) {
            poolItems.push(existingInTarget);
        }
    } else {
        if (loc.index === targetSlotIndex) {
            selectedTileId = null;
            render();
            return;
        }
        // Swap the two slots (target may be empty).
        slotItems[loc.index] = existingInTarget || null;
        slotItems[targetSlotIndex] = loc.item;
    }

    afterMove();
}

function returnTileToPool(tileId) {
    if (solved) return;
    const loc = findTileLocation(tileId);
    if (!loc || loc.zone !== "slot") return;

    slotItems[loc.index] = null;
    poolItems.push(loc.item);
    afterMove();
}

/**
 * Tap / keyboard logic for a card. Returns the id of the card that should
 * receive keyboard focus afterwards.
 *
 * - Nothing selected            → select the card.
 * - Tap the selected card again → deselect (slot card goes back to the pool).
 * - Pool card selected, tap slot card → place it there (slot card returns to pool).
 * - Slot card selected, tap slot card → swap the two slots.
 * - Slot card selected, tap pool card → put the pool card in that slot.
 * - Pool card selected, tap pool card → switch the selection.
 */
function handleTileTap(tileId) {
    if (solved) return null;
    const loc = findTileLocation(tileId);
    if (!loc) return null;

    if (!selectedTileId) {
        selectedTileId = tileId;
        setFeedback(loc.zone === "pool"
            ? "แตะช่องที่ต้องการเพื่อวางการ์ดใบนี้"
            : "แตะช่องอื่นเพื่อสลับ หรือแตะการ์ดใบนี้อีกครั้งเพื่อนำกลับ");
        render();
        return tileId;
    }

    if (selectedTileId === tileId) {
        if (loc.zone === "slot") {
            returnTileToPool(tileId);
        } else {
            selectedTileId = null;
            setFeedback("");
            render();
        }
        return tileId;
    }

    const selectedId = selectedTileId;
    const selectedLoc = findTileLocation(selectedId);

    if (loc.zone === "slot") {
        placeTileInSlot(selectedId, loc.index);
        return selectedId;
    }

    if (selectedLoc && selectedLoc.zone === "slot") {
        placeTileInSlot(tileId, selectedLoc.index);
        return tileId;
    }

    selectedTileId = tileId;
    render();
    return tileId;
}

function activateEmptySlot(slotIndex) {
    if (solved) return null;
    if (!selectedTileId) {
        setFeedback("เลือกการ์ดก่อน แล้วค่อยเลือกช่อง");
        return null;
    }
    const tileId = selectedTileId;
    placeTileInSlot(tileId, slotIndex);
    return tileId;
}

function returnSelectedSlotTileToPool() {
    if (!selectedTileId) return null;
    const loc = findTileLocation(selectedTileId);
    if (!loc || loc.zone !== "slot") return null;
    const tileId = selectedTileId;
    returnTileToPool(tileId);
    return tileId;
}

/* ---------- Pointer drag ---------- */

function clearDragOver() {
    document.querySelectorAll(".slot.drag-over").forEach((el) => el.classList.remove("drag-over"));
}

function cleanupDragState() {
    clearDragOver();
    if (dragState && dragState.ghost) {
        dragState.ghost.remove();
    }
    if (dragState && dragState.sourceEl) {
        dragState.sourceEl.classList.remove("source-hidden");
    }
    if (dragState && dragState.zone && dragState.zone.hasPointerCapture?.(dragState.pointerId)) {
        dragState.zone.releasePointerCapture(dragState.pointerId);
    }
    dragState = null;
}

function getSlotAtPoint(x, y) {
    const el = document.elementFromPoint(x, y);
    return el ? el.closest("[data-slot-index]") : null;
}

function isOverPool(x, y) {
    const el = document.elementFromPoint(x, y);
    return Boolean(el && el.closest("#pool"));
}

function createGhost(sourceTile, rect) {
    const ghost = document.createElement("div");
    ghost.className = "drag-ghost";
    ghost.textContent = sourceTile.textContent.trim();
    ghost.style.width = `${rect.width}px`;
    ghost.style.height = `${rect.height}px`;
    ghost.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
    document.body.appendChild(ghost);
    return ghost;
}

function onPointerDown(e) {
    if (solved) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const tile = e.target.closest("[data-tile-id]");
    if (!tile) return;

    e.preventDefault();
    cleanupDragState();

    const rect = tile.getBoundingClientRect();
    dragState = {
        tileId: tile.dataset.tileId,
        pointerId: e.pointerId,
        zone: e.currentTarget,
        startX: e.clientX,
        startY: e.clientY,
        offsetX: e.clientX - rect.left,
        offsetY: e.clientY - rect.top,
        moved: false,
        sourceEl: tile,
        rect,
        ghost: null
    };
}

function onPointerMove(e) {
    if (!dragState || e.pointerId !== dragState.pointerId) return;

    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;
    if (!dragState.moved && Math.hypot(dx, dy) < 6) return;

    if (!dragState.moved) {
        dragState.moved = true;
        dragState.ghost = createGhost(dragState.sourceEl, dragState.rect);
        dragState.sourceEl.classList.add("source-hidden");
        // Keep receiving pointer events even if the pointer leaves the window.
        try {
            dragState.zone.setPointerCapture(e.pointerId);
        } catch (err) {
            /* capture not available – window listeners still work */
        }
    }

    const x = e.clientX - dragState.offsetX;
    const y = e.clientY - dragState.offsetY;
    dragState.ghost.style.transform = `translate3d(${x}px, ${y}px, 0)`;

    clearDragOver();
    const targetSlot = getSlotAtPoint(e.clientX, e.clientY);
    if (targetSlot) targetSlot.classList.add("drag-over");
}

function finishPointerDrag(e, cancelled) {
    if (!dragState || e.pointerId !== dragState.pointerId) return;

    const state = dragState;
    cleanupDragState();
    suppressClickUntil = performance.now() + 400;

    if (!state.moved) {
        if (!cancelled) handleTileTap(state.tileId);
        return;
    }

    if (cancelled) return;

    const targetSlot = getSlotAtPoint(e.clientX, e.clientY);
    if (targetSlot) {
        placeTileInSlot(state.tileId, Number(targetSlot.dataset.slotIndex));
        return;
    }

    if (isOverPool(e.clientX, e.clientY)) {
        returnTileToPool(state.tileId);
    }
}

/* ---------- Click & keyboard ---------- */

function onZoneClick(e) {
    if (performance.now() < suppressClickUntil) return;

    const tile = e.target.closest("[data-tile-id]");
    if (tile) {
        // Keyboard activation (Enter/Space) produces a click with detail 0.
        if (e.detail !== 0) return;
        focusTile(handleTileTap(tile.dataset.tileId));
        return;
    }

    if (e.currentTarget === slotsEl) {
        const slot = e.target.closest("[data-slot-index]");
        if (slot) activateEmptySlot(Number(slot.dataset.slotIndex));
    } else {
        // Tapping empty space in the pool sends a selected slot card back.
        returnSelectedSlotTileToPool();
    }
}

[slotsEl, poolEl].forEach((zone) => {
    zone.addEventListener("pointerdown", onPointerDown);
    zone.addEventListener("click", onZoneClick);
});

slotsEl.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const slot = e.target.closest("[data-slot-index]");
    if (!slot || e.target !== slot) return;
    e.preventDefault();
    focusTile(activateEmptySlot(Number(slot.dataset.slotIndex)));
});

document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (dragState) cleanupDragState();
    if (selectedTileId) {
        const tileId = selectedTileId;
        selectedTileId = null;
        setFeedback("");
        render();
        focusTile(tileId);
    }
});

window.addEventListener("pointermove", onPointerMove);
window.addEventListener("pointerup", (e) => finishPointerDrag(e, false));
window.addEventListener("pointercancel", (e) => finishPointerDrag(e, true));
window.addEventListener("blur", cleanupDragState);

tabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-index]");
    if (!btn) return;
    initSet(Number(btn.dataset.index));
    const activeTab = tabsEl.querySelector(`button[data-index="${btn.dataset.index}"]`);
    if (activeTab) activeTab.focus();
});

/* ---------- Check / next / reset ---------- */

checkBtn.addEventListener("click", () => {
    if (solved) return;

    const total = slotItems.length;
    const emptyCount = slotItems.filter((item) => !item).length;
    if (emptyCount > 0) {
        setFeedback(`วางการ์ดให้ครบทั้ง ${total} ช่องก่อนตรวจ (เหลืออีก ${emptyCount} ช่อง)`);
        return;
    }

    let correctCount = 0;
    checkResults = slotItems.map((item, idx) => {
        const isOk = item.correctIndex === idx;
        if (isOk) correctCount += 1;
        return isOk ? "ok" : "bad";
    });

    if (correctCount === total) {
        solved = true;
        selectedTileId = null;
        setFeedback(isLastSet()
            ? "เก่งมาก! เล่นครบทุกชุดแล้ว 🎉"
            : "เก่งมาก! เรียงขั้นตอนถูกทั้งหมด 🎉");
        render();
        nextBtn.focus();
    } else {
        setFeedback(`ถูก ${correctCount}/${total} ช่อง ลองอีกครั้งนะ!`);
        renderSlots();
    }
});

nextBtn.addEventListener("click", () => {
    initSet((currentSetIndex + 1) % SETS.length);
});

resetBtn.addEventListener("click", () => {
    initSet(currentSetIndex);
});

initSet(0);
