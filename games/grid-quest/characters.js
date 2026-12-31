/**
 * 6 playable characters (2★ to 5★) with expressive SVG faces (idle, walk, crash, surprised, win),
 * plus theme-specific goals and multi-variant obstacles.
 */

const CHARACTERS = [
    {
        id: "scp-846",
        name: "SCP-846",
        role: "หุ่นยนต์",
        stars: 2,
        themeName: "เมืองโลหะที่ล่มสลาย",
        themeClass: "theme-scp-846",
        goalLabel: "แท่นพลังงาน",
        accent: "#64748b",
        renderAvatar(state = "idle") {
            const eyes = faceEyes(state, { y: 29, lx: 25, rx: 39, color: "#38bdf8", glow: true });
            const mouth = faceMouth(state, { y: 37, color: "#38bdf8" });
            return `
            <svg class="char-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                ${stateFx(state)}
                <g class="char-body">
                    <line x1="32" y1="7" x2="32" y2="15" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
                    <circle class="char-bob-part" cx="32" cy="7" r="3.5" fill="#f97316" stroke="#334155" stroke-width="2"/>
                    <rect x="15" y="15" width="34" height="28" rx="7" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/>
                    <rect x="19" y="20" width="26" height="19" rx="4" fill="#1e293b"/>
                    ${eyes}
                    ${mouth}
                    <rect x="10" y="24" width="5" height="10" rx="2" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
                    <rect x="49" y="24" width="5" height="10" rx="2" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
                    <rect x="21" y="43" width="22" height="11" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/>
                    <circle cx="32" cy="48.5" r="2.5" fill="#38bdf8"/>
                    <rect class="char-leg-l" x="22" y="53" width="7" height="7" rx="2" fill="#475569"/>
                    <rect class="char-leg-r" x="35" y="53" width="7" height="7" rx="2" fill="#475569"/>
                </g>
            </svg>`;
        },
        renderGoal() {
            return `
            <svg class="tile-svg goal-svg" viewBox="0 0 64 64" fill="none">
                <ellipse cx="32" cy="52" rx="18" ry="6" fill="#334155" opacity="0.35"/>
                <rect x="18" y="18" width="28" height="32" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
                <rect x="26" y="12" width="12" height="6" rx="2" fill="#38bdf8"/>
                <path d="M35 23L25 35H32L29 45L39 33H32L35 23Z" fill="#fde047"/>
            </svg>`;
        },
        renderObstacle(variant = 0) {
            if (variant % 2 === 0) {
                return `
                <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                    <rect x="12" y="22" width="40" height="30" rx="5" fill="#64748b" stroke="#334155" stroke-width="2.5"/>
                    <path d="M12 32H52M12 42H52" stroke="#475569" stroke-width="2"/>
                    <path d="M22 22L28 32L24 38" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
                    <circle cx="18" cy="27" r="2" fill="#94a3b8"/><circle cx="46" cy="27" r="2" fill="#94a3b8"/>
                    <rect x="18" y="14" width="14" height="8" rx="2" fill="#b45309" stroke="#334155" stroke-width="2"/>
                </svg>`;
            }
            return `
            <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                <ellipse cx="32" cy="52" rx="18" ry="5" fill="#1e293b" opacity="0.25"/>
                <rect x="17" y="16" width="30" height="36" rx="4" fill="#9a3412" stroke="#431407" stroke-width="2.5"/>
                <rect x="15" y="24" width="34" height="5" rx="2" fill="#7c2d12"/>
                <rect x="15" y="38" width="34" height="5" rx="2" fill="#7c2d12"/>
                <path d="M29 30L35 30L32 36Z" fill="#facc15"/>
            </svg>`;
        }
    },
    {
        id: "meow",
        name: "แมวเหมียว",
        role: "แมว",
        stars: 2,
        themeName: "ในบ้านของมนุษย์",
        themeClass: "theme-meow",
        goalLabel: "ชามปลาทู",
        accent: "#f59e0b",
        renderAvatar(state = "idle") {
            const eyes = faceEyes(state, { y: 31, lx: 25, rx: 39, color: "#1e293b" });
            const mouth = faceMouth(state, { y: 38, color: "#78350f", cat: true });
            return `
            <svg class="char-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                ${stateFx(state)}
                <g class="char-body">
                    <path class="char-bob-part" d="M47 46C55 44 58 36 54 30" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
                    <path d="M16 24L19 10L29 19Z" fill="#fbbf24" stroke="#92400e" stroke-width="2.5" stroke-linejoin="round"/>
                    <path d="M48 24L45 10L35 19Z" fill="#fbbf24" stroke="#92400e" stroke-width="2.5" stroke-linejoin="round"/>
                    <path d="M19 21L21 14L26 19Z" fill="#fda4af"/>
                    <path d="M45 21L43 14L38 19Z" fill="#fda4af"/>
                    <ellipse cx="32" cy="32" rx="18" ry="15" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>
                    <path d="M29 18V23M32 17V24M35 18V23" stroke="#d97706" stroke-width="2" stroke-linecap="round"/>
                    ${eyes}
                    <polygon points="30,34 34,34 32,36.5" fill="#fb7185"/>
                    ${mouth}
                    <path d="M14 33H20M14 37H20M44 33H50M44 37H50" stroke="#92400e" stroke-width="1.8" stroke-linecap="round"/>
                    <ellipse cx="32" cy="50" rx="13" ry="8" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>
                    <ellipse class="char-leg-l" cx="25" cy="56" rx="4.5" ry="3.5" fill="#ffffff" stroke="#92400e" stroke-width="2"/>
                    <ellipse class="char-leg-r" cx="39" cy="56" rx="4.5" ry="3.5" fill="#ffffff" stroke="#92400e" stroke-width="2"/>
                </g>
            </svg>`;
        },
        renderGoal() {
            return `
            <svg class="tile-svg goal-svg" viewBox="0 0 64 64" fill="none">
                <path d="M14 38H50L46 52H18L14 38Z" fill="#fb7185" stroke="#9f1239" stroke-width="2.5" stroke-linejoin="round"/>
                <ellipse cx="32" cy="38" rx="18" ry="5" fill="#fda4af" stroke="#9f1239" stroke-width="2.5"/>
                <path d="M21 31C26 24 38 24 43 31C38 35 26 35 21 31Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
                <path d="M42 31L49 26V36L42 31Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2" stroke-linejoin="round"/>
                <circle cx="27" cy="30" r="1.5" fill="#0c4a6e"/>
            </svg>`;
        },
        renderObstacle(variant = 0) {
            if (variant % 2 === 0) {
                return `
                <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                    <rect x="10" y="24" width="44" height="24" rx="8" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/>
                    <rect x="14" y="16" width="36" height="14" rx="6" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/>
                    <rect x="14" y="48" width="6" height="6" rx="2" fill="#78350f"/>
                    <rect x="44" y="48" width="6" height="6" rx="2" fill="#78350f"/>
                </svg>`;
            }
            return `
            <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                <rect x="14" y="22" width="36" height="30" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>
                <path d="M14 28H50M32 22V36" stroke="#fef3c7" stroke-width="3"/>
                <path d="M12 22L20 14H44L52 22Z" fill="#f59e0b" stroke="#78350f" stroke-width="2.5" stroke-linejoin="round"/>
            </svg>`;
        }
    },
    {
        id: "penguin",
        name: "เพนกวินจักรพรรดิ",
        role: "เพนกวิน",
        stars: 2,
        themeName: "ขั้วโลกเมืองน้ำแข็ง",
        themeClass: "theme-penguin",
        goalLabel: "บ้านน้ำแข็งอิกลู",
        accent: "#0ea5e9",
        renderAvatar(state = "idle") {
            const eyes = faceEyes(state, { y: 26, lx: 26, rx: 38, color: "#0f172a" });
            return `
            <svg class="char-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                ${stateFx(state)}
                <g class="char-body">
                    <path class="char-bob-part" d="M24 12L28 7L32 11L36 7L40 12Z" fill="#facc15" stroke="#b45309" stroke-width="1.8" stroke-linejoin="round"/>
                    <ellipse cx="32" cy="36" rx="18" ry="20" fill="#1e293b" stroke="#0f172a" stroke-width="2.5"/>
                    <ellipse cx="32" cy="39" rx="12" ry="15" fill="#ffffff"/>
                    <path d="M19 25C20 17 26 16 32 16C38 16 44 17 45 25C43 29 39 30 32 30C25 30 21 29 19 25Z" fill="#ffffff"/>
                    <ellipse cx="22" cy="29" rx="3" ry="2" fill="#fbbf24" opacity="0.8"/>
                    <ellipse cx="42" cy="29" rx="3" ry="2" fill="#fbbf24" opacity="0.8"/>
                    ${eyes}
                    <polygon points="28,29 36,29 32,35" fill="#f97316" stroke="#9a3412" stroke-width="1.8" stroke-linejoin="round"/>
                    <ellipse cx="14" cy="39" rx="4" ry="9" transform="rotate(14 14 39)" fill="#1e293b"/>
                    <ellipse cx="50" cy="39" rx="4" ry="9" transform="rotate(-14 50 39)" fill="#1e293b"/>
                    <ellipse class="char-leg-l" cx="25" cy="56" rx="6" ry="3.5" fill="#f97316" stroke="#9a3412" stroke-width="1.8"/>
                    <ellipse class="char-leg-r" cx="39" cy="56" rx="6" ry="3.5" fill="#f97316" stroke="#9a3412" stroke-width="1.8"/>
                </g>
            </svg>`;
        },
        renderGoal() {
            return `
            <svg class="tile-svg goal-svg" viewBox="0 0 64 64" fill="none">
                <path d="M10 48C10 30 20 18 32 18C44 18 54 30 54 48Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
                <path d="M14 36H50M20 26H44" stroke="#7dd3fc" stroke-width="2"/>
                <path d="M24 48V37C24 33 27.5 30 32 30C36.5 30 40 33 40 37V48Z" fill="#0369a1"/>
                <circle cx="32" cy="14" r="3" fill="#fde047"/>
            </svg>`;
        },
        renderObstacle(variant = 0) {
            if (variant % 2 === 0) {
                return `
                <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                    <polygon points="10,50 22,16 34,28 44,12 54,50" fill="#7dd3fc" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>
                    <polygon points="22,16 30,50 10,50" fill="#bae6fd" opacity="0.7"/>
                    <polygon points="44,12 54,50 38,50" fill="#e0f2fe" opacity="0.65"/>
                </svg>`;
            }
            return `
            <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="43" r="12" fill="#ffffff" stroke="#38bdf8" stroke-width="2.5"/>
                <circle cx="32" cy="24" r="8.5" fill="#ffffff" stroke="#38bdf8" stroke-width="2.5"/>
                <circle cx="29" cy="23" r="1.4" fill="#0f172a"/><circle cx="35" cy="23" r="1.4" fill="#0f172a"/>
                <polygon points="32,25 40,27 32,28.5" fill="#f97316"/>
                <rect x="23" y="31" width="18" height="4" rx="2" fill="#ef4444"/>
            </svg>`;
        }
    },
    {
        id: "ninja",
        name: "นินจา",
        role: "นินจา",
        stars: 3,
        themeName: "เมืองญี่ปุ่นยุคนินจา (กลางคืน)",
        themeClass: "theme-ninja",
        goalLabel: "คัมภีร์ลับ",
        accent: "#6366f1",
        renderAvatar(state = "idle") {
            const eyes = faceEyes(state, { y: 27, lx: 26, rx: 38, color: "#0f172a" });
            return `
            <svg class="char-svg char-ninja" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                ${stateFx(state)}
                <g class="char-body">
                    <path class="char-bob-part" d="M46 21C53 19 57 22 59 17C56 26 51 27 46 25Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.5"/>
                    <line x1="15" y1="14" x2="49" y2="50" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>
                    <circle cx="15" cy="14" r="3" fill="#facc15" stroke="#713f12" stroke-width="1.5"/>
                    <circle cx="32" cy="26" r="15" fill="#1e1b4b" stroke="#0f172a" stroke-width="2.5"/>
                    <rect x="17" y="18" width="30" height="5" rx="2" fill="#dc2626"/>
                    <rect x="28" y="18.5" width="8" height="4" rx="1" fill="#e2e8f0"/>
                    <rect x="20" y="23" width="24" height="8.5" rx="4" fill="#fde68a"/>
                    <g class="ninja-look">${eyes}</g>
                    <path d="M19 41C19 38 25 37 32 37C39 37 45 38 45 41L47 54H17L19 41Z" fill="#1e1b4b" stroke="#0f172a" stroke-width="2.5"/>
                    <rect x="19" y="45" width="26" height="4" fill="#dc2626"/>
                    <rect class="char-leg-l" x="21" y="53" width="8" height="7" rx="2.5" fill="#312e81"/>
                    <rect class="char-leg-r" x="35" y="53" width="8" height="7" rx="2.5" fill="#312e81"/>
                </g>
                <!-- 3★ Ninja Dash Wind-Streak FX -->
                <g class="ninja-dash-fx" opacity="0">
                    <path d="M2 24H15M-2 33H14M4 43H16" stroke="#c7d2fe" stroke-width="2.4" stroke-linecap="round"/>
                    <path d="M6 28H16M0 38H12" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
                </g>
            </svg>`;
        },
        renderGoal() {
            return `
            <svg class="tile-svg ninja-scroll-svg" viewBox="0 0 64 64" fill="none">
                <!-- Unfurling parchment body -->
                <g class="scroll-paper">
                    <rect x="17" y="15" width="30" height="34" rx="2" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
                    <!-- Simple ninja calligraphy strokes inside -->
                    <path d="M25 25H39M27 31H37M32 22V40M26 37Q32 41 38 37" stroke="#78350f" stroke-width="2.2" stroke-linecap="round" fill="none"/>
                </g>
                <!-- Top wooden scroll roller -->
                <g class="scroll-rod-top">
                    <rect x="11" y="12" width="42" height="6.5" rx="3" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
                    <rect x="11" y="12.5" width="5" height="5.5" rx="1.5" fill="#facc15" stroke="#7f1d1d" stroke-width="1.3"/>
                    <rect x="48" y="12.5" width="5" height="5.5" rx="1.5" fill="#facc15" stroke="#7f1d1d" stroke-width="1.3"/>
                </g>
                <!-- Bottom wooden scroll roller -->
                <g class="scroll-rod-bottom">
                    <rect x="11" y="45.5" width="42" height="6.5" rx="3" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
                    <rect x="11" y="46" width="5" height="5.5" rx="1.5" fill="#facc15" stroke="#7f1d1d" stroke-width="1.3"/>
                    <rect x="48" y="46" width="5" height="5.5" rx="1.5" fill="#facc15" stroke="#7f1d1d" stroke-width="1.3"/>
                </g>
            </svg>`;
        },
        renderObstacle(variant = 0) {
            if (variant % 2 === 0) {
                return `
                <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                    <path d="M10 18H54V23H10Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
                    <path d="M15 26H49V30H15Z" fill="#b91c1c"/>
                    <rect x="18" y="23" width="6" height="30" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
                    <rect x="40" y="23" width="6" height="30" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
                    <rect x="29" y="22" width="6" height="8" fill="#1e1b4b" stroke="#facc15" stroke-width="1.5"/>
                </svg>`;
            }
            return `
            <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                <rect x="27" y="44" width="10" height="10" fill="#64748b" stroke="#1e293b" stroke-width="2"/>
                <path d="M18 22L32 12L46 22Z" fill="#475569" stroke="#1e293b" stroke-width="2"/>
                <rect x="22" y="22" width="20" height="22" rx="3" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>
                <circle cx="32" cy="33" r="5" fill="#f97316" opacity="0.75"/>
            </svg>`;
        }
    },
    {
        id: "dragon-warrior",
        name: "นักรบมังกร",
        role: "นักรบชุดเกราะมังกร",
        stars: 4,
        themeName: "เมืองจีนยุคนักรบ (กลางวัน-เย็น)",
        themeClass: "theme-dragon",
        goalLabel: "ลูกแก้วมังกรหยก",
        accent: "#d97706",
        renderAvatar(state = "idle") {
            const eyes = faceEyes(state, { y: 29, lx: 26, rx: 38, color: "#451a03" });
            const mouth = faceMouth(state, { y: 34.5, color: "#78350f" });
            return `
            <svg class="char-svg char-rare-4 char-dragon" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <radialGradient id="dragonAura">
                        <stop offset="0%" stop-color="#fef08a"/>
                        <stop offset="60%" stop-color="#f97316" stop-opacity="0.35"/>
                        <stop offset="100%" stop-color="#dc2626" stop-opacity="0"/>
                    </radialGradient>
                    <linearGradient id="dgGold" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#fef08a"/>
                        <stop offset="55%" stop-color="#facc15"/>
                        <stop offset="100%" stop-color="#b45309"/>
                    </linearGradient>
                    <linearGradient id="dgRed" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#ef4444"/>
                        <stop offset="60%" stop-color="#b91c1c"/>
                        <stop offset="100%" stop-color="#7f1d1d"/>
                    </linearGradient>
                    <linearGradient id="dgBlade" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#ffffff"/>
                        <stop offset="50%" stop-color="#cbd5e1"/>
                        <stop offset="100%" stop-color="#64748b"/>
                    </linearGradient>
                    <linearGradient id="dgSlash" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#fef9c3"/>
                        <stop offset="55%" stop-color="#facc15"/>
                        <stop offset="100%" stop-color="#ef4444" stop-opacity="0.1"/>
                    </linearGradient>
                </defs>
                <circle class="char-aura" cx="32" cy="34" r="29" fill="url(#dragonAura)" opacity="0.6"/>
                ${stateFx(state)}
                <g class="char-body">
                    <!-- Flowing crimson battle cape -->
                    <path class="char-bob-part" d="M17 38C10 42 7 50 9 57L22 53L19 42Z" fill="url(#dgRed)" stroke="#7f1d1d" stroke-width="1.8" stroke-linejoin="round"/>
                    <path class="char-bob-part" d="M47 38C54 42 57 50 55 57L42 53L45 42Z" fill="url(#dgRed)" stroke="#7f1d1d" stroke-width="1.8" stroke-linejoin="round"/>

                    <!-- Sweeping twin pheasant plumes -->
                    <path class="char-bob-part" d="M27 11C21 4 12 4 7 9C13 8 20 9 25 14Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.2"/>
                    <path class="char-bob-part" d="M37 11C43 4 52 4 57 9C51 8 44 9 39 14Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.2"/>

                    <!-- Swept-back golden dragon horns -->
                    <path d="M19 20C14 14 13 8 16 4C18 10 21 13 25 15Z" fill="url(#dgGold)" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round"/>
                    <path d="M45 20C50 14 51 8 48 4C46 10 43 13 39 15Z" fill="url(#dgGold)" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round"/>

                    <!-- Imperial Dragon Helmet -->
                    <path d="M16 25C16 14 23 10 32 10C41 10 48 14 48 25V31H16V25Z" fill="url(#dgRed)" stroke="#78350f" stroke-width="2.2"/>
                    <path d="M16 23L24 19L32 22L40 19L48 23V26H16V23Z" fill="url(#dgGold)" stroke="#92400e" stroke-width="1.6" stroke-linejoin="round"/>
                    <polygon points="32,12 36,17 32,22 28,17" fill="#34d399" stroke="#065f46" stroke-width="1.6"/>
                    <circle cx="31" cy="16" r="1.2" fill="#d1fae5"/>

                    <!-- Heroic face & sharp brows -->
                    <rect x="20" y="24" width="24" height="14" rx="6" fill="#fde68a" stroke="#92400e" stroke-width="1.8"/>
                    <path d="M22.5 25.5L29 27M41.5 25.5L35 27" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
                    ${eyes}
                    ${mouth}

                    <!-- Layered Dragon Scale Armor & Spiked Pauldrons -->
                    <path d="M17 39L32 37L47 39L49 55H15L17 39Z" fill="url(#dgRed)" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>
                    <path d="M12 41C12 37 16 35 21 37L20 44L13 44Z" fill="url(#dgGold)" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round"/>
                    <path d="M52 41C52 37 48 35 43 37L44 44L51 44Z" fill="url(#dgGold)" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round"/>
                    <path d="M22 40H42L39 51H25L22 40Z" fill="url(#dgGold)" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round"/>
                    <path d="M25 45H39" stroke="#b45309" stroke-width="1.4"/>
                    <circle cx="32" cy="45.5" r="3.4" fill="#10b981" stroke="#064e3b" stroke-width="1.6"/>
                    <circle cx="31" cy="44.5" r="1.1" fill="#a7f3d0"/>
                    <rect class="char-leg-l" x="20" y="54" width="9" height="7" rx="2.5" fill="url(#dgGold)" stroke="#78350f" stroke-width="1.8"/>
                    <rect class="char-leg-r" x="35" y="54" width="9" height="7" rx="2.5" fill="url(#dgGold)" stroke="#78350f" stroke-width="1.8"/>

                    <!-- Golden Dragon Guandao / Blade rendered in front of armor -->
                    <g class="dragon-weapon">
                        <line x1="54" y1="16" x2="51" y2="59" stroke="#92400e" stroke-width="2.8" stroke-linecap="round"/>
                        <path d="M54 6C60 10 61 18 55 24L52 21C55 16 55 12 52 8Z" fill="url(#dgBlade)" stroke="#475569" stroke-width="1.6" stroke-linejoin="round"/>
                        <path d="M53 22C50 24 49 27 51 29" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/>
                    </g>
                </g>
                <!-- Center vertical cleave flash & ground shockwave -->
                <g class="dragon-slash-arc" opacity="0">
                    <path d="M32 2C37 18 39 36 32 58C25 36 27 18 32 2Z" fill="url(#dgSlash)"/>
                    <line x1="32" y1="6" x2="32" y2="56" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
                </g>
                <g class="dragon-impact" opacity="0">
                    <ellipse cx="32" cy="57" rx="22" ry="5.5" fill="none" stroke="#facc15" stroke-width="3"/>
                    <ellipse cx="32" cy="57" rx="13" ry="3" fill="#fef08a" opacity="0.7"/>
                    <path d="M14 53L8 47M50 53L56 47M22 50L18 42M42 50L46 42" stroke="#f97316" stroke-width="2.2" stroke-linecap="round"/>
                </g>
                <!-- 4★ Dragon Thrust Piercing Lance FX -->
                <g class="dragon-thrust-fx" opacity="0">
                    <polygon points="34,28 70,35 34,42 44,35" fill="url(#dgSlash)"/>
                    <line x1="32" y1="35" x2="68" y2="35" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
                    <path d="M8 29H22M4 39H20" stroke="#fef08a" stroke-width="2" stroke-linecap="round"/>
                </g>
                <!-- 4★ Dragon War-Dance Swirling Martial Ribbon FX -->
                <g class="dragon-dance-fx" opacity="0">
                    <path d="M8 38C12 18 52 14 58 34C54 50 18 54 10 40" stroke="#facc15" stroke-width="3.2" stroke-linecap="round" fill="none"/>
                    <path d="M14 26C26 14 48 16 54 30" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round" fill="none"/>
                    <circle cx="56" cy="24" r="2.2" fill="#fef08a"/><circle cx="10" cy="40" r="2" fill="#fde047"/>
                </g>
            </svg>`;
        },
        renderGoal() {
            return `
            <svg class="tile-svg dragon-orb-svg" viewBox="0 0 64 64" fill="none">
                <defs>
                    <radialGradient id="dgOrbGrad" cx="34%" cy="28%" r="70%">
                        <stop offset="0%" stop-color="#ecfdf5"/>
                        <stop offset="28%" stop-color="#6ee7b7"/>
                        <stop offset="68%" stop-color="#059669"/>
                        <stop offset="100%" stop-color="#064e3b"/>
                    </radialGradient>
                    <radialGradient id="dgOrbGlow">
                        <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95"/>
                        <stop offset="55%" stop-color="#34d399" stop-opacity="0.5"/>
                        <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
                    </radialGradient>
                    <linearGradient id="dgPedestal" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stop-color="#92400e"/>
                        <stop offset="50%" stop-color="#facc15"/>
                        <stop offset="100%" stop-color="#92400e"/>
                    </linearGradient>
                    <linearGradient id="dgSheen" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
                        <stop offset="45%" stop-color="#fef9c3" stop-opacity="0.92"/>
                        <stop offset="55%" stop-color="#ffffff" stop-opacity="0.95"/>
                        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
                    </linearGradient>
                    <clipPath id="dgOrbClip">
                        <circle cx="32" cy="27" r="15.5"/>
                    </clipPath>
                </defs>
                <!-- Radiant glow burst layer (triggered randomly) -->
                <g class="orb-radiance" opacity="0">
                    <circle cx="32" cy="27" r="26" fill="url(#dgOrbGlow)"/>
                    <path d="M32 3L33.5 8.5L39 10L33.5 11.5L32 17L30.5 11.5L25 10L30.5 8.5Z" fill="#fef08a"/>
                    <path d="M10 22L11.2 25.8L15 27L11.2 28.2L10 32L8.8 28.2L5 27L8.8 25.8Z" fill="#a7f3d0"/>
                    <path d="M54 22L55.2 25.8L59 27L55.2 28.2L54 32L52.8 28.2L49 27L52.8 25.8Z" fill="#fef08a"/>
                </g>
                <!-- Golden lotus pedestal -->
                <ellipse cx="32" cy="54" rx="18" ry="4.5" fill="#78350f" opacity="0.32"/>
                <path d="M18 52L22 43H42L46 52Z" fill="url(#dgPedestal)" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/>
                <path d="M16 42Q24 47 32 43Q40 47 48 42Q42 38 32 40Q22 38 16 42Z" fill="#facc15" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round"/>
                <!-- Crystal Jade Dragon Orb -->
                <g class="orb-sphere">
                    <circle cx="32" cy="27" r="16" fill="url(#dgOrbGrad)" stroke="#065f46" stroke-width="2.2"/>
                    <!-- Inner mystical golden dragon swirl -->
                    <path d="M24 31C23 23 31 19 37 22C41 24 40 31 34 32C29 33 28 28 32 26" stroke="#fef08a" stroke-width="2" stroke-linecap="round" opacity="0.72" fill="none"/>
                    <circle cx="36" cy="22" r="1.4" fill="#fef9c3" opacity="0.9"/>
                    <!-- Glass specular crescent -->
                    <path d="M22 21C23.5 16.5 28 14 33 14.5" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.82"/>
                    <circle cx="21.5" cy="25.5" r="1.4" fill="#ffffff" opacity="0.75"/>
                    <!-- Sweeping light sheen clipped strictly inside the orb -->
                    <g clip-path="url(#dgOrbClip)">
                        <rect class="orb-sheen" x="-20" y="6" width="18" height="44" transform="rotate(24 32 27)" fill="url(#dgSheen)" opacity="0"/>
                    </g>
                </g>
            </svg>`;
        },
        renderObstacle(variant = 0) {
            const v = variant % 5;
            if (v === 0) {
                // Variant 0: Solid Pillar + Fierce Golden Dragon (head turns every ~3s & blinks)
                return `
                <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                    <defs>
                        <linearGradient id="obsDgPillar" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stop-color="#7f1d1d"/>
                            <stop offset="50%" stop-color="#dc2626"/>
                            <stop offset="100%" stop-color="#7f1d1d"/>
                        </linearGradient>
                        <linearGradient id="obsDgGold" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="#fef08a"/>
                            <stop offset="55%" stop-color="#facc15"/>
                            <stop offset="100%" stop-color="#b45309"/>
                        </linearGradient>
                    </defs>
                    <!-- Stone base & crimson temple pillar -->
                    <rect x="14" y="51" width="36" height="7" rx="3" fill="#d6d3d1" stroke="#57534e" stroke-width="2"/>
                    <rect x="23" y="16" width="18" height="36" rx="3" fill="url(#obsDgPillar)" stroke="#450a0a" stroke-width="2.2"/>
                    <rect x="18" y="12" width="28" height="6" rx="2.5" fill="url(#obsDgGold)" stroke="#78350f" stroke-width="1.8"/>
                    <!-- Coiled Golden Dragon (body breathes/flexes organically with head) -->
                    <g class="obs-dragon-living">
                        <path d="M16 47C12 41 24 37 44 37C52 37 52 29 41 28C22 27 14 23 22 15" stroke="#78350f" stroke-width="9.5" stroke-linecap="round" fill="none"/>
                        <path d="M16 47C12 41 24 37 44 37C52 37 52 29 41 28C22 27 14 23 22 15" stroke="url(#obsDgGold)" stroke-width="6.2" stroke-linecap="round" fill="none"/>
                        <path d="M18 41L14 38M46 33L52 31M26 24L22 20" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/>
                        <!-- Fierce Dragon Head connected to neck -->
                        <g class="obs-dragon-head">
                            <path d="M18 14L28 7L42 10L48 16L40 20L24 20Z" fill="url(#obsDgGold)" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/>
                            <path d="M24 9L19 2M30 8L28 1" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round"/>
                            <path d="M44 17C50 18 53 21 56 18" stroke="#facc15" stroke-width="1.8" stroke-linecap="round"/>
                            <g class="obs-dragon-eye">
                                <circle cx="35" cy="13.5" r="2.3" fill="#10b981" stroke="#064e3b" stroke-width="1"/>
                                <path d="M32 10.8L38.2 12.2" stroke="#78350f" stroke-width="1.7" stroke-linecap="round"/>
                            </g>
                            <polygon points="43,17 45,21 41,19" fill="#ffffff"/>
                        </g>
                    </g>
                    <path d="M10 53Q14 48 20 51Q24 47 29 52H10Z" fill="#fef3c7" opacity="0.9"/>
                </svg>`;
            }
            if (v === 1) {
                // Variant 1: Solid Chinese Cliff Valley & Pavilion + Drifting Clouds
                return `
                <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                    <defs>
                        <linearGradient id="obsCliff" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="#92400e"/>
                            <stop offset="45%" stop-color="#57534e"/>
                            <stop offset="100%" stop-color="#292524"/>
                        </linearGradient>
                        <linearGradient id="obsCliff2" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="#b45309"/>
                            <stop offset="55%" stop-color="#44403c"/>
                            <stop offset="100%" stop-color="#1c1917"/>
                        </linearGradient>
                    </defs>
                    <path d="M4 57L14 24L22 32L32 14L44 30L52 22L60 57Z" fill="url(#obsCliff)" stroke="#1c1917" stroke-width="2.2" stroke-linejoin="round"/>
                    <path d="M16 57L26 28L35 38L46 26L56 57Z" fill="url(#obsCliff2)" stroke="#1c1917" stroke-width="2" stroke-linejoin="round"/>
                    <path d="M32 14L27 28M14 24L11 36M52 22L48 34" stroke="#facc15" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
                    <rect x="26" y="13" width="12" height="7" fill="#991b1b" stroke="#450a0a" stroke-width="1.5"/>
                    <path d="M21 13Q32 8 43 13L38 9H26Z" fill="#dc2626" stroke="#facc15" stroke-width="1.6" stroke-linejoin="round"/>
                    <path d="M32 5L35 9H29Z" fill="#facc15"/>
                    <path d="M13 38C10 34 8 34 6 36" stroke="#451a03" stroke-width="2" stroke-linecap="round"/>
                    <ellipse cx="9" cy="33" rx="6" ry="3.5" fill="#15803d" stroke="#052e16" stroke-width="1.4"/>
                    <!-- Drifting golden clouds passing across the valley -->
                    <g class="obs-cloud-1">
                        <path d="M8 24Q11 20 16 21Q19 18 24 21Q27 23 24 26H10Q6 26 8 24Z" fill="#fef3c7" opacity="0.88"/>
                    </g>
                    <g class="obs-cloud-2">
                        <path d="M36 42Q40 38 46 39Q50 36 55 40Q58 43 54 45H38Q34 45 36 42Z" fill="#fde68a" opacity="0.82"/>
                    </g>
                    <path d="M6 54Q14 48 24 51Q32 46 42 51Q50 47 58 54V58H6Z" fill="#fef3c7" opacity="0.85"/>
                </svg>`;
            }
            if (v === 2) {
                // Variant 2: Solid Bronze Dragon Brazier + Random Sway / Flare Flames
                return `
                <svg class="tile-svg obs-brazier-svg fx-sway" viewBox="0 0 64 64" fill="none">
                    <defs>
                        <linearGradient id="obsFlame" x1="0" y1="1" x2="0" y2="0">
                            <stop offset="0%" stop-color="#dc2626"/>
                            <stop offset="55%" stop-color="#f97316"/>
                            <stop offset="100%" stop-color="#fef08a"/>
                        </linearGradient>
                        <linearGradient id="obsBronze" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stop-color="#78350f"/>
                            <stop offset="50%" stop-color="#d97706"/>
                            <stop offset="100%" stop-color="#78350f"/>
                        </linearGradient>
                    </defs>
                    <g class="obs-brazier-flame">
                        <path d="M18 32C16 21 24 16 26 9C29 14 31 11 33 5C37 12 42 15 41 22C45 19 48 24 46 32Z" fill="url(#obsFlame)" stroke="#991b1b" stroke-width="1.8" stroke-linejoin="round"/>
                        <path d="M25 32C25 24 29 21 32 15C35 21 39 24 39 32Z" fill="#fef08a"/>
                        <circle cx="19" cy="14" r="1.8" fill="#fef08a"/><circle cx="46" cy="12" r="2" fill="#fde047"/>
                    </g>
                    <path d="M14 31H50L45 47H19L14 31Z" fill="url(#obsBronze)" stroke="#451a03" stroke-width="2.2" stroke-linejoin="round"/>
                    <rect x="12" y="28" width="40" height="5" rx="2" fill="#facc15" stroke="#78350f" stroke-width="1.8"/>
                    <circle cx="13" cy="39" r="4" stroke="#facc15" stroke-width="2.4"/>
                    <circle cx="51" cy="39" r="4" stroke="#facc15" stroke-width="2.4"/>
                    <circle cx="32" cy="39" r="4" fill="#10b981" stroke="#064e3b" stroke-width="1.6"/>
                    <path d="M20 47H44L49 57H15L20 47Z" fill="#78716c" stroke="#292524" stroke-width="2.2" stroke-linejoin="round"/>
                </svg>`;
            }
            if (v === 3) {
                // Variant 3: Imperial Chinese Palace Archway (ซุ้มประตูวังหลวง + โคมแดงแกว่ง)
                return `
                <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                    <!-- Stone pillar bases -->
                    <rect x="10" y="51" width="12" height="7" rx="2" fill="#d6d3d1" stroke="#57534e" stroke-width="1.8"/>
                    <rect x="42" y="51" width="12" height="7" rx="2" fill="#d6d3d1" stroke="#57534e" stroke-width="1.8"/>
                    <!-- Twin crimson pillars -->
                    <rect x="13" y="21" width="6" height="31" fill="#b91c1c" stroke="#450a0a" stroke-width="1.8"/>
                    <rect x="45" y="21" width="6" height="31" fill="#b91c1c" stroke="#450a0a" stroke-width="1.8"/>
                    <!-- Upper beam & golden imperial plaque -->
                    <rect x="11" y="22" width="42" height="6" rx="2" fill="#dc2626" stroke="#78350f" stroke-width="1.8"/>
                    <rect x="24" y="19" width="16" height="10" rx="2" fill="#7f1d1d" stroke="#facc15" stroke-width="2"/>
                    <path d="M28 24H36" stroke="#fef08a" stroke-width="2" stroke-linecap="round"/>
                    <!-- Double-tiered curved palace eaves -->
                    <path d="M4 22Q32 14 60 22L53 16H11Z" fill="#991b1b" stroke="#facc15" stroke-width="2" stroke-linejoin="round"/>
                    <path d="M12 15Q32 7 52 15L44 10H20Z" fill="#b91c1c" stroke="#facc15" stroke-width="1.8" stroke-linejoin="round"/>
                    <circle cx="32" cy="8" r="2.6" fill="#fde047" stroke="#92400e" stroke-width="1.2"/>
                    <!-- Twin gently swaying red lanterns -->
                    <g class="obs-lantern-l">
                        <line x1="22" y1="28" x2="22" y2="33" stroke="#facc15" stroke-width="1.6"/>
                        <ellipse cx="22" cy="38" rx="4.5" ry="5.5" fill="#ef4444" stroke="#facc15" stroke-width="1.4"/>
                        <line x1="22" y1="43.5" x2="22" y2="47" stroke="#facc15" stroke-width="1.6"/>
                    </g>
                    <g class="obs-lantern-r">
                        <line x1="42" y1="28" x2="42" y2="33" stroke="#facc15" stroke-width="1.6"/>
                        <ellipse cx="42" cy="38" rx="4.5" ry="5.5" fill="#ef4444" stroke="#facc15" stroke-width="1.4"/>
                        <line x1="42" y1="43.5" x2="42" y2="47" stroke="#facc15" stroke-width="1.6"/>
                    </g>
                </svg>`;
            }
            // Variant 4: Dragon Sword Embedded in Ancient Jade Boulder (แท่นกระบี่มังกรปักศิลา)
            return `
            <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                <defs>
                    <linearGradient id="obsSwordBlade" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stop-color="#cbd5e1"/>
                        <stop offset="50%" stop-color="#ffffff"/>
                        <stop offset="100%" stop-color="#94a3b8"/>
                    </linearGradient>
                    <linearGradient id="obsRock" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#78716c"/>
                        <stop offset="100%" stop-color="#292524"/>
                    </linearGradient>
                </defs>
                <!-- Rising golden-emerald sword aura wisps -->
                <g class="obs-sword-aura">
                    <path d="M22 36C20 26 24 18 22 10" stroke="#fef08a" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
                    <path d="M42 36C44 26 40 18 42 10" stroke="#34d399" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
                    <circle cx="24" cy="14" r="2" fill="#fde047"/><circle cx="40" cy="18" r="1.8" fill="#6ee7b7"/>
                </g>
                <!-- Imperial Dragon Broadsword -->
                <path d="M28 21H36L35 44H29Z" fill="url(#obsSwordBlade)" stroke="#334155" stroke-width="1.8"/>
                <line x1="32" y1="22" x2="32" y2="43" stroke="#facc15" stroke-width="1.4"/>
                <!-- Dragon crossguard, crimson grip & jade pommel -->
                <path d="M20 20Q32 16 44 20L40 24H24Z" fill="#facc15" stroke="#78350f" stroke-width="1.8" stroke-linejoin="round"/>
                <rect x="29.5" y="10" width="5" height="9" rx="1.5" fill="#b91c1c" stroke="#450a0a" stroke-width="1.5"/>
                <circle cx="32" cy="8.5" r="3.5" fill="#facc15" stroke="#78350f" stroke-width="1.6"/>
                <circle cx="32" cy="8.5" r="1.7" fill="#10b981"/>
                <!-- Carved ancient boulder with glowing jade cracks -->
                <path d="M10 57L15 41L25 37H39L49 42L54 57Z" fill="url(#obsRock)" stroke="#1c1917" stroke-width="2.2" stroke-linejoin="round"/>
                <path d="M22 44L28 49L26 55M42 45L37 50L40 55" stroke="#34d399" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
            </svg>`;
        }
    },
    {
        id: "captain-jack",
        name: "กัปตันแจ็ค",
        role: "โจรสลัดระดับตำนาน",
        stars: 5,
        themeName: "โลกทะเลและใต้ท้องทะเล",
        themeClass: "theme-pirate",
        goalLabel: "หีบสมบัติทองคำ",
        accent: "#0284c7",
        renderAvatar(state = "idle") {
            const eyes = faceEyes(state, { y: 30.5, lx: 26, rx: 38, color: "#1c1917" });
            const mouth = faceMouth(state, { y: 36.5, color: "#451a03" });
            return `
            <svg class="char-svg char-rare-5 char-pirate" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <radialGradient id="pirateAura">
                        <stop offset="0%" stop-color="#fef08a"/>
                        <stop offset="52%" stop-color="#38bdf8" stop-opacity="0.4"/>
                        <stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>
                    </radialGradient>
                    <linearGradient id="cjHat" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#78350f"/>
                        <stop offset="55%" stop-color="#451a03"/>
                        <stop offset="100%" stop-color="#1c1917"/>
                    </linearGradient>
                    <linearGradient id="cjCoat" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#1d4ed8"/>
                        <stop offset="60%" stop-color="#1e3a8a"/>
                        <stop offset="100%" stop-color="#0f172a"/>
                    </linearGradient>
                    <linearGradient id="cjGold" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#fef08a"/>
                        <stop offset="100%" stop-color="#ca8a04"/>
                    </linearGradient>
                    <linearGradient id="cjWave" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#e0f2fe"/>
                        <stop offset="45%" stop-color="#38bdf8"/>
                        <stop offset="100%" stop-color="#0284c7" stop-opacity="0.15"/>
                    </linearGradient>
                    <linearGradient id="cjBlade" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#ffffff"/>
                        <stop offset="45%" stop-color="#e0f2fe"/>
                        <stop offset="80%" stop-color="#7dd3fc"/>
                        <stop offset="100%" stop-color="#0369a1"/>
                    </linearGradient>
                </defs>
                <!-- 5★ Legendary Golden-Ocean Aura & Sparkles -->
                <circle class="char-aura" cx="32" cy="34" r="30" fill="url(#pirateAura)" opacity="0.68"/>
                <text x="6" y="16" font-size="9" fill="#fde047" opacity="0.9">✦</text>
                <text x="53" y="18" font-size="8" fill="#38bdf8" opacity="0.9">★</text>
                ${stateFx(state)}
                <g class="char-body">
                    <!-- Flowing pirate plume feather behind hat -->
                    <path class="char-bob-part" d="M44 12C50 4 59 5 61 12C55 12 50 14 46 17Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.4" stroke-linejoin="round"/>
                    <path class="char-bob-part" d="M47 13C52 9 57 9 59 12" stroke="#fde047" stroke-width="1.3" stroke-linecap="round"/>

                    <!-- Iconic dreadlocks with colorful pirate beads -->
                    <path class="char-bob-part" d="M18 26C14 33 13 40 12 46M21 28C18 35 17 42 16 47M46 26C50 33 51 40 52 46M43 28C46 35 47 42 48 47" stroke="#292524" stroke-width="3.8" stroke-linecap="round"/>
                    <circle cx="14" cy="38" r="2" fill="#facc15"/><circle cx="13" cy="43" r="1.8" fill="#38bdf8"/>
                    <circle cx="50" cy="38" r="2" fill="#ef4444"/><circle cx="51" cy="43" r="1.8" fill="#facc15"/>

                    <!-- Iconic Tricorne Pirate Hat with gold trim & emblem -->
                    <path d="M7 20C15 10 23 6 32 8C41 6 49 10 57 20C49 25 15 25 7 20Z" fill="url(#cjHat)" stroke="#1c1917" stroke-width="2.2" stroke-linejoin="round"/>
                    <path d="M12 19C21 15 43 15 52 19" stroke="url(#cjGold)" stroke-width="2.6" stroke-linecap="round"/>
                    <circle cx="32" cy="13.5" r="3.4" fill="url(#cjGold)" stroke="#78350f" stroke-width="1.4"/>
                    <circle cx="31" cy="13" r="0.8" fill="#451a03"/><circle cx="33" cy="13" r="0.8" fill="#451a03"/>

                    <!-- Crimson bandana + dangling coin charm -->
                    <path d="M18 21H46V26C38 24.5 26 24.5 18 26V21Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.5"/>
                    <circle cx="22" cy="25.5" r="2.2" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>

                    <!-- Charismatic face + dark kohl eyeliner + mustache & twin-braided goatee -->
                    <rect x="20" y="25" width="24" height="15.5" rx="7" fill="#fed7aa" stroke="#7c2d12" stroke-width="1.8"/>
                    <ellipse cx="26" cy="30.5" rx="4" ry="2.8" fill="#451a03" opacity="0.16"/>
                    <ellipse cx="38" cy="30.5" rx="4" ry="2.8" fill="#451a03" opacity="0.16"/>
                    ${eyes}
                    <!-- Fierce battle eyebrows shown during combat slash -->
                    <g class="cj-fierce-face" opacity="0">
                        <path d="M21.5 26.5L29.5 29.5M42.5 26.5L34.5 29.5" stroke="#1c1917" stroke-width="2.4" stroke-linecap="round"/>
                        <circle cx="26" cy="30.5" r="1.1" fill="#38bdf8"/>
                        <circle cx="38" cy="30.5" r="1.1" fill="#38bdf8"/>
                    </g>
                    <path d="M26 35.5C29 34 35 34 38 35.5" stroke="#292524" stroke-width="1.8" stroke-linecap="round"/>
                    ${mouth}
                    <path d="M29.5 39.5L28 45M34.5 39.5L36 45" stroke="#292524" stroke-width="2.2" stroke-linecap="round"/>
                    <circle cx="28" cy="45.2" r="1.4" fill="#facc15"/><circle cx="36" cy="45.2" r="1.4" fill="#facc15"/>

                    <!-- Tailored Captain's Coat with gold lapels & ruffled shirt -->
                    <path d="M16 41L32 39.5L48 41L51 57H13L16 41Z" fill="url(#cjCoat)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
                    <path d="M27 40.5H37L35 56H29L27 40.5Z" fill="#fef3c7"/>
                    <path d="M23 41L28 41L27 52L22 50Z" fill="url(#cjGold)" stroke="#92400e" stroke-width="1.2"/>
                    <path d="M41 41L36 41L37 52L42 50Z" fill="url(#cjGold)" stroke="#92400e" stroke-width="1.2"/>
                    <line x1="20" y1="41" x2="42" y2="54" stroke="#78350f" stroke-width="3"/>
                    <rect x="16" y="48" width="32" height="4.5" rx="1.5" fill="#dc2626"/>
                    <rect x="28.5" y="47" width="7" height="6.2" rx="1.5" fill="url(#cjGold)" stroke="#78350f" stroke-width="1.5"/>
                    <!-- Golden compass hanging on left hip -->
                    <circle cx="20" cy="53" r="3.4" fill="url(#cjGold)" stroke="#78350f" stroke-width="1.4"/>
                    <circle cx="20" cy="53" r="1.8" fill="#e0f2fe"/>
                    <path d="M20 51.5L21 54L19 53.5Z" fill="#ef4444"/>

                    <!-- Pirate boots -->
                    <rect class="char-leg-l" x="20" y="55" width="9" height="6.5" rx="2.5" fill="#451a03" stroke="#1c1917" stroke-width="1.8"/>
                    <rect class="char-leg-r" x="35" y="55" width="9" height="6.5" rx="2.5" fill="#451a03" stroke="#1c1917" stroke-width="1.8"/>

                    <!-- Legendary Large Pirate Cutlass Sword with Golden Basket Hilt -->
                    <g class="cj-sword">
                        <!-- Broad sweeping metallic blade -->
                        <path d="M47 41C55 32 62 21 67 9C66 19 61 31 53 43Z" fill="url(#cjBlade)" stroke="#0f172a" stroke-width="1.9" stroke-linejoin="round"/>
                        <!-- Gleaming razor edge highlight & aqua fuller groove -->
                        <path d="M51 39C58 30 63 20 66 11" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
                        <path d="M50 38C55 31 59 24 62 17" stroke="#0284c7" stroke-width="1.2" stroke-linecap="round" opacity="0.75"/>
                        <!-- Ornate golden basket-hilt guard -->
                        <path d="M43 38L56 46" stroke="url(#cjGold)" stroke-width="3.4" stroke-linecap="round"/>
                        <path d="M54 45C56 49 52 54 46 52" fill="none" stroke="url(#cjGold)" stroke-width="2.4" stroke-linecap="round"/>
                        <!-- Crimson wrapped grip & jeweled golden pommel -->
                        <path d="M49 44L45 50" stroke="#991b1b" stroke-width="3.6" stroke-linecap="round"/>
                        <circle cx="44.5" cy="51" r="2.7" fill="url(#cjGold)" stroke="#78350f" stroke-width="1.3"/>
                        <circle cx="44.5" cy="51" r="1.2" fill="#38bdf8"/>
                        <!-- Blade tip sparkle -->
                        <path d="M64 7L65 10L68 11L65 12L64 15L63 12L60 11L63 10Z" fill="#fef08a"/>
                    </g>
                </g>

                <!-- Leaping Sea Monsters (Demon Fish & Demon Octopus) -->
                <g class="cj-monster-fish" opacity="0">
                    <path d="M12 18L4 12V24Z" fill="#0f766e" stroke="#042f2e" stroke-width="1.4"/>
                    <ellipse cx="22" cy="18" rx="11" ry="6.5" fill="#14b8a6" stroke="#042f2e" stroke-width="1.6"/>
                    <path d="M17 11L21 7L24 12M25 22L28 19L30 22" stroke="#fef08a" stroke-width="1.6" stroke-linecap="round"/>
                    <circle cx="27" cy="16" r="2.2" fill="#ef4444"/>
                    <circle cx="27.6" cy="15.5" r="0.7" fill="#fef08a"/>
                </g>

                <g class="cj-monster-octo" opacity="0">
                    <ellipse cx="44" cy="16" rx="8.5" ry="7" fill="#9333ea" stroke="#3b0764" stroke-width="1.6"/>
                    <path d="M37 21C35 26 33 28 31 27M41 22C40 27 39 29 38 29M46 22C47 27 48 29 50 28M50 21C53 25 55 26 57 24" stroke="#7e22ce" stroke-width="2.4" stroke-linecap="round"/>
                    <circle cx="41" cy="16" r="2" fill="#fde047"/><circle cx="47" cy="16" r="2" fill="#fde047"/>
                    <circle cx="41" cy="16" r="0.9" fill="#991b1b"/><circle cx="47" cy="16" r="0.9" fill="#991b1b"/>
                </g>

                <g class="cj-monster-fish2" opacity="0">
                    <path d="M52 26L59 21V31Z" fill="#be123c" stroke="#4c0519" stroke-width="1.3"/>
                    <ellipse cx="44" cy="26" rx="9" ry="5" fill="#f43f5e" stroke="#4c0519" stroke-width="1.5"/>
                    <circle cx="39" cy="25" r="1.8" fill="#fef08a"/>
                    <circle cx="38.5" cy="25" r="0.7" fill="#1e293b"/>
                </g>

                <!-- Ocean-Wave Blue Sword Slash Arcs -->
                <g class="cj-wave-slash-1" opacity="0">
                    <path d="M16 14C34 4 56 12 62 34C53 19 36 14 20 21Z" fill="url(#cjWave)"/>
                    <path d="M22 15C38 8 53 15 58 30" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
                    <circle cx="54" cy="12" r="2" fill="#e0f2fe"/><circle cx="60" cy="21" r="1.6" fill="#7dd3fc"/>
                </g>
                <g class="cj-wave-slash-2" opacity="0">
                    <path d="M56 10C38 2 14 14 6 36C17 20 34 15 52 19Z" fill="url(#cjWave)"/>
                    <path d="M50 12C34 7 18 15 11 30" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
                    <circle cx="14" cy="14" r="2" fill="#e0f2fe"/><circle cx="8" cy="24" r="1.6" fill="#7dd3fc"/>
                </g>

                <!-- Raised hand holding gleaming Gold Coin (admire & pocket) -->
                <g class="cj-gold-coin" opacity="0">
                    <!-- Captain sleeve & hand gripping coin -->
                    <path d="M13 46L17 37L23 39L19 48Z" fill="url(#cjCoat)" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round"/>
                    <rect x="15.5" y="37" width="6.5" height="2.6" rx="1" transform="rotate(20 18 38)" fill="url(#cjGold)"/>
                    <circle cx="20.5" cy="35.5" r="3.4" fill="#fed7aa" stroke="#7c2d12" stroke-width="1.5"/>
                    <!-- Gleaming gold coin held above fingers -->
                    <g class="cj-coin-disc">
                        <circle cx="22" cy="29.5" r="5.2" fill="url(#cjGold)" stroke="#78350f" stroke-width="1.6"/>
                        <circle cx="22" cy="29.5" r="2.7" fill="none" stroke="#fef9c3" stroke-width="1.2"/>
                        <path d="M22 21.5V23.5M22 35.5V37.5M14 29.5H16M28 29.5H30" stroke="#fef08a" stroke-width="1.6" stroke-linecap="round"/>
                    </g>
                </g>

                <!-- 5★ Captain Jack Walk Move: Scattering Gold Coins Burst FX -->
                <g class="cj-walk-coins" opacity="0">
                    <circle cx="10" cy="22" r="4" fill="url(#cjGold)" stroke="#78350f" stroke-width="1.3"/>
                    <circle cx="55" cy="18" r="4.2" fill="url(#cjGold)" stroke="#78350f" stroke-width="1.3"/>
                    <circle cx="6" cy="40" r="3.4" fill="#fde047" stroke="#92400e" stroke-width="1.2"/>
                    <circle cx="58" cy="36" r="3.6" fill="#fef08a" stroke="#92400e" stroke-width="1.2"/>
                    <circle cx="32" cy="8" r="3.8" fill="url(#cjGold)" stroke="#78350f" stroke-width="1.2"/>
                    <path d="M16 14L17 11L18 14L21 15L18 16L17 19L16 16L13 15Z" fill="#fef9c3"/>
                    <path d="M48 10L49 7L50 10L53 11L50 12L49 15L48 12L45 11Z" fill="#ffffff"/>
                </g>

                <!-- 5★ Captain Jack Walk Move: Stylish Pirate Aerial Leap Trail FX -->
                <g class="cj-walk-leap-fx" opacity="0">
                    <path d="M8 50Q32 62 56 46" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" fill="none"/>
                    <path d="M14 54Q32 62 50 51" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round" fill="none"/>
                    <path d="M11 16L12.3 12.5L13.6 16L17 17.3L13.6 18.6L12.3 22L11 18.6L7.5 17.3Z" fill="#fef08a"/>
                    <path d="M52 14L53.2 11L54.4 14L57.5 15.2L54.4 16.4L53.2 19.5L52 16.4L49 15.2Z" fill="#e0f2fe"/>
                </g>
            </svg>`;
        },
        renderGoal() {
            return `
            <svg class="tile-svg pirate-chest-svg" viewBox="0 0 64 64" fill="none">
                <defs>
                    <linearGradient id="pcWoodFront" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#9a3412"/>
                        <stop offset="48%" stop-color="#7c2d12"/>
                        <stop offset="100%" stop-color="#431407"/>
                    </linearGradient>
                    <linearGradient id="pcWoodSide" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#6b210b"/>
                        <stop offset="100%" stop-color="#2c0b04"/>
                    </linearGradient>
                    <linearGradient id="pcLidTop" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#ea580c"/>
                        <stop offset="28%" stop-color="#9a3412"/>
                        <stop offset="72%" stop-color="#7c2d12"/>
                        <stop offset="100%" stop-color="#431407"/>
                    </linearGradient>
                    <linearGradient id="pcLidInside" x1="0" y1="1" x2="0" y2="0">
                        <stop offset="0%" stop-color="#78350f"/>
                        <stop offset="45%" stop-color="#451a03"/>
                        <stop offset="100%" stop-color="#1c0a02"/>
                    </linearGradient>
                    <linearGradient id="pcGold" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#fefce8"/>
                        <stop offset="30%" stop-color="#fde047"/>
                        <stop offset="68%" stop-color="#eab308"/>
                        <stop offset="100%" stop-color="#92400e"/>
                    </linearGradient>
                    <linearGradient id="pcGoldDark" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#facc15"/>
                        <stop offset="100%" stop-color="#78350f"/>
                    </linearGradient>
                    <linearGradient id="pcBeamGrad" x1="34" y1="36" x2="34" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.95"/>
                        <stop offset="50%" stop-color="#fde047" stop-opacity="0.5"/>
                        <stop offset="100%" stop-color="#fef08a" stop-opacity="0"/>
                    </linearGradient>
                    <radialGradient id="pcInnerGlow" cx="50%" cy="60%" r="55%">
                        <stop offset="0%" stop-color="#ffffff"/>
                        <stop offset="35%" stop-color="#fef08a" stop-opacity="0.9"/>
                        <stop offset="75%" stop-color="#f59e0b" stop-opacity="0.45"/>
                        <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
                    </radialGradient>
                </defs>

                <!-- 3D Ground shadow + scattered gleaming gold coins around chest base -->
                <ellipse cx="33" cy="56.5" rx="25" ry="5.5" fill="#082f49" opacity="0.4"/>
                <ellipse cx="47" cy="55.5" rx="3.8" ry="1.8" fill="#facc15" stroke="#78350f" stroke-width="0.9"/>
                <ellipse cx="52.5" cy="53.8" rx="3.2" ry="1.5" fill="#fde047" stroke="#78350f" stroke-width="0.9"/>
                <ellipse cx="41.5" cy="56.8" rx="3.5" ry="1.6" fill="#fef08a" stroke="#92400e" stroke-width="0.9"/>
                <ellipse cx="26" cy="57.2" rx="3.4" ry="1.5" fill="#facc15" stroke="#78350f" stroke-width="0.9"/>

                <!-- OPEN LID (hinged firmly along back edge (8,31)->(43,25), sits behind treasure when open) -->
                <g transform="translate(8, 31) rotate(-10)">
                    <g class="chest-lid-open-anim">
                        <g transform="rotate(10) translate(-8, -31)">
                            <!-- Outer arched mahogany dome tilted back -->
                            <path d="M8 31C2 22 2 11 9 8.5L42 3.5C47.5 3.5 50.5 9 50 14.5L43 25Z" fill="url(#pcLidTop)" stroke="#2c0b04" stroke-width="2" stroke-linejoin="round"/>
                            <!-- Ornate gold-studded top ridge -->
                            <path d="M9 8.5L42 3.5" stroke="url(#pcGold)" stroke-width="2.4" stroke-linecap="round"/>
                            <!-- Dark recessed wooden underside of open lid with golden bounce-light & curved ribs -->
                            <path d="M8 31L16 16L50 11L43 25Z" fill="url(#pcLidInside)" stroke="#2c0b04" stroke-width="1.8" stroke-linejoin="round"/>
                            <path d="M12 24.5L46.5 19" stroke="#92400e" stroke-width="1.3" opacity="0.65"/>
                            <path d="M26 28L33 13.5" stroke="#78350f" stroke-width="2" opacity="0.8"/>
                            <!-- Left 3D arched end cap of open lid -->
                            <path d="M8 31C2 23 2 11.5 9 8.5C13.5 7.5 16.5 11 16 16Z" fill="url(#pcWoodSide)" stroke="#2c0b04" stroke-width="2" stroke-linejoin="round"/>
                            <!-- Heavy forged gold corner bands & front rim of open lid -->
                            <path d="M9 8.5C13.5 7.5 16.5 11 16 16L8 31" stroke="url(#pcGold)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                            <path d="M16 16L50 11" stroke="url(#pcGold)" stroke-width="2.8" stroke-linecap="round"/>
                            <path d="M42 3.5C47.5 3.5 50.5 9 50 14.5" stroke="url(#pcGold)" stroke-width="2.8" stroke-linecap="round" fill="none"/>
                            <!-- Ruby clasp medallion on open lid lip -->
                            <circle cx="33" cy="13.5" r="2.7" fill="url(#pcGold)" stroke="#78350f" stroke-width="1.1"/>
                            <circle cx="33" cy="13.5" r="1.2" fill="#e11d48"/>
                        </g>
                    </g>
                </g>

                <!-- Inner dark 3D chest cavity -->
                <path d="M8 31L43 25L56 32L21 38Z" fill="#1c0a02" stroke="#2c0b04" stroke-width="1.8" stroke-linejoin="round"/>

                <!-- Overflowing Legendary Treasure Mound (coins, royal crown, gems, pearls) -->
                <g class="chest-treasure">
                    <!-- Golden Crown peeking from the center-back -->
                    <path d="M29 27L30.5 21.5L33.5 24.5L36.5 20.5L39 24.5L42 21.8L41.5 27.5Z" fill="url(#pcGold)" stroke="#78350f" stroke-width="1.1" stroke-linejoin="round"/>
                    <circle cx="36.5" cy="24.5" r="1.1" fill="#e11d48"/>
                    <!-- Stacked gleaming gold coins -->
                    <ellipse cx="19.5" cy="30" rx="4.5" ry="2.4" fill="#eab308" stroke="#78350f" stroke-width="0.9"/>
                    <ellipse cx="27.5" cy="28" rx="5.2" ry="2.8" fill="#facc15" stroke="#78350f" stroke-width="0.9"/>
                    <ellipse cx="36.5" cy="28.2" rx="5" ry="2.7" fill="#fde047" stroke="#92400e" stroke-width="0.9"/>
                    <ellipse cx="45.5" cy="29.5" rx="4.6" ry="2.5" fill="#facc15" stroke="#78350f" stroke-width="0.9"/>
                    <ellipse cx="16.5" cy="33" rx="4.2" ry="2.2" fill="#fde047" stroke="#78350f" stroke-width="0.9"/>
                    <ellipse cx="25" cy="32.5" rx="5" ry="2.6" fill="#fef08a" stroke="#92400e" stroke-width="0.9"/>
                    <ellipse cx="34" cy="31.8" rx="5" ry="2.6" fill="#fde047" stroke="#92400e" stroke-width="0.9"/>
                    <ellipse cx="43.5" cy="32.2" rx="4.6" ry="2.4" fill="#fef08a" stroke="#92400e" stroke-width="0.9"/>
                    <ellipse cx="50" cy="32" rx="3.4" ry="1.9" fill="#facc15" stroke="#78350f" stroke-width="0.9"/>
                    <!-- Faceted Royal Gems: Ruby, Emerald, Sapphire, Amethyst -->
                    <polygon points="23.5,27 26.8,29.8 23.5,32.6 20.2,29.8" fill="#e11d48" stroke="#881337" stroke-width="1"/>
                    <polygon points="23.5,28 25.1,29.6 23.5,30.6 21.9,29.6" fill="#fda4af"/>
                    <polygon points="32,26.2 35,28.8 32,31.4 29,28.8" fill="#10b981" stroke="#064e3b" stroke-width="1"/>
                    <polygon points="32,27.1 33.4,28.6 32,29.6 30.6,28.6" fill="#a7f3d0"/>
                    <polygon points="41.5,27 44.5,29.6 41.5,32.2 38.5,29.6" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="1"/>
                    <polygon points="41.5,27.9 42.9,29.4 41.5,30.4 40.1,29.4" fill="#e0f2fe"/>
                    <circle cx="47.5" cy="31.2" r="2.2" fill="#a855f7" stroke="#581c87" stroke-width="0.9"/>
                    <circle cx="46.9" cy="30.6" r="0.7" fill="#f3e8ff"/>
                </g>

                <!-- Radiant golden god-rays & diamond sparkles bursting out when opened -->
                <g class="chest-beams">
                    <polygon points="14,34 6,1 61,2 53,32 21,38" fill="url(#pcBeamGrad)"/>
                    <polygon points="22,35 20,2 49,3 45,33" fill="url(#pcBeamGrad)" opacity="0.85"/>
                    <ellipse cx="34" cy="31" rx="19" ry="8.5" fill="url(#pcInnerGlow)"/>
                    <g class="chest-sparkles">
                        <path d="M21 13L22.3 9.5L23.6 13L27.1 14.3L23.6 15.6L22.3 19.1L21 15.6L17.5 14.3Z" fill="#fef9c3"/>
                        <path d="M36 6L37.8 1.5L39.6 6L44.1 7.8L39.6 9.6L37.8 14.1L36 9.6L31.5 7.8Z" fill="#ffffff"/>
                        <path d="M50 14L51.3 10.5L52.6 14L56.1 15.3L52.6 16.6L51.3 20.1L50 16.6L46.5 15.3Z" fill="#fde047"/>
                        <circle cx="29" cy="19.5" r="1.5" fill="#ffffff"/>
                        <circle cx="44" cy="19" r="1.5" fill="#fef08a"/>
                    </g>
                </g>

                <!-- 3D Forged-Gold & Mahogany Chest Base -->
                <g class="chest-base">
                    <!-- Left 3D shaded side wall -->
                    <path d="M8 31L21 38L21.5 55.5L9.5 48.5Z" fill="url(#pcWoodSide)" stroke="#2c0b04" stroke-width="2" stroke-linejoin="round"/>
                    <line x1="8.6" y1="37" x2="21.2" y2="44.2" stroke="#1c0a02" stroke-width="1.3" opacity="0.75"/>
                    <line x1="9.1" y1="43" x2="21.4" y2="50" stroke="#1c0a02" stroke-width="1.3" opacity="0.75"/>
                    <!-- Left brass carry ring -->
                    <ellipse cx="14.5" cy="43" rx="2.3" ry="3" stroke="url(#pcGold)" stroke-width="1.6" fill="none"/>

                    <!-- Wide front mahogany wall -->
                    <path d="M21 38L56 32L54.8 49.5L21.5 55.5Z" fill="url(#pcWoodFront)" stroke="#2c0b04" stroke-width="2" stroke-linejoin="round"/>
                    <line x1="21.2" y1="44.2" x2="55.5" y2="38.2" stroke="#2c0b04" stroke-width="1.3" opacity="0.7"/>
                    <line x1="21.4" y1="50" x2="55.1" y2="44" stroke="#2c0b04" stroke-width="1.3" opacity="0.7"/>

                    <!-- Heavy Forged Gold Corner Armor Brackets & Base Trim -->
                    <path d="M18 36.4L24 37.5L24.3 55L18.5 53.8Z" fill="url(#pcGold)" stroke="#78350f" stroke-width="1.3" stroke-linejoin="round"/>
                    <path d="M51.5 32.7L56 32L54.8 49.5L50.5 50.2Z" fill="url(#pcGold)" stroke="#78350f" stroke-width="1.3" stroke-linejoin="round"/>
                    <path d="M9.5 48.5L21.5 55.5L54.8 49.5" stroke="url(#pcGoldDark)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M8 31L21 38L56 32" stroke="url(#pcGold)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                    <!-- Studded gold rivets -->
                    <circle cx="21.2" cy="41.5" r="1.2" fill="#78350f"/><circle cx="21.4" cy="51.2" r="1.2" fill="#78350f"/>
                    <circle cx="53.3" cy="36.5" r="1.2" fill="#78350f"/><circle cx="52.6" cy="46.2" r="1.2" fill="#78350f"/>

                    <!-- Ornate Pirate Skull-Crest Lock Shield & Pull Ring -->
                    <path d="M34.5 35.2L43.5 33.7L43.2 43.2C43.1 45.4 41 47 38.8 47.4C36.6 47.7 34.5 46.5 34.5 44.3Z" fill="url(#pcGold)" stroke="#78350f" stroke-width="1.5" stroke-linejoin="round"/>
                    <!-- Mini pirate skull emblem on lock -->
                    <circle cx="38.9" cy="39.5" r="2.6" fill="#fefce8" stroke="#78350f" stroke-width="0.9"/>
                    <circle cx="38" cy="39.2" r="0.65" fill="#451a03"/><circle cx="39.8" cy="39.2" r="0.65" fill="#451a03"/>
                    <path d="M38 41.2H39.8" stroke="#451a03" stroke-width="0.9" stroke-linecap="round"/>
                    <!-- Heavy golden pull ring -->
                    <ellipse cx="38.9" cy="45.2" rx="3.6" ry="2.7" stroke="url(#pcGold)" stroke-width="1.9" fill="none"/>

                    <!-- Dangling Royal Ruby & Emerald Gold-Chain Pendants spilling over front edge -->
                    <g class="chest-drape-chains">
                        <path d="M29 36.8V48.5" stroke="#fde047" stroke-width="1.7" stroke-dasharray="1.6 1.2" stroke-linecap="round"/>
                        <circle cx="29" cy="43" r="2.6" fill="url(#pcGold)" stroke="#78350f" stroke-width="0.9"/>
                        <circle cx="29" cy="43" r="1.4" fill="#e11d48"/>
                        <path d="M48.5 33.5V45.5" stroke="#fde047" stroke-width="1.6" stroke-dasharray="1.6 1.2" stroke-linecap="round"/>
                        <circle cx="48.5" cy="39.8" r="2.4" fill="url(#pcGold)" stroke="#78350f" stroke-width="0.9"/>
                        <circle cx="48.5" cy="39.8" r="1.3" fill="#10b981"/>
                    </g>
                </g>

                <!-- CLOSED LID (hinged along the exact same back edge (8,31)->(43,25), covers treasure when closed) -->
                <g transform="translate(8, 31) rotate(-10)">
                    <g class="chest-lid-closed-anim">
                        <g transform="rotate(10) translate(-8, -31)">
                            <!-- Main curved 3D mahogany barrel-vault roof -->
                            <path d="M8 31C8 20.5 12.5 16 19 15L47 10.5C53 10.2 56 20.5 56 32L21 38Z" fill="url(#pcLidTop)" stroke="#2c0b04" stroke-width="2" stroke-linejoin="round"/>
                            <!-- Left 3D arched end cap (shaded for depth) -->
                            <path d="M8 31C8 20.5 12.5 16 17 16.5C20 17 21 24.5 21 38Z" fill="url(#pcWoodSide)" stroke="#2c0b04" stroke-width="2" stroke-linejoin="round"/>
                            <!-- Sunlit curved wood bevel highlight -->
                            <path d="M19 22.5L52 17" stroke="#fed7aa" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
                            <!-- Three Curved Forged-Gold Straps over the dome -->
                            <path d="M16 16.4C19.5 17 21 24.5 21 38" stroke="#78350f" stroke-width="5.2" stroke-linecap="round" fill="none"/>
                            <path d="M16 16.4C19.5 17 21 24.5 21 38" stroke="url(#pcGold)" stroke-width="3.2" stroke-linecap="round" fill="none"/>
                            <path d="M32 13.4C35.8 14 38 22 38.5 35" stroke="#78350f" stroke-width="4.4" stroke-linecap="round" fill="none"/>
                            <path d="M32 13.4C35.8 14 38 22 38.5 35" stroke="url(#pcGold)" stroke-width="2.6" stroke-linecap="round" fill="none"/>
                            <path d="M47 10.8C51.5 11.2 54.5 20.5 54.5 32" stroke="#78350f" stroke-width="5.2" stroke-linecap="round" fill="none"/>
                            <path d="M47 10.8C51.5 11.2 54.5 20.5 54.5 32" stroke="url(#pcGold)" stroke-width="3.2" stroke-linecap="round" fill="none"/>
                            <!-- Front lower golden trim & jeweled clasp tongue -->
                            <path d="M8 31L21 38L56 32" stroke="url(#pcGold)" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
                            <rect x="35.8" y="32" width="5.8" height="5.8" rx="1.4" transform="rotate(-10 38.7 34.9)" fill="url(#pcGold)" stroke="#78350f" stroke-width="1.4"/>
                            <circle cx="38.8" cy="34.9" r="1.4" fill="#e11d48"/>
                        </g>
                    </g>
                </g>
            </svg>`;
        },
        renderObstacle(variant = 0) {
            const v = variant % 5;
            if (v === 0) {
                // 1. Fierce Dark-Green Demon Kraken (red blinking/glancing eyes + smashing ship every ~1.8s)
                return `
                <svg class="tile-svg pk-obs-svg" viewBox="0 0 64 64" fill="none">
                    <defs>
                        <radialGradient id="pk1Head" cx="42%" cy="32%" r="65%">
                            <stop offset="0%" stop-color="#15803d"/>
                            <stop offset="55%" stop-color="#064e3b"/>
                            <stop offset="100%" stop-color="#022c22"/>
                        </radialGradient>
                        <linearGradient id="pk1Tent" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="#166534"/>
                            <stop offset="100%" stop-color="#022c22"/>
                        </linearGradient>
                    </defs>
                    <!-- Dark stormy ocean waves -->
                    <path d="M2 58Q16 50 32 54Q48 50 62 58V62H2Z" fill="#0c4a6e" opacity="0.9"/>
                    <!-- Writhing background tentacles -->
                    <path class="pk1-tent-bg" d="M12 54C5 44 6 30 14 23C10 29 12 39 18 45" stroke="#064e3b" stroke-width="5.5" stroke-linecap="round" fill="none"/>
                    <path class="pk1-tent-bg" d="M52 54C59 44 58 30 50 23C54 29 52 39 46 45" stroke="#064e3b" stroke-width="5.5" stroke-linecap="round" fill="none"/>
                    <!-- Massive menacing dark-green Kraken head -->
                    <g class="pk1-head">
                        <path d="M16 36C13 21 20 8 32 8C44 8 51 21 48 36C45 43 39 45 32 45C25 45 19 43 16 36Z" fill="url(#pk1Head)" stroke="#022c22" stroke-width="2.2"/>
                        <!-- Crown ridges & scars -->
                        <path d="M23 13Q32 18 41 13M20 20Q32 23 44 20" stroke="#047857" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
                        <!-- Fierce furrowed angry brow -->
                        <path d="M18 24L29 29M46 24L35 29" stroke="#022c22" stroke-width="3.2" stroke-linecap="round"/>
                        <!-- Glowing red eyes (blink + glance left-right) -->
                        <g class="pk1-eye-blink">
                            <ellipse cx="24.5" cy="30.5" rx="4.2" ry="3.2" fill="#450a0a" stroke="#022c22" stroke-width="1.3"/>
                            <ellipse cx="39.5" cy="30.5" rx="4.2" ry="3.2" fill="#450a0a" stroke="#022c22" stroke-width="1.3"/>
                            <g class="pk1-pupils">
                                <circle cx="24.5" cy="30.5" r="2.2" fill="#ef4444"/>
                                <circle cx="39.5" cy="30.5" r="2.2" fill="#ef4444"/>
                                <circle cx="24" cy="29.8" r="0.8" fill="#fef2f2"/>
                                <circle cx="39" cy="29.8" r="0.8" fill="#fef2f2"/>
                            </g>
                        </g>
                        <!-- Sinister beak mouth -->
                        <path d="M27 38Q32 35 37 38Q32 42 27 38Z" fill="#022c22" stroke="#10b981" stroke-width="0.9"/>
                    </g>
                    <!-- Mini wooden ship being smashed -->
                    <g class="pk1-boat">
                        <path d="M18 49L21 56H43L46 49Z" fill="#92400e" stroke="#451a03" stroke-width="1.6" stroke-linejoin="round"/>
                        <line x1="32" y1="49" x2="32" y2="39" stroke="#78350f" stroke-width="2"/>
                        <path d="M32 40L41 44L32 47Z" fill="#f8fafc" stroke="#64748b" stroke-width="1"/>
                    </g>
                    <!-- Flying shattered boat planks & violent splash on tentacle slam -->
                    <g class="pk1-smash-fx" opacity="0">
                        <path d="M16 49L8 42M48 49L56 42M24 46L19 37M40 46L45 37" stroke="#92400e" stroke-width="2.6" stroke-linecap="round"/>
                        <path d="M12 54Q22 41 32 48Q42 41 52 54" stroke="#e0f2fe" stroke-width="2.6" stroke-linecap="round" fill="none"/>
                        <ellipse cx="32" cy="52" rx="16" ry="4.5" fill="none" stroke="#ef4444" stroke-width="2.2"/>
                    </g>
                    <!-- Giant foreground slamming tentacle -->
                    <g class="pk1-slam-arm">
                        <path d="M55 56C60 40 53 26 42 27C35 28 31 37 32 49" stroke="#022c22" stroke-width="8.5" stroke-linecap="round" fill="none"/>
                        <path d="M55 56C60 40 53 26 42 27C35 28 31 37 32 49" stroke="url(#pk1Tent)" stroke-width="5.5" stroke-linecap="round" fill="none"/>
                        <circle cx="48" cy="32" r="1.5" fill="#4ade80"/><circle cx="40" cy="31" r="1.5" fill="#4ade80"/><circle cx="35" cy="39" r="1.5" fill="#4ade80"/>
                    </g>
                </svg>`;
            }
            if (v === 1) {
                // 2. Fierce Black Pirate Warship (lightning strike + wave crash -> breaks & sinks -> rises intact every 3s)
                return `
                <svg class="tile-svg pk-obs-svg" viewBox="0 0 64 64" fill="none">
                    <defs>
                        <linearGradient id="pk2Hull" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="#334155"/>
                            <stop offset="50%" stop-color="#0f172a"/>
                            <stop offset="100%" stop-color="#020617"/>
                        </linearGradient>
                        <linearGradient id="pk2Sail" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="#1e293b"/>
                            <stop offset="100%" stop-color="#020617"/>
                        </linearGradient>
                    </defs>
                    <!-- Lightning bolt striking mast -->
                    <g class="pk2-lightning" opacity="0">
                        <path d="M40 0L29 18H38L24 38L44 17H35L45 0Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.5" stroke-linejoin="round"/>
                    </g>
                    <!-- Intact Fierce Black Pirate Ship -->
                    <g class="pk2-ship-intact">
                        <!-- Black masts & crimson flag -->
                        <line x1="25" y1="38" x2="25" y2="12" stroke="#020617" stroke-width="2.8" stroke-linecap="round"/>
                        <line x1="40" y1="38" x2="40" y2="8" stroke="#020617" stroke-width="3" stroke-linecap="round"/>
                        <path d="M40 8L51 11L40 14Z" fill="#dc2626"/>
                        <!-- Tattered black pirate sails with white skull -->
                        <path d="M13 18H34C36 25 35 31 29 35L23 32L17 36L13 33C11 27 11 22 13 18Z" fill="url(#pk2Sail)" stroke="#475569" stroke-width="1.4" stroke-linejoin="round"/>
                        <path d="M29 14H50C53 22 52 30 46 35L40 31L34 36L29 32C27 25 27 19 29 14Z" fill="url(#pk2Sail)" stroke="#475569" stroke-width="1.4" stroke-linejoin="round"/>
                        <circle cx="40" cy="23" r="3.4" fill="#f8fafc"/>
                        <circle cx="38.8" cy="22.5" r="0.8" fill="#020617"/><circle cx="41.2" cy="22.5" r="0.8" fill="#020617"/>
                        <!-- Black armored hull with red stripe & glowing red portholes -->
                        <path d="M6 37L14 53H50L59 33L46 37H19L6 37Z" fill="url(#pk2Hull)" stroke="#020617" stroke-width="2.2" stroke-linejoin="round"/>
                        <path d="M9 40H55" stroke="#dc2626" stroke-width="2.2"/>
                        <circle cx="22" cy="46" r="2.2" fill="#ef4444"/><circle cx="32" cy="46" r="2.2" fill="#ef4444"/><circle cx="42" cy="46" r="2.2" fill="#ef4444"/>
                    </g>
                    <!-- Broken Wreck Halves (appear on strike & sink into ocean) -->
                    <g class="pk2-wreck-l" opacity="0">
                        <path d="M8 38L14 53H30L33 43L27 38Z" fill="url(#pk2Hull)" stroke="#020617" stroke-width="2" stroke-linejoin="round"/>
                        <line x1="22" y1="38" x2="15" y2="17" stroke="#020617" stroke-width="2.6"/>
                        <path d="M12 22L27 25L22 33L11 31Z" fill="#0f172a" stroke="#475569" stroke-width="1.2"/>
                    </g>
                    <g class="pk2-wreck-r" opacity="0">
                        <path d="M34 43L32 53H50L58 34L46 38Z" fill="url(#pk2Hull)" stroke="#020617" stroke-width="2" stroke-linejoin="round"/>
                        <line x1="43" y1="38" x2="50" y2="15" stroke="#020617" stroke-width="2.6"/>
                        <path d="M38 22L53 19L50 31L39 30Z" fill="#0f172a" stroke="#475569" stroke-width="1.2"/>
                    </g>
                    <!-- Surging crash wave & foam -->
                    <g class="pk2-wave-crash">
                        <path d="M2 54Q14 42 28 50Q42 40 62 52V62H2Z" fill="#0369a1" opacity="0.92"/>
                        <path d="M4 52Q16 42 29 49M35 48Q48 41 60 50" stroke="#e0f2fe" stroke-width="2.5" stroke-linecap="round"/>
                    </g>
                </svg>`;
            }
            if (v === 2) {
                // 3. Menacing Skull Island Covered in Drifting Fog
                return `
                <svg class="tile-svg pk-obs-svg" viewBox="0 0 64 64" fill="none">
                    <defs>
                        <linearGradient id="pk3Rock" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="#94a3b8"/>
                            <stop offset="45%" stop-color="#475569"/>
                            <stop offset="100%" stop-color="#1e293b"/>
                        </linearGradient>
                    </defs>
                    <!-- Rocky island base & ocean foam -->
                    <path d="M3 57Q18 51 32 53Q46 51 61 57Z" fill="#e0f2fe" opacity="0.85"/>
                    <path d="M6 56L13 40H51L58 56Z" fill="#1e293b" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                    <!-- Giant Sculpted Skull Cliff -->
                    <path d="M14 38C12 20 20 10 32 10C44 10 52 20 50 38L46 43V51H18V43Z" fill="url(#pk3Rock)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
                    <!-- Stone cracks & gnarled top tree -->
                    <path d="M22 14L26 20L24 23M42 15L38 21" stroke="#0f172a" stroke-width="1.5" stroke-linecap="round"/>
                    <path d="M43 13Q48 7 53 9M45 11Q49 4 46 3" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round" fill="none"/>
                    <!-- Deep eerie glowing eye-socket caves -->
                    <path d="M19 30C19 25 26 25 28 30C27 34 21 34 19 30Z" fill="#020617"/>
                    <path d="M45 30C45 25 38 25 36 30C37 34 43 34 45 30Z" fill="#020617"/>
                    <circle class="pk3-eye-glow" cx="23.5" cy="30" r="2.2" fill="#34d399"/>
                    <circle class="pk3-eye-glow" cx="40.5" cy="30" r="2.2" fill="#34d399"/>
                    <!-- Nasal cave & jagged skull teeth cave entrance -->
                    <polygon points="32,33 35,39 29,39" fill="#020617"/>
                    <rect x="22" y="43" width="20" height="9" rx="2" fill="#020617"/>
                    <path d="M26 43V49M30 43V49M34 43V49M38 43V49" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/>
                    <!-- Drifting misty fog clouds -->
                    <g class="pk3-fog-1">
                        <path d="M2 43Q12 34 24 38Q34 32 44 40Q49 47 37 48H9Q0 48 2 43Z" fill="#e2e8f0" opacity="0.82"/>
                    </g>
                    <g class="pk3-fog-2">
                        <path d="M18 27Q28 19 40 23Q50 18 58 26Q62 32 50 33H24Q14 33 18 27Z" fill="#cbd5e1" opacity="0.72"/>
                    </g>
                </svg>`;
            }
            if (v === 3) {
                // 4. Ferocious Megalodon Shark (fin prowls 3s -> head emerges 3s -> chomps passing boat -> dives back)
                return `
                <svg class="tile-svg pk-obs-svg" viewBox="0 0 64 64" fill="none">
                    <defs>
                        <linearGradient id="pk4Shark" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="#334155"/>
                            <stop offset="65%" stop-color="#475569"/>
                            <stop offset="100%" stop-color="#1e293b"/>
                        </linearGradient>
                    </defs>
                    <!-- Back choppy water -->
                    <path d="M2 53Q18 47 32 51Q46 47 62 53V61H2Z" fill="#0369a1" opacity="0.85"/>
                    <!-- Prowling Dorsal Fin (visible during 3s wait) -->
                    <g class="pk4-fin">
                        <path d="M22 52C25 38 33 28 40 25C36 35 37 44 41 52Z" fill="url(#pk4Shark)" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                        <path d="M18 52Q30 48 44 52" stroke="#e0f2fe" stroke-width="2" stroke-linecap="round"/>
                    </g>
                    <!-- Passing Wooden Boat that gets chomped -->
                    <g class="pk4-boat" opacity="0">
                        <path d="M19 39L22 46H42L45 39Z" fill="#b45309" stroke="#451a03" stroke-width="1.6" stroke-linejoin="round"/>
                        <line x1="32" y1="39" x2="32" y2="29" stroke="#78350f" stroke-width="2"/>
                        <path d="M32 30L40 34L32 37Z" fill="#f8fafc" stroke="#64748b" stroke-width="1"/>
                    </g>
                    <!-- Ferocious Emerging Shark Head & Snapping Jaws -->
                    <g class="pk4-head" opacity="0">
                        <!-- Upper snout & fierce red-yellow eye -->
                        <g class="pk4-jaw-top">
                            <path d="M10 38C13 17 22 9 32 9C42 9 51 17 54 38L44 35L32 36L20 35Z" fill="url(#pk4Shark)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
                            <!-- Battle scars & fierce eyes -->
                            <path d="M22 18L26 22M25 17L29 21" stroke="#94a3b8" stroke-width="1.4" stroke-linecap="round"/>
                            <circle cx="21" cy="24" r="2.6" fill="#0f172a"/><circle cx="21" cy="24" r="1.3" fill="#ef4444"/>
                            <circle cx="43" cy="24" r="2.6" fill="#0f172a"/><circle cx="43" cy="24" r="1.3" fill="#ef4444"/>
                            <path d="M17 20L25 22.5M47 20L39 22.5" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
                            <!-- Upper razor-sharp teeth -->
                            <path d="M16 36L19 43L23 36L27 43L32 36L37 43L41 36L45 43L48 36" fill="#ffffff" stroke="#0f172a" stroke-width="1.2" stroke-linejoin="round"/>
                        </g>
                        <!-- Crimson mouth interior -->
                        <path d="M16 36H48L44 49H20Z" fill="#7f1d1d"/>
                        <!-- Lower jaw & razor teeth -->
                        <g class="pk4-jaw-bot">
                            <path d="M16 48C20 55 44 55 48 48L44 44H20Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
                            <path d="M19 46L22 40L26 46L30 40L34 46L38 40L42 46L45 40" fill="#ffffff" stroke="#0f172a" stroke-width="1.2" stroke-linejoin="round"/>
                        </g>
                    </g>
                    <!-- Boat splinters & violent chomp splash -->
                    <g class="pk4-splinters" opacity="0">
                        <path d="M16 36L7 27M48 36L57 27M24 30L18 20M40 30L46 20" stroke="#b45309" stroke-width="2.6" stroke-linecap="round"/>
                        <path d="M10 48Q22 33 32 42Q42 33 54 48" stroke="#e0f2fe" stroke-width="2.8" stroke-linecap="round" fill="none"/>
                    </g>
                    <!-- Foreground ocean surface mask -->
                    <path d="M2 55Q16 49 32 54Q48 49 62 55V62H2Z" fill="#0284c7"/>
                    <path d="M5 54Q18 49 32 53Q46 49 59 54" stroke="#bae6fd" stroke-width="2" stroke-linecap="round"/>
                </svg>`;
            }
            // 5. Underwater Rock + Swimming Fish -> Thrown Golden Trident Impact (bubbles/lightning/splash, fish flee) -> 3s Lodge + Light Sheen -> Fade Out
            return `
            <svg class="tile-svg pk-obs-svg" viewBox="0 0 64 64" fill="none">
                <defs>
                    <linearGradient id="pk5Rock" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#64748b"/>
                        <stop offset="55%" stop-color="#475569"/>
                        <stop offset="100%" stop-color="#1e293b"/>
                    </linearGradient>
                    <linearGradient id="pk5Trident" x1="32" y1="4" x2="32" y2="44" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stop-color="#fefce8"/>
                        <stop offset="45%" stop-color="#facc15"/>
                        <stop offset="100%" stop-color="#b45309"/>
                    </linearGradient>
                    <linearGradient id="pk5Sheen" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
                        <stop offset="48%" stop-color="#ffffff" stop-opacity="0.95"/>
                        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
                    </linearGradient>
                </defs>
                <!-- Swimming Fish (swim calmly, then flee frantically on impact!) -->
                <g class="pk5-fish-1">
                    <path d="M12 24L7 21V27Z" fill="#fb923c"/>
                    <ellipse cx="16.5" cy="24" rx="5" ry="2.8" fill="#f97316" stroke="#9a3412" stroke-width="1"/>
                    <circle cx="19" cy="23.5" r="0.8" fill="#0f172a"/>
                </g>
                <g class="pk5-fish-2">
                    <path d="M52 30L57 27V33Z" fill="#38bdf8"/>
                    <ellipse cx="47.5" cy="30" rx="4.8" ry="2.6" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="1"/>
                    <circle cx="45" cy="29.5" r="0.8" fill="#0f172a"/>
                </g>
                <!-- Impact Lightning Bolts -->
                <g class="pk5-lightning" opacity="0">
                    <path d="M22 4L14 19H21L13 34" stroke="#7dd3fc" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M44 4L51 18H44L52 33" stroke="#fef08a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
                <!-- Thrown Golden Trident (hurls in -> lodges 3s with light sheen -> fades out) -->
                <g class="pk5-trident" opacity="0">
                    <line x1="32" y1="6" x2="32" y2="44" stroke="url(#pk5Trident)" stroke-width="3.8" stroke-linecap="round"/>
                    <path d="M21 15V22C21 26 26 28 32 28C38 28 43 26 43 22V15" stroke="url(#pk5Trident)" stroke-width="3.2" stroke-linecap="round" fill="none"/>
                    <polygon points="32,2 35.8,11 28.2,11" fill="#fef08a" stroke="#92400e" stroke-width="1.2"/>
                    <polygon points="21,10 24.2,17 17.8,17" fill="#fef08a" stroke="#92400e" stroke-width="1.2"/>
                    <polygon points="43,10 46.2,17 39.8,17" fill="#fef08a" stroke="#92400e" stroke-width="1.2"/>
                    <circle cx="32" cy="28" r="3" fill="#38bdf8" stroke="#0369a1" stroke-width="1.3"/>
                    <!-- Sweeping light sheen across lodged trident -->
                    <rect class="pk5-sheen" x="14" y="2" width="12" height="40" transform="rotate(24 32 22)" fill="url(#pk5Sheen)" opacity="0"/>
                </g>
                <!-- Impact Water Splash & Rising Bubbles -->
                <g class="pk5-splash" opacity="0">
                    <path d="M14 42Q22 29 32 37Q42 29 50 42" stroke="#e0f2fe" stroke-width="2.8" stroke-linecap="round" fill="none"/>
                    <circle cx="17" cy="31" r="2.2" fill="#bae6fd"/>
                    <circle cx="47" cy="31" r="2.2" fill="#bae6fd"/>
                </g>
                <g class="pk5-bubbles" opacity="0">
                    <circle cx="22" cy="36" r="2.6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1"/>
                    <circle cx="42" cy="34" r="2.2" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1"/>
                    <circle cx="28" cy="26" r="1.8" fill="#ffffff"/>
                    <circle cx="38" cy="24" r="1.6" fill="#ffffff"/>
                </g>
                <!-- Underwater Mossy Boulder -->
                <path d="M8 58L14 42L24 37L39 38L50 43L56 58Z" fill="url(#pk5Rock)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
                <path d="M15 44L25 40L36 42" stroke="#10b981" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>
                <path d="M40 43L48 46" stroke="#10b981" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>
                <path d="M21 53H44" stroke="#334155" stroke-width="1.8" stroke-linecap="round"/>
            </svg>`;
        },
        renderGhostShip() {
            return `
            <svg class="ghost-ship-svg" viewBox="0 0 136 76" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="gsHull" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#475569"/>
                        <stop offset="55%" stop-color="#334155"/>
                        <stop offset="100%" stop-color="#0f172a"/>
                    </linearGradient>
                    <linearGradient id="gsSail" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#94a3b8"/>
                        <stop offset="100%" stop-color="#475569"/>
                    </linearGradient>
                    <linearGradient id="gsWave" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#334155"/>
                        <stop offset="100%" stop-color="#0f172a"/>
                    </linearGradient>
                </defs>

                <!-- Random Lightning Strike from storm sky -->
                <g class="ghost-lightning" opacity="0">
                    <path d="M98 0L84 22H95L78 48L104 22H92L108 0Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.6" stroke-linejoin="round"/>
                    <path d="M36 2L28 18H36L24 36" stroke="#bae6fd" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                </g>

                <!-- Back stormy wave -->
                <g class="ghost-wave-back">
                    <path d="M2 62Q18 51 34 59T68 57T102 59T134 57V72H2Z" fill="#1e293b" opacity="0.9"/>
                </g>

                <!-- Rocking Haunted Ghost Galleon -->
                <g class="ghost-ship-hull">
                    <!-- Bowsprit & dark masts -->
                    <line x1="106" y1="43" x2="128" y2="33" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
                    <line x1="48" y1="44" x2="48" y2="10" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>
                    <line x1="84" y1="44" x2="84" y2="6" stroke="#1e293b" stroke-width="3.4" stroke-linecap="round"/>
                    <!-- Crossbeams -->
                    <line x1="30" y1="18" x2="64" y2="18" stroke="#334155" stroke-width="2.4" stroke-linecap="round"/>
                    <line x1="65" y1="15" x2="104" y2="15" stroke="#334155" stroke-width="2.6" stroke-linecap="round"/>
                    <!-- Tattered spectral gray sails -->
                    <path d="M32 18H62C65 26 63 34 56 39L50 35L44 40L38 36L32 39C29 31 29 24 32 18Z" fill="url(#gsSail)" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" opacity="0.9"/>
                    <path d="M67 15H101C105 24 103 33 96 40L88 35L81 41L74 36L67 39C64 30 64 22 67 15Z" fill="url(#gsSail)" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round" opacity="0.92"/>
                    <!-- Ghostly skull emblem on main sail -->
                    <circle cx="84" cy="25" r="4" fill="#1e293b" opacity="0.75"/>
                    <circle cx="82.6" cy="24.5" r="0.9" fill="#5eead4"/><circle cx="85.4" cy="24.5" r="0.9" fill="#5eead4"/>
                    <!-- Ragged top flags -->
                    <path d="M48 10L36 12L42 15L48 14Z" fill="#475569"/>
                    <path d="M84 6L70 8L77 11L84 10Z" fill="#475569"/>
                    <!-- High stern castle & dark moody galleon hull -->
                    <path d="M12 36L24 35L28 43H104L118 39L108 58H24L12 36Z" fill="url(#gsHull)" stroke="#020617" stroke-width="2.2" stroke-linejoin="round"/>
                    <path d="M16 44H112" stroke="#64748b" stroke-width="2"/>
                    <!-- Spectral green glowing cabin windows & ghost lantern -->
                    <rect x="20" y="38" width="5" height="5" rx="1" fill="#5eead4" opacity="0.9"/>
                    <circle cx="42" cy="50" r="2.6" fill="#5eead4" stroke="#0f172a" stroke-width="1.2"/>
                    <circle cx="58" cy="50" r="2.6" fill="#5eead4" stroke="#0f172a" stroke-width="1.2"/>
                    <circle cx="74" cy="50" r="2.6" fill="#5eead4" stroke="#0f172a" stroke-width="1.2"/>
                    <circle cx="90" cy="50" r="2.6" fill="#5eead4" stroke="#0f172a" stroke-width="1.2"/>
                    <circle cx="13" cy="31" r="3" fill="#99f6e4" stroke="#0f766e" stroke-width="1.2"/>
                </g>

                <!-- Front rough crashing stormy waves with white foam -->
                <g class="ghost-wave-front">
                    <path d="M0 64Q16 53 32 62T66 60T100 63T136 59V74H0Z" fill="url(#gsWave)"/>
                    <path d="M4 62Q16 54 30 61M48 61Q62 54 76 61M94 62Q110 55 128 61" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>
                </g>

                <!-- Rolling moody fog clouds (periodically clear so the ship is clearly visible) -->
                <g class="ghost-fog-1">
                    <path d="M8 46Q18 34 36 38Q48 28 66 36Q80 32 90 44Q96 52 80 54H16Q2 54 8 46Z" fill="#cbd5e1"/>
                </g>
                <g class="ghost-fog-2">
                    <path d="M46 32Q58 20 76 24Q92 16 108 26Q122 24 126 36Q130 44 114 45H54Q40 44 46 32Z" fill="#94a3b8"/>
                </g>
            </svg>`;
        }
    }
];

function faceEyes(state, { y, lx, rx, color, glow = false }) {
    const filter = glow ? ' filter="drop-shadow(0 0 2px #38bdf8)"' : "";
    if (state === "crash") {
        return `
            <path d="M${lx - 3} ${y - 3}L${lx + 2} ${y}L${lx - 3} ${y + 3}" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"${filter}/>
            <path d="M${rx + 3} ${y - 3}L${rx - 2} ${y}L${rx + 3} ${y + 3}" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"${filter}/>`;
    }
    if (state === "surprised") {
        return `
            <circle cx="${lx}" cy="${y}" r="4" fill="#ffffff" stroke="${color}" stroke-width="2"/>
            <circle cx="${lx}" cy="${y}" r="1.6" fill="${color}"/>
            <circle cx="${rx}" cy="${y}" r="4" fill="#ffffff" stroke="${color}" stroke-width="2"/>
            <circle cx="${rx}" cy="${y}" r="1.6" fill="${color}"/>`;
    }
    if (state === "win") {
        return `
            <path d="M${lx - 3.5} ${y + 1}Q${lx} ${y - 4} ${lx + 3.5} ${y + 1}" stroke="${color}" stroke-width="2.5" stroke-linecap="round" fill="none"${filter}/>
            <path d="M${rx - 3.5} ${y + 1}Q${rx} ${y - 4} ${rx + 3.5} ${y + 1}" stroke="${color}" stroke-width="2.5" stroke-linecap="round" fill="none"${filter}/>`;
    }
    return `
        <g class="char-eyes">
            <circle cx="${lx}" cy="${y}" r="2.8" fill="${color}"${filter}/>
            <circle cx="${rx}" cy="${y}" r="2.8" fill="${color}"${filter}/>
            <circle cx="${lx - 0.9}" cy="${y - 0.9}" r="0.9" fill="#ffffff"/>
            <circle cx="${rx - 0.9}" cy="${y - 0.9}" r="0.9" fill="#ffffff"/>
        </g>`;
}

function faceMouth(state, { y, color, cat = false }) {
    if (state === "surprised") {
        return `<ellipse cx="32" cy="${y}" rx="3.2" ry="3.8" fill="${color}"/>`;
    }
    if (state === "crash") {
        return `<path d="M27 ${y + 1}Q30 ${y - 2} 32 ${y + 1}Q34 ${y - 2} 37 ${y + 1}" stroke="${color}" stroke-width="2" stroke-linecap="round" fill="none"/>`;
    }
    if (state === "win") {
        return `<path d="M27 ${y - 1}Q32 ${y + 5} 37 ${y - 1}" stroke="${color}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
    }
    if (cat) {
        return `<path d="M28 ${y}Q30 ${y + 2.5} 32 ${y}Q34 ${y + 2.5} 36 ${y}" stroke="${color}" stroke-width="1.8" stroke-linecap="round" fill="none"/>`;
    }
    return `<path d="M28 ${y}Q32 ${y + 3} 36 ${y}" stroke="${color}" stroke-width="2" stroke-linecap="round" fill="none"/>`;
}

function stateFx(state) {
    if (state === "crash") {
        return `
        <g class="fx-pop">
            <path d="M49 12L54 6M53 16L60 14M44 9L45 3" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
            <circle cx="53" cy="11" r="3" fill="#facc15"/>
        </g>`;
    }
    if (state === "surprised") {
        return `
        <g class="fx-pop">
            <rect x="44" y="2" width="18" height="16" rx="6" fill="#ffffff" stroke="#f97316" stroke-width="2"/>
            <text x="53" y="13.5" text-anchor="middle" font-size="11" font-weight="800" fill="#ea580c">!?</text>
        </g>`;
    }
    if (state === "win") {
        return `
        <g class="fx-pop">
            <text x="10" y="14" font-size="12" fill="#facc15">★</text>
            <text x="48" y="13" font-size="11" fill="#f43f5e">✦</text>
            <text x="52" y="26" font-size="10" fill="#38bdf8">★</text>
        </g>`;
    }
    return "";
}

/**
 * Themed directional arrow blocks (2★ → 5★) designed for high contrast against each theme's grid.
 */
function renderArrowTileSvg(dir, charId = "scp-846") {
    const rot = { up: 0, right: 90, down: 180, left: 270 }[dir] || 0;
    const arrowPath = `M32 14L49 33H39.5V50H24.5V33H15L32 14Z`;

    if (charId === "scp-846") {
        // 2★ Simple dark slate block + plain white arrow
        return `
        <svg class="arrow-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="6" width="52" height="52" rx="12" fill="#334155" stroke="#1e293b" stroke-width="3"/>
            <g transform="rotate(${rot} 32 32)">
                <path d="${arrowPath}" fill="#f8fafc"/>
            </g>
        </svg>`;
    }

    if (charId === "meow") {
        // 2★ Simple warm coral block + plain white arrow
        return `
        <svg class="arrow-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="6" width="52" height="52" rx="12" fill="#f43f5e" stroke="#9f1239" stroke-width="3"/>
            <g transform="rotate(${rot} 32 32)">
                <path d="${arrowPath}" fill="#ffffff"/>
            </g>
        </svg>`;
    }

    if (charId === "penguin") {
        // 2★ Simple deep blue block + plain white arrow
        return `
        <svg class="arrow-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="6" width="52" height="52" rx="12" fill="#0284c7" stroke="#0c4a6e" stroke-width="3"/>
            <g transform="rotate(${rot} 32 32)">
                <path d="${arrowPath}" fill="#ffffff"/>
            </g>
        </svg>`;
    }

    if (charId === "ninja") {
        // 3★ Nighttime Japanese Ninja Village — Crimson-gold lacquered wood tablet with corner trim
        return `
        <svg class="arrow-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="4" y="4" width="56" height="56" rx="11" fill="#b91c1c" stroke="#facc15" stroke-width="3.2"/>
            <rect x="9" y="9" width="46" height="46" rx="7" fill="#991b1b" stroke="#fde047" stroke-width="1.5" opacity="0.9"/>
            <!-- Corner gold studs -->
            <rect x="10" y="10" width="6" height="6" rx="1" fill="#facc15"/>
            <rect x="48" y="10" width="6" height="6" rx="1" fill="#facc15"/>
            <rect x="10" y="48" width="6" height="6" rx="1" fill="#facc15"/>
            <rect x="48" y="48" width="6" height="6" rx="1" fill="#facc15"/>
            <g transform="rotate(${rot} 32 32)">
                <path d="${arrowPath}" fill="#fef08a" stroke="#450a0a" stroke-width="2.8" stroke-linejoin="round"/>
                <path d="M32 19L42 30H36V45H28V30H22L32 19Z" fill="#ffffff" opacity="0.45"/>
            </g>
        </svg>`;
    }

    if (charId === "dragon-warrior") {
        // 4★ Imperial Sunset China — Ornate Emerald Jade & Gold Dragon Seal Tile
        return `
        <svg class="arrow-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="4" y="4" width="56" height="56" rx="12" fill="#065f46" stroke="#facc15" stroke-width="3.5"/>
            <rect x="9" y="9" width="46" height="46" rx="8" fill="#047857" stroke="#fde047" stroke-width="1.6"/>
            <!-- Ornate Chinese golden corner filigree -->
            <path d="M11 19V11H19M45 11H53V19M11 45V53H19M45 53H53V45" stroke="#fef08a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="13" cy="13" r="1.8" fill="#fef08a"/><circle cx="51" cy="13" r="1.8" fill="#fef08a"/>
            <circle cx="13" cy="51" r="1.8" fill="#fef08a"/><circle cx="51" cy="51" r="1.8" fill="#fef08a"/>
            <g transform="rotate(${rot} 32 32)">
                <path d="${arrowPath}" fill="#fde047" stroke="#064e3b" stroke-width="2.8" stroke-linejoin="round"/>
                <path d="M32 18L43 31H36.5V46H27.5V31H21L32 18Z" fill="#ffffff" opacity="0.48"/>
            </g>
        </svg>`;
    }

    // 5★ Captain Jack — Detailed Pirate Wooden Crate (ลายลังไม้โจรสลัด + ขอบเหล็กทอง + ลูกศรทองคำ)
    return `
    <svg class="arrow-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Outer wooden crate frame -->
        <rect x="4" y="4" width="56" height="56" rx="10" fill="#78350f" stroke="#451a03" stroke-width="3.2"/>
        <!-- Inner wood planks -->
        <rect x="10" y="10" width="44" height="44" rx="4" fill="#b45309" stroke="#451a03" stroke-width="2"/>
        <line x1="10" y1="21" x2="54" y2="21" stroke="#78350f" stroke-width="2"/>
        <line x1="10" y1="32" x2="54" y2="32" stroke="#78350f" stroke-width="2"/>
        <line x1="10" y1="43" x2="54" y2="43" stroke="#78350f" stroke-width="2"/>
        <!-- Subtle wood grain streaks -->
        <path d="M14 15H28M38 26H50M16 38H30M36 48H49" stroke="#d97706" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
        <!-- Golden-brass corner brackets & nails -->
        <path d="M6 16V8C6 6.9 6.9 6 8 6H16M48 6H56C57.1 6 58 6.9 58 8V16M6 48V56C6 57.1 6.9 58 8 58H16M48 58H56C57.1 58 58 57.1 58 56V48" stroke="#facc15" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="11" cy="11" r="2" fill="#fef08a" stroke="#78350f" stroke-width="1"/>
        <circle cx="53" cy="11" r="2" fill="#fef08a" stroke="#78350f" stroke-width="1"/>
        <circle cx="11" cy="53" r="2" fill="#fef08a" stroke="#78350f" stroke-width="1"/>
        <circle cx="53" cy="53" r="2" fill="#fef08a" stroke="#78350f" stroke-width="1"/>
        <!-- Gleaming treasure-gold directional arrow -->
        <g transform="rotate(${rot} 32 32)">
            <path d="${arrowPath}" fill="#fde047" stroke="#451a03" stroke-width="3" stroke-linejoin="round"/>
            <path d="M32 18L43 31H36.5V46H27.5V31H21L32 18Z" fill="#ffffff" opacity="0.48"/>
        </g>
    </svg>`;
}

/**
 * Full-bleed illustrated scenic SVG backdrops surrounding the grid for all 6 themes (2★–5★).
 */
function renderStageBackdrop(charId) {
    if (charId === "scp-846") {
        // 2★ Ruined Metal City
        return `
        <svg class="backdrop-svg" viewBox="0 0 900 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="skyMetal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#334155"/>
                    <stop offset="55%" stop-color="#475569"/>
                    <stop offset="100%" stop-color="#1e293b"/>
                </linearGradient>
            </defs>
            <rect width="900" height="560" fill="url(#skyMetal)"/>
            <!-- Broken skyline -->
            <path d="M0 360V170H70V240H115V130L150 155V280H210V360Z" fill="#1e293b" opacity="0.75"/>
            <path d="M690 360V210H740V145L785 170V250H835V185H900V360Z" fill="#1e293b" opacity="0.75"/>
            <!-- Industrial pipes left & right -->
            <rect x="26" y="240" width="22" height="320" fill="#64748b" stroke="#0f172a" stroke-width="3"/>
            <rect x="18" y="290" width="38" height="14" rx="4" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5"/>
            <rect x="18" y="420" width="38" height="14" rx="4" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5"/>
            <rect x="850" y="220" width="24" height="340" fill="#64748b" stroke="#0f172a" stroke-width="3"/>
            <rect x="842" y="340" width="40" height="14" rx="4" fill="#b45309" stroke="#0f172a" stroke-width="2.5"/>
            <!-- Gears & debris -->
            <circle cx="96" cy="495" r="34" fill="#475569" stroke="#0f172a" stroke-width="4" stroke-dasharray="12 8"/>
            <circle cx="96" cy="495" r="14" fill="#1e293b"/>
            <circle cx="812" cy="485" r="28" fill="#7c2d12" stroke="#0f172a" stroke-width="4" stroke-dasharray="10 7"/>
            <circle cx="812" cy="485" r="11" fill="#1e293b"/>
            <!-- Warning hazard strip bottom -->
            <rect y="534" width="900" height="26" fill="#0f172a"/>
            <path d="M0 538H900" stroke="#facc15" stroke-width="6" stroke-dasharray="28 24"/>
        </svg>`;
    }

    if (charId === "meow") {
        // 2★ Cozy Human Home
        return `
        <svg class="backdrop-svg" viewBox="0 0 900 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <rect width="900" height="350" fill="#fef3c7"/>
            <rect y="350" width="900" height="210" fill="#d97706"/>
            <path d="M0 350H900" stroke="#92400e" stroke-width="6"/>
            <!-- Wooden floor planks -->
            <path d="M0 400H900M0 455H900M0 510H900" stroke="#b45309" stroke-width="2" opacity="0.5"/>
            <!-- Window left -->
            <rect x="28" y="80" width="130" height="140" rx="12" fill="#bae6fd" stroke="#92400e" stroke-width="6"/>
            <line x1="93" y1="80" x2="93" y2="220" stroke="#92400e" stroke-width="5"/>
            <line x1="28" y1="150" x2="158" y2="150" stroke="#92400e" stroke-width="5"/>
            <path d="M22 76C52 106 46 170 28 225H16V76Z" fill="#fb7185"/>
            <path d="M164 76C134 106 140 170 158 225H170V76Z" fill="#fb7185"/>
            <!-- Framed picture & potted plant right -->
            <rect x="742" y="95" width="118" height="90" rx="8" fill="#ffffff" stroke="#92400e" stroke-width="5"/>
            <circle cx="800" cy="140" r="22" fill="#fde047"/>
            <path d="M752 175L785 135L812 162L832 145L850 175Z" fill="#4ade80"/>
            <!-- Potted plant bottom-left -->
            <path d="M52 465H122L112 528H62Z" fill="#ea580c" stroke="#7c2d12" stroke-width="3"/>
            <ellipse cx="87" cy="442" rx="28" ry="38" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
            <ellipse cx="64" cy="452" rx="18" ry="26" transform="rotate(-24 64 452)" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>
            <ellipse cx="110" cy="452" rx="18" ry="26" transform="rotate(24 110 452)" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>
            <!-- Yarn ball bottom-right -->
            <circle cx="818" cy="488" r="30" fill="#f43f5e" stroke="#9f1239" stroke-width="3"/>
            <path d="M796 476C810 468 830 478 842 496M794 494C812 490 828 496 838 510" stroke="#fda4af" stroke-width="3" fill="none"/>
        </svg>`;
    }

    if (charId === "penguin") {
        // 2★ Polar Ice City
        return `
        <svg class="backdrop-svg" viewBox="0 0 900 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="skyIce" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#0284c7"/>
                    <stop offset="50%" stop-color="#38bdf8"/>
                    <stop offset="100%" stop-color="#e0f2fe"/>
                </linearGradient>
            </defs>
            <rect width="900" height="560" fill="url(#skyIce)"/>
            <!-- Aurora ribbon -->
            <path d="M0 90Q220 20 450 95T900 70V145Q670 185 450 135T0 155Z" fill="#5eead4" opacity="0.28"/>
            <!-- Icebergs left & right -->
            <polygon points="-20,420 75,180 155,280 210,420" fill="#bae6fd" stroke="#38bdf8" stroke-width="3"/>
            <polygon points="75,180 115,420 -20,420" fill="#e0f2fe" opacity="0.75"/>
            <polygon points="690,420 775,170 845,260 920,420" fill="#bae6fd" stroke="#38bdf8" stroke-width="3"/>
            <polygon points="775,170 810,420 690,420" fill="#e0f2fe" opacity="0.75"/>
            <!-- Snow ground -->
            <path d="M0 420Q220 390 450 415T900 405V560H0Z" fill="#f0f9ff"/>
            <!-- Snow pines -->
            <polygon points="72,380 42,465 102,465" fill="#0d9488"/>
            <polygon points="72,350 48,415 96,415" fill="#14b8a6"/>
            <polygon points="824,375 792,465 856,465" fill="#0d9488"/>
            <polygon points="824,342 798,412 850,412" fill="#14b8a6"/>
            <!-- Snowflakes -->
            <circle cx="140" cy="110" r="4" fill="#ffffff" opacity="0.8"/>
            <circle cx="755" cy="95" r="5" fill="#ffffff" opacity="0.8"/>
            <circle cx="215" cy="180" r="3" fill="#ffffff" opacity="0.7"/>
            <circle cx="680" cy="150" r="4" fill="#ffffff" opacity="0.75"/>
        </svg>`;
    }

    if (charId === "ninja") {
        // 3★ Nighttime Japanese Ninja Village
        return `
        <svg class="backdrop-svg" viewBox="0 0 900 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="skyNinja" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#020617"/>
                    <stop offset="55%" stop-color="#1e1b4b"/>
                    <stop offset="100%" stop-color="#312e81"/>
                </linearGradient>
            </defs>
            <rect width="900" height="560" fill="url(#skyNinja)"/>
            <!-- Glowing full moon -->
            <circle cx="780" cy="108" r="54" fill="#fef08a" opacity="0.95"/>
            <circle cx="780" cy="108" r="78" fill="#fde047" opacity="0.16"/>
            <!-- Stars -->
            <circle cx="90" cy="65" r="2.2" fill="#ffffff"/><circle cx="180" cy="95" r="1.8" fill="#fde047"/>
            <circle cx="640" cy="60" r="2" fill="#ffffff"/><circle cx="280" cy="52" r="2.2" fill="#ffffff"/>
            <!-- Pagoda silhouette left -->
            <path d="M18 390H170V340H28Z" fill="#0f172a"/>
            <path d="M4 342Q94 318 184 342L168 312H20Z" fill="#0f172a"/>
            <path d="M22 312Q94 290 166 312L150 282H38Z" fill="#0f172a"/>
            <path d="M40 282Q94 256 148 282L94 235Z" fill="#0f172a"/>
            <!-- Warm pagoda windows -->
            <rect x="64" y="348" width="16" height="22" rx="2" fill="#fde047" opacity="0.85"/>
            <rect x="108" y="348" width="16" height="22" rx="2" fill="#fde047" opacity="0.85"/>
            <!-- Bamboo stalks right -->
            <path d="M770 560V210M812 560V170M855 560V235" stroke="#14532d" stroke-width="11"/>
            <path d="M764 310H776M764 410H776M806 270H818M806 380H818" stroke="#22c55e" stroke-width="3"/>
            <ellipse cx="752" cy="240" rx="18" ry="6" transform="rotate(-25 752 240)" fill="#166534"/>
            <ellipse cx="834" cy="215" rx="20" ry="6" transform="rotate(20 834 215)" fill="#166534"/>
            <!-- Hanging glowing lanterns -->
            <line x1="94" y1="0" x2="94" y2="110" stroke="#475569" stroke-width="3"/>
            <ellipse cx="94" cy="134" rx="20" ry="26" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/>
            <ellipse cx="94" cy="134" rx="10" ry="18" fill="#fde047" opacity="0.65"/>
            <line x1="825" y1="0" x2="825" y2="140" stroke="#475569" stroke-width="3"/>
            <ellipse cx="825" cy="162" rx="18" ry="24" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/>
            <ellipse cx="825" cy="162" rx="9" ry="16" fill="#fde047" opacity="0.65"/>
        </svg>`;
    }

    if (charId === "dragon-warrior") {
        // 4★ Imperial Sunset Ancient China
        return `
        <svg class="backdrop-svg" viewBox="0 0 900 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="skyChina" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#991b1b"/>
                    <stop offset="45%" stop-color="#ea580c"/>
                    <stop offset="82%" stop-color="#fbbf24"/>
                    <stop offset="100%" stop-color="#fef3c7"/>
                </linearGradient>
            </defs>
            <rect width="900" height="560" fill="url(#skyChina)"/>
            <!-- Giant golden sunset sun -->
            <circle cx="450" cy="210" r="140" fill="#fef08a" opacity="0.45"/>
            <!-- Distant misty mountains -->
            <path d="M0 390Q110 260 220 360T460 340T720 360T900 310V560H0Z" fill="#7c2d12" opacity="0.55"/>
            <!-- Ornate Chinese Palace Roofs Left & Right -->
            <path d="M-10 240Q75 230 165 185Q130 250 185 268H-10Z" fill="#7f1d1d" stroke="#facc15" stroke-width="4"/>
            <rect x="18" y="268" width="130" height="292" fill="#991b1b" stroke="#78350f" stroke-width="3"/>
            <rect x="44" y="268" width="18" height="292" fill="#dc2626"/>
            <rect x="104" y="268" width="18" height="292" fill="#dc2626"/>
            <path d="M910 240Q825 230 735 185Q770 250 715 268H910Z" fill="#7f1d1d" stroke="#facc15" stroke-width="4"/>
            <rect x="752" y="268" width="130" height="292" fill="#991b1b" stroke="#78350f" stroke-width="3"/>
            <rect x="778" y="268" width="18" height="292" fill="#dc2626"/>
            <rect x="838" y="268" width="18" height="292" fill="#dc2626"/>
            <!-- Golden clouds -->
            <path d="M40 120Q60 100 85 110Q105 95 130 112Q145 125 125 135H48Q28 132 40 120Z" fill="#fde047" opacity="0.5"/>
            <path d="M740 115Q765 95 790 108Q815 92 840 112Q855 128 830 135H748Q728 130 740 115Z" fill="#fde047" opacity="0.5"/>
            <!-- Imperial Red-Gold Lanterns -->
            <line x1="145" y1="268" x2="145" y2="306" stroke="#facc15" stroke-width="3"/>
            <ellipse cx="145" cy="336" rx="22" ry="28" fill="#ef4444" stroke="#facc15" stroke-width="3"/>
            <line x1="145" y1="364" x2="145" y2="395" stroke="#facc15" stroke-width="4"/>
            <line x1="755" y1="268" x2="755" y2="306" stroke="#facc15" stroke-width="3"/>
            <ellipse cx="755" cy="336" rx="22" ry="28" fill="#ef4444" stroke="#facc15" stroke-width="3"/>
            <line x1="755" y1="364" x2="755" y2="395" stroke="#facc15" stroke-width="4"/>
        </svg>`;
    }

    // 5★ Captain Jack — Ocean & Underwater World
    return `
    <svg class="backdrop-svg" viewBox="0 0 900 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="skyOcean" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#38bdf8"/>
                <stop offset="35%" stop-color="#0284c7"/>
                <stop offset="78%" stop-color="#0369a1"/>
                <stop offset="100%" stop-color="#0c4a6e"/>
            </linearGradient>
            <linearGradient id="sunRay" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.45"/>
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
            </linearGradient>
        </defs>
        <rect width="900" height="560" fill="url(#skyOcean)"/>
        <!-- Sunlit water rays -->
        <polygon points="120,0 240,0 160,460 10,460" fill="url(#sunRay)"/>
        <polygon points="390,0 530,0 470,500 300,500" fill="url(#sunRay)"/>
        <polygon points="690,0 820,0 880,460 660,460" fill="url(#sunRay)"/>
        <!-- Surface waves -->
        <path d="M0 24Q56 4 112 24T225 24T337 24T450 24T562 24T675 24T787 24T900 24V0H0Z" fill="#bae6fd" opacity="0.5"/>
        <!-- Sunken pirate ship silhouette in background -->
        <g opacity="0.32" fill="#082f49">
            <path d="M680 390L715 445H865L895 375L805 395Z"/>
            <rect x="775" y="240" width="10" height="155"/>
            <path d="M785 255L860 285L785 330Z"/>
        </g>
        <!-- Sandy seabed -->
        <path d="M0 460Q200 425 450 455T900 440V560H0Z" fill="#fcd34d"/>
        <path d="M0 485Q240 460 450 485T900 470V560H0Z" fill="#f59e0b" opacity="0.45"/>
        <!-- Swaying kelp & colorful coral left -->
        <path d="M46 540Q28 460 54 385Q72 325 48 260" stroke="#15803d" stroke-width="14" stroke-linecap="round" fill="none"/>
        <path d="M84 540Q104 475 78 405Q64 355 88 300" stroke="#22c55e" stroke-width="11" stroke-linecap="round" fill="none"/>
        <path d="M126 510V435M126 470L102 442M126 458L150 432" stroke="#fb7185" stroke-width="12" stroke-linecap="round"/>
        <!-- Coral & treasure chest silhouette right -->
        <path d="M846 535Q864 460 838 380Q822 330 848 270" stroke="#15803d" stroke-width="14" stroke-linecap="round" fill="none"/>
        <path d="M792 512V440M792 475L768 450M792 465L818 442" stroke="#c084fc" stroke-width="12" stroke-linecap="round"/>
        <!-- Starfish on sand -->
        <polygon points="150,510 156,522 170,523 159,532 162,545 150,538 138,545 141,532 130,523 144,522" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
        <polygon points="742,505 747,515 758,516 749,523 752,534 742,528 732,534 735,523 726,516 737,515" fill="#fb7185" stroke="#be123c" stroke-width="2"/>
    </svg>`;
}

