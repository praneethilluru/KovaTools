const { app, BrowserWindow, Menu, shell } = require("electron");
const http = require("http");
const fs = require("fs");
const path = require("path");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".mp4": "video/mp4",
};

let server = null;

function resolveStaticFile(outDir, reqUrl) {
  const cleanUrl = (reqUrl || "/").split("?")[0].split("#")[0];
  let rel = decodeURIComponent(cleanUrl).replace(/^\/+/, "");

  const candidates = [];
  if (!rel) {
    candidates.push(path.join(outDir, "index.html"));
  } else {
    candidates.push(path.join(outDir, rel));
    candidates.push(path.join(outDir, `${rel}.html`));
    candidates.push(path.join(outDir, rel, "index.html"));
  }

  for (const filePath of candidates) {
    const resolved = path.resolve(filePath);
    if (!resolved.startsWith(path.resolve(outDir))) continue;
    if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      return resolved;
    }
  }

  const notFound = path.join(outDir, "404.html");
  if (fs.existsSync(notFound)) return notFound;
  return path.join(outDir, "index.html");
}

function startStaticServer(outDir) {
  return new Promise((resolve, reject) => {
    const srv = http.createServer((req, res) => {
      const filePath = resolveStaticFile(outDir, req.url);
      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || "application/octet-stream";

      fs.readFile(filePath, (err, data) => {
        if (err) {
          res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
          res.end("Not found");
          return;
        }
        res.writeHead(200, { "Content-Type": contentType });
        res.end(data);
      });
    });

    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const addr = srv.address();
      resolve({ server: srv, port: addr.port });
    });
  });
}

async function createWindow() {
  const outDir = path.join(__dirname, "..", "out");
  const iconPath = path.join(__dirname, "..", "public", "favicon.ico");

  const started = await startStaticServer(outDir);
  server = started.server;

  Menu.setApplicationMenu(null);

  const win = new BrowserWindow({
    width: 1360,
    height: 880,
    minWidth: 960,
    minHeight: 660,
    title: "KovaTools",
    backgroundColor: "#F7F7F5",
    icon: fs.existsSync(iconPath) ? iconPath : undefined,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("http://127.0.0.1:") || url.startsWith("http://localhost:")) {
      return { action: "allow" };
    }
    shell.openExternal(url);
    return { action: "deny" };
  });

  win.webContents.on("will-navigate", (event, url) => {
    if (
      !url.startsWith(`http://127.0.0.1:${started.port}`) &&
      !url.startsWith("http://localhost:")
    ) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });

  await win.loadURL(`http://127.0.0.1:${started.port}/`);
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (server) {
    server.close();
    server = null;
  }
  if (process.platform !== "darwin") {
    app.quit();
  }
});
