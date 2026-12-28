const SETS = [
    {
        id: "brush-teeth",
        title: "การแปรงฟัน",
        steps: [
            "บีบยาสีฟันลงบนแปรง",
            "แปรงฟันให้ทั่วทั้งบนและล่าง",
            "บ้วนปากด้วยน้ำสะอาด",
            "ล้างแปรงสีฟันและเก็บเข้าที่"
        ]
    },
    {
        id: "plant-pot",
        title: "การปลูกต้นไม้ในกระถาง",
        steps: [
            "ใส่ดินลงในกระถาง",
            "วางต้นกล้าหรือหยอดเมล็ดลงไป",
            "กลบดินเบา ๆ ให้มิดราก",
            "รดน้ำให้ชุ่ม"
        ]
    },
    {
        id: "wash-hands",
        title: "การล้างมือ",
        steps: [
            "เปิดน้ำและทำให้มือเปียก",
            "ถูสบู่ให้ทั่วฝ่ามือและซอกนิ้ว",
            "ล้างฟองสบู่ออกด้วยน้ำสะอาด",
            "เช็ดมือให้แห้งด้วยผ้าหรือกระดาษ"
        ]
    },
    {
        id: "socks-shoes",
        title: "การใส่ถุงเท้าและรองเท้า",
        steps: [
            "นั่งลงและหยิบถุงเท้ามาใส่ให้ครบสองข้าง",
            "สวมรองเท้าข้างขวาและข้างซ้ายให้ถูกข้าง",
            "ติดตีนตุ๊กแกหรือดึงส้นเท้าให้เข้าที่",
            "ลุกขึ้นยืนและขยับเท้าลองเดิน"
        ]
    },
    {
        id: "make-milk",
        title: "การชงนมผงให้พร้อมดื่ม",
        steps: [
            "ล้างมือและเตรียมแก้วหรือขวดนมที่สะอาด",
            "ตักนมผงใส่ลงไปตามสัดส่วน",
            "เติมน้ำอุ่นหรือน้ำต้มสุก",
            "ปิดฝาแล้วเขย่าหรือคนให้นมละลาย"
        ]
    },
    {
        id: "fold-tshirt",
        title: "การพับเสื้อยืด",
        steps: [
            "วางเสื้อยืดแผ่ลงบนโต๊ะให้เรียบ",
            "พับแขนเสื้อซ้ายและขวาเข้าด้านใน",
            "พับครึ่งเสื้อจากซ้ายไปขวา (หรือขวาไปซ้าย)",
            "พับครึ่งจากล่างขึ้นบนให้เป็นสี่เหลี่ยม"
        ]
    },
    {
        id: "cross-road",
        title: "การข้ามทางม้าลายอย่างปลอดภัย",
        steps: [
            "เดินมาหยุดรอที่ริมฟุตบาทหน้าทางม้าลาย",
            "มองซ้าย มองขวา และมองซ้ายอีกครั้ง",
            "เมื่อรถหยุดสนิทแล้วค่อยก้าวเดินข้าม",
            "เดินตรงไปจนถึงอีกฝั่งอย่างระมัดระวัง"
        ]
    },
    {
        id: "send-card",
        title: "การส่งจดหมายหรือการ์ดให้เพื่อน",
        steps: [
            "เขียนข้อความลงบนการ์ด",
            "ใส่การ์ดลงในซองจดหมาย",
            "ปิดผนึกซองและเขียนชื่อผู้รับ",
            "นำไปหย่อนตู้หรือยื่นให้เพื่อน"
        ]
    },
    {
        id: "tidy-toys",
        title: "การเก็บของเล่นหลังเล่นเสร็จ",
        steps: [
            "หยุดเล่นเมื่อหมดเวลาหรือเล่นเสร็จ",
            "แยกของเล่นตามประเภท เช่น ตัวต่อ ตุ๊กตา",
            "วางของเล่นลงในกล่องหรือบนชั้น",
            "ปิดฝากล่องและจัดมุมให้เรียบร้อย"
        ]
    },
    {
        id: "make-sandwich",
        title: "การทำแซนด์วิชง่าย ๆ",
        steps: [
            "วางขนมปังแผ่นแรกบนจาน",
            "ทาเนยหรือแยมลงบนขนมปัง",
            "วางแฮม ชีส หรือผักที่ชอบลงไป",
            "นำขนมปังอีกแผ่นมาประกบด้านบน"
        ]
    }
];

/* ---------- State ---------- */

const MAX_MISTAKES = 5;

let playOrder = [];
let currentSetIndex = 0;
let selectedTileId = null;
let dragState = null;
let poolItems = [];
let slotItems = [];
let checkResults = [];
let solved = false;
let failed = false;
let wrongAttempts = 0;
let modalAction = "next";
// Ignore the synthetic click that browsers fire right after a pointer tap/drag
// (pointer taps are already handled in finishPointerDrag).
let suppressClickUntil = 0;
let hasShownDragGuide = false;
let dragGuideEl = null;
let dragGuideTimer = null;

/* ---------- Elements ---------- */

const appEl = document.querySelector(".app");
const progressEl = document.getElementById("set-progress");
const setTitleEl = document.getElementById("set-title");
const slotsEl = document.getElementById("slots");
const poolEl = document.getElementById("pool");
const slotsBadgeEl = document.getElementById("slots-badge");
const feedbackEl = document.getElementById("feedback");
const checkBtn = document.getElementById("check-btn");
const resetBtn = document.getElementById("reset-btn");
const successModalEl = document.getElementById("success-modal");
const modalCardEl = document.getElementById("modal-card");
const modalIconEl = document.getElementById("modal-icon");
const modalTitleEl = document.getElementById("modal-title");
const modalMessageEl = document.getElementById("modal-message");
const modalHomeBtn = document.getElementById("modal-home-btn");
const modalNextBtn = document.getElementById("modal-next-btn");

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
    return currentSetIndex === playOrder.length - 1;
}

function isLocked() {
    return solved || failed;
}

function focusTile(tileId) {
    if (!tileId) return;
    const el = document.querySelector(`[data-tile-id="${CSS.escape(tileId)}"]`);
    if (el) el.focus();
}

function openSuccessModal() {
    const finishedAll = isLastSet();
    modalCardEl.classList.remove("is-fail");
    modalCardEl.classList.toggle("is-complete", finishedAll);

    if (finishedAll) {
        modalIconEl.textContent = "🏆";
        modalTitleEl.textContent = "ยินดีด้วย!";
        modalMessageEl.textContent = `เก่งมาก! เล่นครบทั้ง ${playOrder.length} ด่านแล้ว`;
        modalHomeBtn.hidden = false;
        modalNextBtn.textContent = "เริ่มเล่นใหม่ ↺";
        modalAction = "restart";
    } else {
        modalIconEl.textContent = "🎉";
        modalTitleEl.textContent = "เก่งมาก!";
        modalMessageEl.textContent = "เรียงขั้นตอนถูกทั้งหมด";
        modalHomeBtn.hidden = true;
        modalNextBtn.textContent = "ด่านถัดไป →";
        modalAction = "next";
    }

    successModalEl.hidden = false;
    modalNextBtn.focus();
}

function openFailModal() {
    modalCardEl.classList.remove("is-complete");
    modalCardEl.classList.add("is-fail");
    modalIconEl.textContent = "⚠️";
    modalTitleEl.textContent = `ผิดครบ ${MAX_MISTAKES} ครั้งแล้ว!`;
    modalMessageEl.textContent = "ลองกลับไปเริ่มใหม่ตั้งแต่ด่านแรกกันนะ";
    modalHomeBtn.hidden = true;
    modalNextBtn.textContent = "เริ่มใหม่ตั้งแต่ด่านแรก ↺";
    modalAction = "restart";
    successModalEl.hidden = false;
    modalNextBtn.focus();
}

function closeSuccessModal() {
    successModalEl.hidden = true;
}

function hideDragGuide() {
    if (dragGuideTimer) {
        clearTimeout(dragGuideTimer);
        dragGuideTimer = null;
    }
    if (dragGuideEl) {
        dragGuideEl.remove();
        dragGuideEl = null;
    }
}

function showDragGuide() {
    hideDragGuide();
    requestAnimationFrame(() => {
        if (currentSetIndex !== 0 || isLocked() || dragState) return;
        const firstTile = poolEl.querySelector("[data-tile-id]");
        const firstSlot = slotsEl.querySelector('[data-slot-index="0"]');
        if (!firstTile || !firstSlot) return;

        const tileRect = firstTile.getBoundingClientRect();
        const slotRect = firstSlot.getBoundingClientRect();
        const startX = tileRect.left + tileRect.width * 0.5;
        const startY = tileRect.top + tileRect.height * 0.5;
        const endX = slotRect.left + slotRect.width * 0.5;
        const endY = slotRect.top + slotRect.height * 0.5;

        const guide = document.createElement("div");
        guide.className = "drag-guide";
        guide.setAttribute("aria-hidden", "true");
        guide.style.left = `${startX}px`;
        guide.style.top = `${startY}px`;
        guide.style.setProperty("--guide-dx", `${endX - startX}px`);
        guide.style.setProperty("--guide-dy", `${endY - startY}px`);
        guide.style.setProperty("--guide-w", `${tileRect.width}px`);
        guide.style.setProperty("--guide-h", `${tileRect.height}px`);
        guide.innerHTML = `
            <span class="drag-guide-box"></span>
            <span class="drag-guide-ring"></span>
            <svg class="drag-guide-hand" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 22V9.5C18 7.567 19.567 6 21.5 6C23.433 6 25 7.567 25 9.5V19M25 18.5C25 16.843 26.343 15.5 28 15.5C29.657 15.5 31 16.843 31 18.5V21M31 20C31 18.343 32.343 17 34 17C35.657 17 37 18.343 37 20V23M37 22.5C37 21.119 38.119 20 39.5 20C40.881 20 42 21.119 42 22.5V29C42 36.18 36.18 42 29 42H24.5C19.5 42 16 39 13.2 34.5L9.4 28.4C8.4 26.8 8.9 24.7 10.5 23.7C12.1 22.7 14.2 23.2 15.2 24.8L18 29V22Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `;

        document.body.appendChild(guide);
        dragGuideEl = guide;
        dragGuideTimer = window.setTimeout(hideDragGuide, 3000);
    });
}

/* ---------- Setup ---------- */

function initSet(index, { keepMistakes = false } = {}) {
    currentSetIndex = index;
    selectedTileId = null;
    solved = false;
    failed = false;
    if (!keepMistakes) {
        wrongAttempts = 0;
    }
    closeSuccessModal();
    hideDragGuide();
    cleanupDragState();
    checkResults = [];

    const set = playOrder[currentSetIndex];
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
    setTitleEl.textContent = set.title;
    setFeedback(`ลากหรือแตะการ์ดไปวางในช่อง 1–${count}`);

    render();

    if (currentSetIndex === 0 && !hasShownDragGuide) {
        hasShownDragGuide = true;
        showDragGuide();
    }
}

/* ---------- Rendering ---------- */

function tileHtml(item, ariaLabel) {
    const isSelected = selectedTileId === item.id;
    const labelAttr = ariaLabel ? ` aria-label="${escapeHtml(ariaLabel)}"` : "";
    return `<button type="button" class="tile${isSelected ? " selected" : ""}" data-tile-id="${escapeHtml(item.id)}" aria-pressed="${isSelected}"${isLocked() ? " aria-disabled=\"true\"" : ""}${labelAttr}>${escapeHtml(item.text)}</button>`;
}

function renderProgress() {
    const current = currentSetIndex + 1;
    progressEl.textContent = `${current}/${playOrder.length}`;
    progressEl.setAttribute("aria-label", `ด่านที่ ${current} จาก ${playOrder.length}`);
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
    appEl.classList.toggle("is-solved", isLocked());
    checkBtn.disabled = isLocked();

    renderProgress();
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

    if (currentSetIndex === 0 && !hasShownDragGuide) {
        hasShownDragGuide = true;
        showDragGuide();
    }
}

function placeTileInSlot(tileId, targetSlotIndex) {
    if (isLocked()) return;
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
    if (isLocked()) return;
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
    if (isLocked()) return null;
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
    if (isLocked()) return null;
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
    hideDragGuide();
    if (isLocked()) return;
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
    hideDragGuide();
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
window.addEventListener("resize", hideDragGuide);

/* ---------- Check / next / reset ---------- */

checkBtn.addEventListener("click", () => {
    if (isLocked()) return;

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
            ? "เก่งมาก! เล่นครบทุกด่านแล้ว 🎉"
            : "เก่งมาก! เรียงขั้นตอนถูกทั้งหมด 🎉");
        render();
        openSuccessModal();
    } else {
        wrongAttempts += 1;
        if (wrongAttempts >= MAX_MISTAKES) {
            failed = true;
            selectedTileId = null;
            setFeedback(`ผิดครบ ${MAX_MISTAKES} ครั้งแล้ว กลับไปเริ่มใหม่ตั้งแต่ด่านแรก`);
            render();
            openFailModal();
        } else {
            setFeedback(`ถูก ${correctCount}/${total} ช่อง ลองอีกครั้งนะ! (ผิด ${wrongAttempts}/${MAX_MISTAKES} ครั้ง)`);
            renderSlots();
        }
    }
});

function startNewRun() {
    playOrder = shuffle(SETS);
    initSet(0);
}

modalNextBtn.addEventListener("click", () => {
    if (modalAction === "restart") {
        startNewRun();
    } else {
        initSet(currentSetIndex + 1);
    }
});

resetBtn.addEventListener("click", () => {
    initSet(currentSetIndex, { keepMistakes: true });
});

startNewRun();
