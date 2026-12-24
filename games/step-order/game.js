const SETS = [
    {
        id: "boil-egg",
        title: "Boil an Egg",
        steps: [
            "Put an egg in a pot of water",
            "Turn on the stove to boil",
            "Wait until the egg is cooked",
            "Cool the egg and peel the shell"
        ]
    },
    {
        id: "wash-hands",
        title: "Wash Hands",
        steps: [
            "Wet hands with clean water",
            "Add soap and rub well",
            "Rinse off all the soap",
            "Dry hands with a towel"
        ]
    }
];

let currentSetIndex = 0;
let selectedTileId = null;
let poolItems = [];
let slotItems = [];
let checkResults = [];

const tabsEl = document.getElementById("set-tabs");
const slotsEl = document.getElementById("slots");
const poolEl = document.getElementById("pool");
const feedbackEl = document.getElementById("feedback");
const checkBtn = document.getElementById("check-btn");
const resetBtn = document.getElementById("reset-btn");

function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function initSet(index) {
    currentSetIndex = index;
    selectedTileId = null;
    checkResults = [];
    feedbackEl.textContent = "";

    const set = SETS[currentSetIndex];
    slotItems = Array(set.steps.length).fill(null);

    const tiles = set.steps.map((text, idx) => ({
        id: `${set.id}-step-${idx}`,
        correctIndex: idx,
        text
    }));

    let shuffled = shuffle(tiles);
    if (shuffled.every((item, idx) => item.correctIndex === idx) && tiles.length > 1) {
        shuffled = [...shuffled.slice(1), shuffled[0]];
    }
    poolItems = shuffled;

    render();
}

function renderTabs() {
    tabsEl.innerHTML = SETS.map((set, idx) => {
        const activeClass = idx === currentSetIndex ? "active" : "";
        return `<button type="button" class="${activeClass}" data-index="${idx}">${set.title}</button>`;
    }).join("");
}

function renderSlots() {
    slotsEl.innerHTML = slotItems.map((item, idx) => {
        const status = checkResults[idx] || "";
        const statusClass = status ? ` ${status}` : "";
        const content = item
            ? `<button type="button" class="tile${selectedTileId === item.id ? " selected" : ""}" data-tile-id="${item.id}">${item.text}</button>`
            : `<span class="muted">Tap to place step</span>`;

        return `
      <div class="slot${statusClass}" data-slot-index="${idx}">
        <span>#${idx + 1}</span>
        ${content}
      </div>
    `;
    }).join("");
}

function renderPool() {
    if (poolItems.length === 0) {
        poolEl.innerHTML = `<div class="muted">All steps placed. Tap a slot tile to return it.</div>`;
        return;
    }

    poolEl.innerHTML = poolItems.map((item) => {
        const selectedClass = selectedTileId === item.id ? " selected" : "";
        return `
      <button type="button" class="tile${selectedClass}" data-tile-id="${item.id}">
        ${item.text}
      </button>
    `;
    }).join("");
}

function render() {
    renderTabs();
    renderSlots();
    renderPool();
}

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

function placeTileInSlot(tileId, targetSlotIndex) {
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
        if (loc.index === targetSlotIndex) return;
        slotItems[loc.index] = existingInTarget || null;
        slotItems[targetSlotIndex] = loc.item;
    }

    checkResults = [];
    feedbackEl.textContent = "";
    selectedTileId = null;
    render();
}

function returnTileToPool(tileId) {
    const loc = findTileLocation(tileId);
    if (!loc || loc.zone !== "slot") return;

    slotItems[loc.index] = null;
    poolItems.push(loc.item);
    checkResults = [];
    feedbackEl.textContent = "";
    selectedTileId = null;
    render();
}

tabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-index]");
    if (!btn) return;
    initSet(Number(btn.dataset.index));
});

poolEl.addEventListener("click", (e) => {
    const tile = e.target.closest("[data-tile-id]");
    if (!tile) return;
    const id = tile.dataset.tileId;
    selectedTileId = selectedTileId === id ? null : id;
    render();
});

slotsEl.addEventListener("click", (e) => {
    const slot = e.target.closest("[data-slot-index]");
    if (!slot) return;
    const slotIndex = Number(slot.dataset.slotIndex);

    if (selectedTileId) {
        placeTileInSlot(selectedTileId, slotIndex);
        return;
    }

    const tile = e.target.closest("[data-tile-id]");
    if (tile) {
        returnTileToPool(tile.dataset.tileId);
    }
});

checkBtn.addEventListener("click", () => {
    if (slotItems.some((item) => !item)) {
        feedbackEl.textContent = "Fill all slots before checking.";
        return;
    }

    let correctCount = 0;
    checkResults = slotItems.map((item, idx) => {
        const isOk = item.correctIndex === idx;
        if (isOk) correctCount += 1;
        return isOk ? "ok" : "bad";
    });

    if (correctCount === slotItems.length) {
        feedbackEl.textContent = "Great job! Every step is in the right order.";
    } else {
        feedbackEl.textContent = `${correctCount} of ${slotItems.length} steps are in the right place. Try again!`;
    }
    renderSlots();
});

resetBtn.addEventListener("click", () => {
    initSet(currentSetIndex);
});

initSet(0);