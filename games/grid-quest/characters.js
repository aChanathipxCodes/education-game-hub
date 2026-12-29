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
            </svg>`;
        },
        renderGoal() {
            return `
            <svg class="tile-svg goal-svg" viewBox="0 0 64 64" fill="none">
                <rect x="18" y="16" width="28" height="32" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
                <rect x="14" y="13" width="36" height="6" rx="3" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
                <rect x="14" y="45" width="36" height="6" rx="3" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
                <path d="M26 27H38M26 33H38M32 24V39" stroke="#b45309" stroke-width="2.2" stroke-linecap="round"/>
                <circle cx="48" cy="14" r="3" fill="#fde047"/>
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
            </svg>`;
        },
        renderGoal() {
            return `
            <svg class="tile-svg goal-svg" viewBox="0 0 64 64" fill="none">
                <ellipse cx="32" cy="52" rx="16" ry="5" fill="#92400e" opacity="0.3"/>
                <path d="M20 48L24 38H40L44 48Z" fill="#facc15" stroke="#92400e" stroke-width="2.5"/>
                <circle cx="32" cy="27" r="13" fill="#34d399" stroke="#065f46" stroke-width="2.5"/>
                <circle cx="28" cy="23" r="4" fill="#a7f3d0" opacity="0.8"/>
                <path d="M18 22L14 16M46 22L50 16M32 11V7" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/>
            </svg>`;
        },
        renderObstacle(variant = 0) {
            if (variant % 3 === 0) {
                return `
                <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                    <rect x="20" y="14" width="24" height="38" rx="4" fill="#b91c1c" stroke="#78350f" stroke-width="2.5"/>
                    <rect x="14" y="10" width="36" height="7" rx="3" fill="#facc15" stroke="#92400e" stroke-width="2"/>
                    <rect x="16" y="48" width="32" height="7" rx="3" fill="#facc15" stroke="#92400e" stroke-width="2"/>
                    <path d="M26 24C34 24 28 32 36 32C28 36 34 42 26 42" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/>
                </svg>`;
            }
            if (variant % 3 === 1) {
                return `
                <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                    <rect x="18" y="42" width="28" height="10" rx="3" fill="#d6d3d1" stroke="#57534e" stroke-width="2.5"/>
                    <circle cx="32" cy="29" r="13" fill="#e7e5e4" stroke="#57534e" stroke-width="2.5"/>
                    <circle cx="27" cy="27" r="2.2" fill="#44403c"/><circle cx="37" cy="27" r="2.2" fill="#44403c"/>
                    <path d="M27 34H37" stroke="#44403c" stroke-width="2.5" stroke-linecap="round"/>
                </svg>`;
            }
            return `
            <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                <line x1="32" y1="8" x2="32" y2="15" stroke="#92400e" stroke-width="2.5"/>
                <ellipse cx="32" cy="31" rx="15" ry="16" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>
                <rect x="24" y="14" width="16" height="5" rx="2" fill="#facc15" stroke="#92400e" stroke-width="1.8"/>
                <rect x="24" y="44" width="16" height="5" rx="2" fill="#facc15" stroke="#92400e" stroke-width="1.8"/>
                <path d="M32 49V56M28 49L26 55M36 49L38 55" stroke="#facc15" stroke-width="2" stroke-linecap="round"/>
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
            </svg>`;
        },
        renderGoal() {
            return `
            <svg class="tile-svg goal-svg" viewBox="0 0 64 64" fill="none">
                <ellipse cx="32" cy="54" rx="20" ry="5" fill="#0c4a6e" opacity="0.3"/>
                <rect x="12" y="28" width="40" height="24" rx="5" fill="#92400e" stroke="#451a03" stroke-width="2.5"/>
                <path d="M12 28C12 18 20 14 32 14C44 14 52 18 52 28Z" fill="#b45309" stroke="#451a03" stroke-width="2.5"/>
                <rect x="12" y="27" width="40" height="6" fill="#facc15" stroke="#78350f" stroke-width="1.8"/>
                <rect x="27" y="25" width="10" height="12" rx="2" fill="#fde047" stroke="#78350f" stroke-width="2"/>
                <circle cx="32" cy="31" r="2" fill="#451a03"/>
                <path d="M18 11L15 6M32 9V4M46 11L49 6" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/>
            </svg>`;
        },
        renderObstacle(variant = 0) {
            const v = variant % 4;
            if (v === 0) {
                // Shipwreck hull
                return `
                <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                    <path d="M8 40L16 52H48L56 36L40 40L36 32L24 38Z" fill="#78350f" stroke="#451a03" stroke-width="2.5" stroke-linejoin="round"/>
                    <line x1="28" y1="36" x2="22" y2="12" stroke="#92400e" stroke-width="3.5" stroke-linecap="round"/>
                    <path d="M23 15L42 20L27 29Z" fill="#f1f5f9" stroke="#64748b" stroke-width="2" stroke-linejoin="round"/>
                    <circle cx="24" cy="45" r="2.5" fill="#38bdf8"/>
                    <circle cx="36" cy="45" r="2.5" fill="#38bdf8"/>
                </svg>`;
            }
            if (v === 1) {
                // Sunken locked chest
                return `
                <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                    <rect x="14" y="26" width="36" height="24" rx="4" fill="#7c2d12" stroke="#431407" stroke-width="2.5"/>
                    <path d="M14 28H50" stroke="#94a3b8" stroke-width="4"/>
                    <rect x="28" y="24" width="8" height="10" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
                    <path d="M16 50C20 44 24 44 24 50M42 50C44 43 48 43 50 50" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
                </svg>`;
            }
            if (v === 2) {
                // Vibrant coral reef
                return `
                <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                    <path d="M32 52V20M32 34L20 22M32 28L44 18M24 52V36L16 30M40 52V34L49 28" stroke="#fb7185" stroke-width="6" stroke-linecap="round"/>
                    <path d="M32 52V22M32 34L20 22M32 28L44 18" stroke="#fda4af" stroke-width="2" stroke-linecap="round"/>
                    <ellipse cx="32" cy="53" rx="18" ry="4" fill="#0369a1" opacity="0.35"/>
                </svg>`;
            }
            // Rusty anchor
            return `
            <svg class="tile-svg" viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="14" r="5" stroke="#475569" stroke-width="3.5"/>
                <line x1="32" y1="19" x2="32" y2="50" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
                <line x1="22" y1="26" x2="42" y2="26" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
                <path d="M14 38C14 48 22 52 32 52C42 52 50 48 50 38" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
                <polygon points="11,38 18,34 17,42" fill="#475569"/>
                <polygon points="53,38 46,34 47,42" fill="#475569"/>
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

