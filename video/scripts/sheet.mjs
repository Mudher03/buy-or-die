// Contact sheet of review frames: node scripts/sheet.mjs 4 [beatIndex,...|all] [frac]
import fs from "fs"; import { execSync } from "child_process";
const n = String(process.argv[2]).padStart(2, "0"); const ep = JSON.parse(fs.readFileSync(`src/gen/ep${n}.json`, "utf8"));
const sel = process.argv[3] && process.argv[3] !== "all" ? process.argv[3].split(",").map(Number) : ep.beats.map((_, i) => i);
const frac = Number(process.argv[4] ?? 0.8); const dir = `../review/ep${n}`; fs.mkdirSync(dir, { recursive: true });
const frames = sel.map((i) => { const b = ep.beats[i]; return Math.min(ep.total - 1, b.start + Math.floor(b.dur * frac)); });
execSync(`rm -f ${dir}/f-*.jpeg`);
for (let k = 0; k < frames.length; k += 1) execSync(`npx remotion still EP${n} ${dir}/f-${String(k).padStart(3, "0")}.jpeg --frame=${frames[k]} --scale=0.4 --image-format=jpeg --jpeg-quality=80 --log=error`, { stdio: "inherit" });
const pages = Math.ceil(frames.length / 9);
for (let p = 0; p < pages; p++) execSync(`ffmpeg -y -loglevel error -start_number ${p * 9} -i ${dir}/f-%03d.jpeg -frames:v 1 -vf "tile=3x3:padding=6:color=white" ${dir}/sheet${p}_${process.argv[4] ?? "80"}.jpeg`);
console.log(pages, "sheets", frames.join(","));
