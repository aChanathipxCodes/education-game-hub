const http = require("http");
const fs = require("fs");
const path = require("path");
const { app, BrowserWindow, Menu } = require("electron");

const APP_ROOT = path.resolve(__dirname, "..");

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

function createWindow(startUrl) {
    Menu.setApplicationMenu(null);

    const win = new BrowserWindow({
        width: 1200,
        height: 820,
        minWidth: 820,
        minHeight: 600,
        title: "ศูนย์เกมการเรียนรู้",
        backgroundColor: "#fff9ec",
        icon: path.join(APP_ROOT, "assets", "icons", "step_order.png"),
        autoHideMenuBar: true,
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    win.loadURL(startUrl);

    // Block opening external websites inside the app window.
    win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
}

app.whenReady().then(async () => {
    const started = await startStaticServer();
    staticServer = started.server;
    createWindow(started.url);

    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow(started.url);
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
