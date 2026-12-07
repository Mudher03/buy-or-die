import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import fs from "node:fs";
import path from "node:path";

const RENDERS = path.resolve(import.meta.dirname, "../renders");

// Serves the episode MP4s straight from ../renders (read-only) and lists what is there,
// so a newly rendered episode shows up without a restart.
function episodes() {
  const list = () => {
    let files = [];
    try { files = fs.readdirSync(RENDERS); } catch { return []; }
    const out = [];
    for (let ep = 1; ep <= 11; ep++) {
      const tag = `EP${String(ep).padStart(2, "0")}`;
      const mp4 = files.find((f) => f.startsWith(tag + "_") && f.endsWith(".mp4"));
      let chapters = [];
      try {
        chapters = fs.readFileSync(path.join(RENDERS, `${tag}_chapters.txt`), "utf8").split("\n").map((l) => l.match(/^\s*(\d+):(\d\d)\s+(.+)$/)).filter(Boolean).map((m) => ({ t: +m[1] * 60 + +m[2], label: m[3].trim() }));
      } catch { /* no chapters yet */ }
      out.push({ ep, file: mp4 || null, chapters });
    }
    return out;
  };
  return {
    name: "buy-or-die-episodes",
    // Static build (GitHub Pages): the episode list becomes a plain file next to the site.
    generateBundle() { this.emitFile({ type: "asset", fileName: "episodes.json", source: JSON.stringify(list()) }); },
    configureServer(server) {
      server.middlewares.use("/api/episodes", (_req, res) => { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(list())); });
      server.middlewares.use("/media", (req, res) => {
        const name = path.basename(decodeURIComponent((req.url || "").split("?")[0]));
        const file = path.join(RENDERS, name);
        if (!name.endsWith(".mp4") || !fs.existsSync(file)) { res.statusCode = 404; return res.end("not found"); }
        const size = fs.statSync(file).size;
        const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || "");
        res.setHeader("Accept-Ranges", "bytes"); res.setHeader("Content-Type", "video/mp4");
        if (m) {
          const start = m[1] ? +m[1] : 0; const end = m[2] ? Math.min(+m[2], size - 1) : size - 1;
          res.statusCode = 206; res.setHeader("Content-Range", `bytes ${start}-${end}/${size}`); res.setHeader("Content-Length", end - start + 1);
          fs.createReadStream(file, { start, end }).pipe(res);
        } else { res.setHeader("Content-Length", size); fs.createReadStream(file).pipe(res); }
      });
    },
  };
}

// PAGES_BASE and MEDIA_BASE are only set for the hosted build; locally the dev server serves both.
const BASE = process.env.PAGES_BASE || "/";
const HOSTED = !!process.env.PAGES_BASE;

export default defineConfig({
  base: BASE,
  define: {
    __EPISODES_URL__: JSON.stringify(HOSTED ? `${BASE}episodes.json` : "/api/episodes"),
    __MEDIA_BASE__: JSON.stringify(process.env.MEDIA_BASE || "/media/"),
  },
  plugins: [react(), tailwind(), episodes()],
  server: { port: 5173, proxy: { "/ollama": { target: "http://localhost:11434", changeOrigin: true, rewrite: (p) => p.replace(/^\/ollama/, ""), timeout: 180000 } } },
  test: { environment: "node", include: ["tests/**/*.test.js"] },
});
