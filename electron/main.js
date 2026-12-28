const http = require("http");
const fs = require("fs");
const path = require("path");
const { app, BrowserWindow, Menu } = require("electron");

const APP_ROOT = path.resolve(__dirname, "..");
const SPLASH_MIN_MS = 2000;

const MIME_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".woff2": "font/woff2",
    ".woff": "font/woff",
    ".mp3": "audio/mpeg",
    ".wav": "audio/wav",
    ".ogg": "audio/ogg"
};

let staticServer = null;

function startStaticServer() {
    return new Promise((resolve, reject) => {
        const server = http.createServer((req, res) => {
            const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
            if (urlPath === "/__app_info.json") {
                res.writeHead(200, {
                    "Content-Type": "application/json; charset=utf-8",
                    "Cache-Control": "no-store"
                });
                res.end(JSON.stringify({ version: app.getVersion() }));
                return;
            }
            const relativePath = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
            let filePath = path.resolve(APP_ROOT, relativePath);

            // Prevent reading outside the app directory.
            if (!filePath.startsWith(APP_ROOT)) {
                res.writeHead(403);
                res.end("Forbidden");
                return;
            }

            if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
                filePath = path.join(filePath, "index.html");
            }

            fs.readFile(filePath, (err, data) => {
                if (err) {
                    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
                    res.end("Not Found");
                    return;
                }
                const ext = path.extname(filePath).toLowerCase();
                res.writeHead(200, {
                    "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
                    "Cache-Control": "no-store"
                });
                res.end(data);
            });
        });

        server.on("error", reject);
        server.listen(0, "127.0.0.1", () => {
            const { port } = server.address();
            resolve({ server, url: `http://127.0.0.1:${port}/` });
        });
    });
}

function createSplashWindow(startUrl) {
    const splash = new BrowserWindow({
        width: 560,
        height: 340,
        frame: false,
        transparent: true,
        resizable: false,
        movable: false,
        minimizable: false,
        maximizable: false,
        focusable: false,
        alwaysOnTop: true,
        skipTaskbar: true,
        center: true,
        show: false,
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    splash.once("ready-to-show", () => {
        splash.show();
    });

    splash.loadURL(`${startUrl}electron/splash.html`);
    return splash;
}

function createAppWindows(startUrl) {
    Menu.setApplicationMenu(null);

    const splashWin = createSplashWindow(startUrl);
    const splashShownAt = Date.now();

    const mainWin = new BrowserWindow({
        width: 1200,
        height: 820,
        minWidth: 820,
        minHeight: 600,
        title: "ศูนย์เกมการเรียนรู้",
        backgroundColor: "#fff9ec",
        icon: path.join(APP_ROOT, "assets", "icons", "app-icon.png"),
        autoHideMenuBar: true,
        show: false,
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    mainWin.webContents.setWindowOpenHandler(() => ({ action: "deny" }));

    // Show "Version X.Y.Z" at the bottom-left corner on every page (Hub & all games).
    mainWin.webContents.on("did-finish-load", () => {
        const versionText = `Version ${app.getVersion()}`;
        mainWin.webContents.executeJavaScript(`
            (() => {
                let el = document.getElementById("app-version");
                if (!el) {
                    el = document.createElement("div");
                    el.id = "app-version";
                    Object.assign(el.style, {
                        position: "fixed",
                        left: "14px",
                        bottom: "10px",
                        zIndex: "500",
                        pointerEvents: "none",
                        userSelect: "none",
                        fontFamily: '"Noto Sans Thai Looped", "Segoe UI", system-ui, sans-serif',
                        fontSize: "0.8rem",
                        fontWeight: "600",
                        color: "rgba(30, 41, 59, 0.55)"
                    });
                    document.body.appendChild(el);
                }
                el.textContent = ${JSON.stringify(versionText)};
            })();
        `).catch(() => {});
    });

    let revealed = false;
    function revealMainWindow() {
        if (revealed || mainWin.isDestroyed()) return;
        revealed = true;
        mainWin.maximize();
        mainWin.show();
        mainWin.focus();
        if (splashWin && !splashWin.isDestroyed()) {
            splashWin.close();
        }
    }

    mainWin.once("ready-to-show", () => {
        const elapsed = Date.now() - splashShownAt;
        const remaining = Math.max(0, SPLASH_MIN_MS - elapsed);
        setTimeout(revealMainWindow, remaining);
    });

    // Safety fallback in case ready-to-show is delayed.
    setTimeout(revealMainWindow, SPLASH_MIN_MS + 3000);

    mainWin.loadURL(startUrl);
}

app.whenReady().then(async () => {
    const started = await startStaticServer();
    staticServer = started.server;
    createAppWindows(started.url);

    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createAppWindows(started.url);
        }
    });
});

app.on("window-all-closed", () => {
    if (staticServer) {
        staticServer.close();
        staticServer = null;
    }
    if (process.platform !== "darwin") {
        app.quit();
    }
});
