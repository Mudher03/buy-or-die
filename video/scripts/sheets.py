"""Build one-page printable study sheets: sheets/EPxx.pdf (key terms + one diagram). Run after `npx tsx scripts/dump.ts`."""
import json, subprocess, html, os, sys, re
from pypdf import PdfReader
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
D = json.load(open("/private/tmp/claude-501/s/252757035104/scratchpad/dump.json"))
X = D["data"]
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
e = lambda s: html.escape(re.sub(r"[\U0001F000-\U0001FAFF☀-➿️‍]", "", str(s)).strip())
box = lambda t, sub="", w="": f'<div class="bx" style="{w}"><b>{e(t)}</b>{"<br>" + e(sub) if sub else ""}</div>'
def table(head, rows): return "<table><tr>" + "".join(f"<th>{e(h)}</th>" for h in head) + "</tr>" + "".join("<tr>" + "".join(f"<td>{e(c)}</td>" for c in r) + "</tr>" for r in rows) + "</table>"

def diagram(n):
    if n == 1: return "Two systems of thinking (Kahneman)", '<div class="row">' + box("SYSTEM 1", "fast · instinctive · emotional · automatic · unconscious · works by association. Guides most of our choices. Example: 2 + 2", "flex:1") + '<div class="vs">vs</div>' + box("SYSTEM 2", "slow · logical · deliberate · effortful · forward-thinking. Example: 17 × 24", "flex:1") + '</div><div class="row">' + box("HOMO economicus", "the old model: fully rational, all-knowing. WRONG.", "flex:1") + '<div class="vs">vs</div>' + box("HOMER economicus", "the real us: not rational, doesn't know everything, little thought for the future.", "flex:1") + "</div>"
    if n == 2: g = X["GENS"]; return "Four generations (McKinsey)", table([""] + [f'{x["name"]} {x["years"]}' for x in g], [[lab] + [x["rows"][i] for x in g] for i, lab in enumerate(["Context", "Behavior", "Consumption"])])
    if n == 3: return "Value proposition canvas (6 elements) and empathy map", '<div class="row">' + '<div class="bx" style="flex:1"><b>COMPANY SIDE (square)</b><br>Products &amp; services<br>Gain creators<br>Pain relievers</div><div class="vs">⇄</div><div class="bx round" style="flex:1"><b>CUSTOMER SIDE (circle)</b><br>Customer jobs<br>Gains<br>Pains</div>' + '<div class="bx" style="flex:1.2"><b>EMPATHY MAP</b><table class="q"><tr><td>SAYS</td><td>THINKS</td></tr><tr><td>DOES</td><td>FEELS</td></tr></table></div></div>'
    if n == 4:
        t = {x["term"]: x for x in D["4"]["terms"]}
        return "The segmentation tree", '<div class="bx c" style="width:40%;margin:0 auto"><b>SEGMENTATION</b></div><div class="c">│</div><div class="row">' + "".join(box(k, t[k]["def"].split(":")[0] if k != "GEOGRAPHIC" else "Location", "flex:1") for k in ["GEOGRAPHIC", "DEMOGRAPHIC", "PSYCHOGRAPHIC", "BEHAVIORAL", "TECHNOGRAPHIC"]) + '</div><p class="n">Psycho = the mind. Behavior = the wallet.</p>'
    if n == 5: return "From stimulus to memory", '<div class="row">' + '<div class="vs">→</div>'.join(box(s["name"], s["def"], "flex:1") for s in X["STAGES"]) + "</div>" + table(["Memory", "What it is", "Capacity", "Duration"], [[m["name"], m["what"], m["cap"], m["dur"]] for m in X["MEM"]])
    if n == 6: return "Perceptual map + the 8 positioning dimensions", '<div class="row"><svg viewBox="0 0 300 200" style="flex:1;max-height:48mm"><path d="M30 10 V175 H290" stroke="#222" stroke-width="2" fill="none"/><path d="M160 10 V175 M30 92 H290" stroke="#999" stroke-dasharray="4 4"/><text x="150" y="195" font-size="11">attribute 1 (e.g. price) →</text><text x="12" y="120" font-size="11" transform="rotate(-90 12 120)">attribute 2 (e.g. quality) →</text><circle cx="90" cy="130" r="6"/><circle cx="110" cy="145" r="6"/><circle cx="75" cy="150" r="6"/><circle cx="220" cy="50" r="7" fill="none" stroke="#222" stroke-dasharray="3 2"/><text x="180" y="35" font-size="10">gap = where you want to be</text></svg><div style="flex:1"><ol>' + "".join(f'<li><b>{e(d["name"].title())}</b>: “{e(d["ad"])}”</li>' for d in X["DIMS"]) + '</ol><p class="n">Lazy People Always Pick Cheap Over Useful Quality</p></div></div>'
    if n == 7: return "The 5 perceived risks and the marketer's fix", table(["Risk", "What's at stake", "Most sensitive", "Marketer's fix"], [["1. Monetary (financial)", "Money and property", "People with relatively little income and wealth", "Installments, leasing"], ["2. Functional (performance)", "Other ways to do the job or meet the need", "Practical consumers", "Guarantee, warranty"], ["3. Physical (safety)", "Physical vigor, health and vitality", "The elderly, frail or ill", "Insurance, clear instructions, video tutorials, courses"], ["4. Social", "Self-esteem and self-confidence", "The insecure and uncertain", "One possible fix: social proof, reassuring messaging"], ["5. Psychological", "Affiliations and status", "People lacking self-respect or attractiveness to peers", "One possible fix: justify the purchase, money-back offers"]])
    if n == 8: L = X["LEVELS"][::-1]; return "Maslow's hierarchy of needs", '<div class="pyr">' + "".join(f'<div style="width:{38 + i * 15}%"><b>{e(l["name"])}</b>: {e(l["needs"])} <i>({e(l["prods"])})</i></div>' for i, l in enumerate(L)) + "</div>"
    if n == 9: return "Aaker's 5 dimensions and the 12 archetypes", '<div class="row">' + "".join(box(a["name"], ", ".join(a["facets"]) + (f' · e.g. {a["ex"]}' if a["ex"] else ""), "flex:1") for a in X["AAKER"]) + "</div>" + table(["Archetype", "Symbolizes", "Goal", "Fear", "Example"], [[a[0].title() + (f" ({a[1]})" if a[1] else ""), a[2], a[3], a[4], a[5]] for a in X["ARCH"]])
    if n == 10: return "Two survey methods + two pricing tricks", '<div class="row">' + box("VAN WESTENDORP", "4 questions: too cheap? cheap? expensive? too expensive? → an acceptable price RANGE", "flex:1") + '<div class="vs">vs</div>' + box("GABOR-GRANGER", "Would you buy at €X? At €Y? → demand + the REVENUE-MAXIMIZING price", "flex:1") + '</div><div class="scale"><span>too cheap</span><span>cheap</span><span class="ok">acceptable price range</span><span>expensive</span><span>too expensive</span></div><div class="row">' + box("CHARM PRICING", "ends in 9 or 99 · €9.99 feels much less than €10", "flex:1") + '<div class="vs">vs</div>' + box("PRESTIGE PRICING", "rounded figures · €500, not €499 · feels premium", "flex:1") + "</div>"
    return "", ""

DONT = ["Psychographic vs behavioral vs technographic segmentation", "Utilitarian vs hedonic", "Homo vs Homer economicus; System 1 vs System 2", "Default vs anchoring vs salience", "Product vs message vs situational involvement", "Each of the 5 risks, and the fix for each", "Approach-approach vs approach-avoidance vs avoidance-avoidance", "Sensory vs short-term vs long-term memory", "Aaker dimension vs archetype", "Van Westendorp vs Gabor-Granger; charm vs prestige"]
CSS = """@page{size:A4;margin:10mm 11mm}*{box-sizing:border-box}body{font-family:Helvetica,Arial,sans-serif;font-size:FSpt;line-height:1.25;color:#111;margin:0}
h1{font-size:1.9em;margin:0}h1 small{font-size:.5em;letter-spacing:2px;display:block;color:#555}h2{font-size:1.05em;letter-spacing:1.5px;text-transform:uppercase;border-bottom:2px solid #111;margin:.7em 0 .35em;padding-bottom:2px}
.terms{columns:2;column-gap:7mm}.t{break-inside:avoid;margin-bottom:.45em}.t b{text-transform:uppercase}.t small{color:#555}.t ul{margin:.1em 0 0 1.1em;padding:0}
.row{display:flex;gap:2mm;align-items:stretch;margin:.4em 0}.bx{border:1.5px solid #111;border-radius:6px;padding:4px 6px;font-size:.92em}.round{border-radius:40px;padding:6px 16px}.vs{align-self:center;font-weight:bold}.c{text-align:center}
table{border-collapse:collapse;width:100%;font-size:.88em;margin:.4em 0}td,th{border:1px solid #111;padding:2px 4px;text-align:left;vertical-align:top}th{background:#eee}table.q td{text-align:center;height:2.2em;width:50%}
.pyr div{margin:0 auto 2px;border:1.5px solid #111;padding:3px 6px;text-align:center;font-size:.9em}.n{font-weight:bold;margin:.3em 0}ol{margin:0 0 0 1.3em;padding:0;font-size:.92em}
.scale{display:flex;font-size:.85em;text-align:center}.scale span{flex:1;border:1px solid #111;padding:3px}.scale .ok{flex:2;background:#ddd;font-weight:bold}
.hw{border:1.5px dashed #111;border-radius:6px;padding:5px 8px;margin-top:.6em}.lines{border-bottom:1px solid #999;height:1.9em}.foot{font-size:.75em;color:#555;margin-top:.5em}"""

def page(n, fs, lines):
    ep = D[str(n)]; ttl, dia = diagram(n)
    terms = "".join(f'<div class="t"><b>{e(t["term"])}</b>: {e(t["def"])}' + (f' <small>({e(t["small"])})</small>' if t.get("small") else "") + ("<ul>" + "".join(f"<li>{e(b)}</li>" for b in t["bullets"]) + "</ul>" if t["bullets"] else "") + "</div>" for t in ep["terms"])
    if n == 11: terms = "".join(f'<div class="t"><b>{i + 1}.</b> {e(x)}</div>' for i, x in enumerate(DONT)); kt = "Don't confuse these"
    else: kt = "Key terms"
    conf = "".join('<div class="row">' + '<div class="vs">vs</div>'.join(box(i[0], i[1], "flex:1") for i in c["items"]) + f'</div><p class="n">{e(c["hook"])}</p>' for c in ep["confuse"])
    hw = "".join(f"<div><b>Homework:</b> {e(h)}</div>" for h in ep["homework"])
    body = f'<h1><small>BUY OR DIE · EPISODE {n} · STUDY SHEET</small>{e(ep["title"])}</h1><h2>{kt}</h2><div class="terms">{terms}</div>'
    if dia: body += f"<h2>Diagram: {e(ttl)}</h2>{dia}"
    if conf: body += f"<h2>Don't confuse</h2>{conf}"
    body += f'<div class="hw">{hw}' + '<div class="lines"></div>' * lines + '</div><div class="foot">Rewrite this page by hand. Facts from EXAM_CONTENT.md.</div>'
    return f'<!doctype html><meta charset="utf-8"><title>EP{n:02d}</title><style>{CSS.replace("FS", str(fs))}</style>{body}'

for n in range(1, 12):
    out = f"{ROOT}/sheets/EP{n:02d}.pdf"; h = f"{ROOT}/sheets/html/EP{n:02d}.html"
    for fs, lines in [(11, 6), (10.5, 5), (10, 4), (9.5, 3), (9, 2), (8.5, 1), (8, 0), (7.5, 0), (7, 0)]:
        open(h, "w").write(page(n, fs, lines))
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer", f"--print-to-pdf={out}", "file://" + h], capture_output=True, timeout=120)
        if len(PdfReader(out).pages) == 1: break
    print(n, fs, lines, len(PdfReader(out).pages))
