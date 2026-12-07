// Diagrams for the Slides and Notes screens. Every word of course content comes from content.json;
// only layout labels (At stake, Fix, You…) are written here. Colors are theme variables, so the
// same diagram works on the dark slides and on the light notes sheet.
import React from "react";
import { ArrowRight, ArrowDown, CheckSquare, Tag, Star, Check, X } from "@phosphor-icons/react";
import { T, G, termsIn } from "../lib/content";

const ACC = ["var(--color-mo)", "var(--color-sage)", "var(--color-agency)", "var(--color-good)", "var(--color-pink)", "var(--color-gold)", "var(--color-rush)"];
const acc = (i) => ACC[i % ACC.length];
const tint = (c, pct = 14) => `color-mix(in oklab, ${c} ${pct}%, transparent)`;
const rise = (i, style) => ({ style: { "--i": i, ...style } });
const group = (g) => termsIn().filter((t) => t.group === g);
const byOrder = (g) => group(g).sort((a, b) => (a.order || 0) - (b.order || 0));
const Lbl = ({ children }) => <span className="block text-[11px] font-bold uppercase tracking-wide text-dim">{children}</span>;
const Ex = ({ t }) => (t.exFull || t.ex ? <p className="text-dim text-[14px] mt-2"><span className="font-bold">Example:</span> {t.exFull || t.ex}</p> : null);
const Box = ({ i = 0, color, className = "", children }) => (
  <div className={`rise rounded-2xl border-2 p-4 ${className}`} {...rise(i, { borderColor: color || "color-mix(in oklab, var(--color-ink) 14%, transparent)", background: color ? tint(color, 10) : undefined })}>{children}</div>
);
const Name = ({ children, color, className = "" }) => <h3 className={`text-lg leading-tight ${className}`} style={color ? { color } : undefined}>{children}</h3>;

// ── Generic: one card per term, definition word for word.
export function TermCards({ terms, compact }) {
  const n = terms.length; const cols = n === 1 ? "" : n === 3 ? "md:grid-cols-3" : n >= 5 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";
  return (
    <div className={`grid gap-3 ${cols}`}>
      {terms.map((t, i) => (
        <Box key={t.id} i={i} color={acc(i)}>
          <Name>{t.name}</Name>
          {t.nodef ? <p className="text-dim text-[14px] mt-1.5">{t.def || t.note || "A list item to know by name."}</p> : <p className={`mt-1.5 ${n <= 2 && !compact ? "text-[17px]" : "text-[15px]"} leading-snug`}>{t.def}</p>}
          {t.def2 ? <p className="mt-2 text-[15px] leading-snug">{t.def2}</p> : null}
          {t.note && !t.nodef ? <p className="text-dim text-[14px] mt-2">{t.note}</p> : null}
          {compact ? null : <Ex t={t} />}
          {t.raise && !compact ? <div className="mt-2"><Lbl>Ways to raise it</Lbl><p className="text-[14px] leading-snug">{t.raise}</p></div> : null}
        </Box>
      ))}
    </div>
  );
}

// ── Look-alike terms side by side with the hook line.
export function Versus({ ids, hook, compact }) {
  const terms = ids.map((id) => T[id]);
  return (
    <div>
      <div className={`grid gap-3 ${terms.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}>
        {terms.map((t, i) => (
          <Box key={t.id} i={i} color={acc(i)}>
            <Name>{t.name}</Name>
            <p className="mt-1.5 text-[15px] leading-snug">{t.def}</p>
            {compact ? null : <Ex t={t} />}
          </Box>
        ))}
      </div>
      {hook ? <p className="rise mt-3 rounded-2xl bg-bg3 px-4 py-3 font-display font-extrabold text-[17px] text-center" {...rise(terms.length)}>{hook}</p> : null}
    </div>
  );
}

// ── System 1 vs System 2
export function SystemSplit({ compact }) {
  const [a, b] = [T.sys1, T.sys2];
  return (
    <div className="grid sm:grid-cols-[1fr_auto_1fr] print:grid-cols-[1fr_auto_1fr] gap-3 items-stretch">
      <Box i={0} color="var(--color-rush)"><Name>{a.name}</Name>{compact ? null : <p className="mt-1.5 text-[16px] leading-snug">{a.def}</p>}<Ex t={a} /></Box>
      <div className="rise grid place-items-center font-display font-extrabold text-dim" {...rise(1)} aria-hidden>vs</div>
      <Box i={2} color="var(--color-sage)"><Name>{b.name}</Name>{compact ? null : <p className="mt-1.5 text-[16px] leading-snug">{b.def}</p>}<Ex t={b} /></Box>
    </div>
  );
}

// ── The three nudge types, each with a tiny picture of the idea.
export function NudgeTrio({ compact }) {
  const pics = {
    default: <span className="inline-flex items-center gap-2 font-bold"><CheckSquare size={26} weight="fill" color="var(--color-good)" /> <span className="h-2.5 w-20 rounded-full bg-bg4" /></span>,
    anchoring: <span className="inline-flex items-center gap-2"><Tag size={24} weight="fill" color="var(--color-mo)" /><span className="h-2.5 w-10 rounded-full bg-bg4 relative"><span className="absolute inset-x-[-3px] top-1/2 h-0.5 bg-rush" /></span><ArrowRight size={16} weight="bold" /><span className="h-2.5 w-7 rounded-full" style={{ background: "var(--color-mo)" }} /></span>,
    salience: <span className="inline-flex items-end gap-1.5"><span className="h-6 w-6 rounded-md bg-bg4" /><span className="h-9 w-8 rounded-md grid place-items-center border-2" style={{ borderColor: "var(--color-gold)", background: tint("var(--color-gold)", 25) }}><Star size={16} weight="fill" color="var(--color-gold)" /></span><span className="h-6 w-6 rounded-md bg-bg4" /></span>,
  };
  return (
    <div className="grid md:grid-cols-3 print:grid-cols-3 gap-3">
      {group("nudges").map((t, i) => (
        <Box key={t.id} i={i} color={acc(i)}>
          {compact ? null : <div className="h-10 flex items-center" aria-hidden>{pics[t.id]}</div>}
          <Name className="mt-1">{t.name}</Name>
          {compact ? null : <p className="mt-1.5 text-[15px] leading-snug">{t.def}</p>}
          <Ex t={t} />
        </Box>
      ))}
    </div>
  );
}

// ── Generations on a timeline
export function GenTimeline({ compact }) {
  const gens = group("gens");
  return (
    <div className="relative">
      <div className="hidden lg:block absolute left-[6%] right-[6%] top-[19px] h-1 rounded-full bg-bg4" aria-hidden />
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-4 gap-3">
        {gens.map((t, i) => (
          <li key={t.id} className="rise relative" {...rise(i)}>
            <div className="flex lg:justify-center mb-2"><span className="num relative inline-flex items-center h-10 px-3.5 rounded-full border-2 font-display font-extrabold bg-bg2" style={{ borderColor: acc(i) }}>{t.years}</span></div>
            <div className="rounded-2xl border-2 p-3.5 h-[calc(100%-48px)]" style={{ borderColor: acc(i), background: tint(acc(i), 10) }}>
              <Name>{t.name}</Name>
              {compact ? null : (
                <dl className="mt-2 space-y-2">{t.labels.map((l, k) => <div key={l}><dt><Lbl>{l}</Lbl></dt><dd className="text-[14.5px] leading-snug">{t.d[k]}</dd></div>)}</dl>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

// ── Segmentation tree: one root, five bases
export function SegTree({ compact }) {
  const root = T.segmentation; const bases = group("segbases");
  return (
    <div>
      <div className="rise flex justify-center" {...rise(0)}>
        <div className="rounded-2xl border-2 px-5 py-3 text-center max-w-[440px]" style={{ borderColor: "var(--color-mo)", background: tint("var(--color-mo)", 14) }}>
          <Name>{root.name}</Name>{compact ? null : <p className="text-[15px] leading-snug mt-1">{root.def}</p>}
        </div>
      </div>
      <div className="mx-auto w-0.5 h-5 bg-bg4" aria-hidden />
      <div className="relative">
        <div className="hidden lg:block absolute top-0 left-[10%] right-[10%] h-0.5 bg-bg4" aria-hidden />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-5 print:grid-cols-5 gap-3">
          {bases.map((t, i) => (
            <li key={t.id} className="rise" {...rise(i + 1)}>
              <div className="hidden lg:block mx-auto w-0.5 h-4 bg-bg4" aria-hidden />
              <div className="rounded-2xl border-2 p-3.5 h-full lg:h-[calc(100%-16px)]" style={{ borderColor: acc(i), background: tint(acc(i), 10) }}>
                <Name className="!text-[16px]">{t.name}</Name>
                {compact ? null : <p className="mt-1.5 text-[14px] leading-snug">{t.def}</p>}
                {compact ? null : <Ex t={t} />}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ── The 6 stages of perception as an arrow chain
export function PerceptionFlow({ compact }) {
  const st = byOrder("stages");
  return (
    <ol className="flex flex-col lg:flex-row lg:items-stretch print:flex-row print:items-stretch gap-1.5">
      {st.map((t, i) => (
        <React.Fragment key={t.id}>
          {i ? <li aria-hidden className="rise grid place-items-center text-dim shrink-0" {...rise(i)}><ArrowRight size={20} weight="bold" className="hidden lg:block print:block" /><ArrowDown size={18} weight="bold" className="lg:hidden print:hidden" /></li> : null}
          <li className="rise flex-1 min-w-0 rounded-2xl border-2 p-3" {...rise(i, { borderColor: acc(i), background: tint(acc(i), 10) })}>
            <span className="num grid place-items-center w-6 h-6 rounded-full bg-bg4 text-[12px] font-bold mb-1.5">{t.order}</span>
            <h3 className="text-[15px] leading-tight">{t.short || t.name}</h3>
            {t.def && !compact ? <p className="mt-1 text-[13.5px] leading-snug">{t.def}</p> : null}
          </li>
        </React.Fragment>
      ))}
    </ol>
  );
}

// ── Memory: sensory → attention gate → short-term → elaborative rehearsal → long-term
export function MemoryBoxes({ compact }) {
  const flow = (G.orderSets.find((s) => s.id === "memflow")?.items || ["sensorymem", "attgate", "stm", "elab", "ltm"]).map((id) => T[id]);
  const chunk = T.chunking; let b = 0;
  return (
    <div>
      <ol className="flex flex-col lg:flex-row lg:items-stretch print:flex-row print:items-stretch gap-2">
        {flow.map((t, i) => t.group === "memory" ? (
          <li key={t.id} className="rise flex-[1.5] min-w-0 rounded-2xl border-2 p-3.5" {...rise(i, { borderColor: acc(b), background: tint(acc(b++), 10) })}>
            <Name className="!text-[16px]">{t.name}</Name>
            <dl className="mt-2 space-y-1.5">{t.labels.map((l, k) => <div key={l}><dt><Lbl>{l}</Lbl></dt><dd className="text-[14px] leading-snug">{t.d[k]}</dd></div>)}</dl>
          </li>
        ) : (
          <li key={t.id} className="rise flex-1 min-w-0 flex flex-col items-center justify-center text-center px-1 py-1" {...rise(i)}>
            <span className="font-display font-extrabold text-[14px] leading-tight">{t.name}</span>
            <ArrowRight size={22} weight="bold" className="hidden lg:block print:block my-1 text-dim" aria-hidden /><ArrowDown size={20} weight="bold" className="lg:hidden print:hidden my-1 text-dim" aria-hidden />
            {compact ? null : <span className="text-[13px] leading-snug text-dim">{t.def}</span>}
          </li>
        ))}
      </ol>
      {compact ? null : <p className="rise mt-3 rounded-2xl bg-bg3 px-4 py-3 text-[15px]" {...rise(5)}><span className="font-display font-extrabold">{chunk.name}:</span> {chunk.def}</p>}
    </div>
  );
}

// ── Perceptual map with the invented brands from the first Map It puzzle
const QUAD = { TL: [0.25, 0.25], TR: [0.75, 0.25], BL: [0.25, 0.75], BR: [0.75, 0.75] };
export function PerceptualMap({ compact }) {
  const m = G.maps[0]; const W = 420, H = 320, px = 46, py = 30; const iw = W - px * 2, ih = H - py * 2;
  const at = (q) => [px + QUAD[q][0] * iw, py + QUAD[q][1] * ih];
  const [gx, gy] = at(m.gap);
  return (
    <div className={`grid gap-4 items-center ${compact ? "" : "lg:grid-cols-[minmax(0,460px)_1fr]"}`}>
      <svg viewBox={`0 0 ${W} ${H}`} className={`w-full ${compact ? "max-w-[300px] mx-auto" : ""}`} role="img" aria-label={`Perceptual map. Across: ${m.x.join(" to ")}. Up: ${m.y.join(" to ")}. ${m.brands.map((b) => b[0]).join(", ")} are placed, and one corner is empty.`} style={{ color: "var(--color-ink)" }}>
        <g className="rise" {...rise(0)}>
          <rect x={px} y={py} width={iw} height={ih} rx="12" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
          <line x1={px} y1={H / 2} x2={W - px} y2={H / 2} stroke="currentColor" strokeOpacity="0.55" strokeWidth="2" />
          <line x1={W / 2} y1={py} x2={W / 2} y2={H - py} stroke="currentColor" strokeOpacity="0.55" strokeWidth="2" />
          <text x={px + 4} y={H / 2 + 16} fontSize="12" fontWeight="700" fill="currentColor" opacity="0.8">{m.x[0]}</text>
          <text x={W - px - 4} y={H / 2 + 16} fontSize="12" fontWeight="700" fill="currentColor" opacity="0.8" textAnchor="end">{m.x[1]}</text>
          <text x={W / 2} y={py - 9} fontSize="12" fontWeight="700" fill="currentColor" opacity="0.8" textAnchor="middle">{m.y[1]}</text>
          <text x={W / 2} y={H - py + 19} fontSize="12" fontWeight="700" fill="currentColor" opacity="0.8" textAnchor="middle">{m.y[0]}</text>
        </g>
        {m.brands.map(([name, q], i) => { const [x, y] = at(q); return (
          <g key={name} className="rise" {...rise(i + 1)}>
            <circle cx={x} cy={y - 8} r="9" fill={acc(i)} stroke="currentColor" strokeOpacity="0.5" strokeWidth="2" />
            <text x={x} y={y + 20} fontSize="14" fontWeight="800" fill="currentColor" textAnchor="middle">{name}</text>
          </g>); })}
        <g className="rise" {...rise(m.brands.length + 1)}>
          <circle cx={gx} cy={gy} r="34" fill="none" stroke="var(--color-good)" strokeWidth="3" strokeDasharray="7 6" />
          <text x={gx} y={gy + 5} fontSize="14" fontWeight="800" fill="currentColor" textAnchor="middle">Gap</text>
        </g>
      </svg>
      <ul className="space-y-2">
        {compact ? null : m.brands.map(([name, , clue], i) => <li key={name} className="rise text-[15px] leading-snug" {...rise(i + 1)}><span className="font-display font-extrabold" style={{ color: acc(i) }}>{name}</span> {clue}</li>)}
        <li className="rise text-[15px] leading-snug" {...rise(m.brands.length + 1)}><span className="font-display font-extrabold">Gap:</span> {m.gapText}</li>
      </ul>
    </div>
  );
}

// ── The 5 perceived risks
export function RiskCards({ compact }) {
  const risks = group("risks");
  if (compact) return (
    <table className="w-full text-left text-[13px] border-collapse">
      <thead><tr>{["Risk", "At stake", "Who is sensitive", "Fix"].map((h) => <th key={h} className="border-b-2 border-ink/20 py-1 pr-2 font-bold">{h}</th>)}</tr></thead>
      <tbody>{risks.map((t) => <tr key={t.id} className="align-top"><th scope="row" className="border-b border-ink/15 py-1 pr-2 font-bold">{t.short}</th><td className="border-b border-ink/15 py-1 pr-2">{t.atStake}</td><td className="border-b border-ink/15 py-1 pr-2">{t.sensitive}</td><td className="border-b border-ink/15 py-1">{t.fixText}</td></tr>)}</tbody>
    </table>
  );
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
      {risks.map((t, i) => (
        <Box key={t.id} i={i} color={acc(i)} className="!p-3.5">
          <Name className="!text-[16px]">{t.name}</Name>
          <dl className="mt-2 space-y-2 text-[14px] leading-snug">
            <div><dt><Lbl>At stake</Lbl></dt><dd>{t.atStake}</dd></div>
            <div><dt><Lbl>Who is sensitive</Lbl></dt><dd>{t.sensitive}</dd></div>
            <div><dt><Lbl>Typical purchases</Lbl></dt><dd>{t.purchases}</dd></div>
            <div className="rounded-xl bg-bg3 px-2.5 py-2"><dt><Lbl>Fix</Lbl></dt><dd className="font-bold">{t.fixText}</dd></div>
          </dl>
        </Box>
      ))}
    </div>
  );
}

// ── Maslow: five steps, bottom to top
const TIER = { "basic needs": "var(--color-mo)", "psychological needs": "var(--color-sage)", "self-fulfillment": "var(--color-agency)" };
export function MaslowPyramid({ compact }) {
  const tiers = byOrder("maslow").reverse();
  return (
    <ol className="flex flex-col items-center gap-1.5" aria-label="Maslow's hierarchy, top to bottom">
      {tiers.map((t, i) => (
        <li key={t.id} className="rise rounded-xl border-2 px-3 py-2 text-center" {...rise(tiers.length - i, { width: `${60 + i * 10}%`, borderColor: TIER[t.tier], background: tint(TIER[t.tier] || acc(i), 12) })}>
          <div className="flex flex-wrap items-baseline justify-center gap-x-2"><h3 className="text-[16px] leading-tight">{t.name}</h3><span className="text-[12px] font-bold text-dim">{t.tier}</span></div>
          {compact ? null : <p className="text-[14px] leading-snug mt-0.5">{t.def}</p>}
          <p className="text-[13px] leading-snug text-dim"><span className="font-bold">Products:</span> {t.products}</p>
        </li>
      ))}
    </ol>
  );
}

// ── The three motivational conflicts as arrows
function ConflictPic({ id }) {
  const good = "var(--color-good)", bad = "var(--color-rush)";
  const Goal = ({ x, c, sign }) => (<g><circle cx={x} cy="34" r="17" fill={tint(c, 22)} stroke={c} strokeWidth="2.5" /><text x={x} y="41" fontSize="22" fontWeight="800" textAnchor="middle" fill="currentColor">{sign}</text></g>);
  const You = ({ x = 120 }) => (<g><rect x={x - 22} y="20" width="44" height="28" rx="14" fill="none" stroke="currentColor" strokeWidth="2.5" /><text x={x} y="39" fontSize="13" fontWeight="800" textAnchor="middle" fill="currentColor">You</text></g>);
  const Arrow = ({ x1, x2, c, y = 34 }) => { const d = x2 > x1 ? 1 : -1; return <g stroke={c} strokeWidth="3" strokeLinecap="round" fill="none"><line x1={x1} y1={y} x2={x2} y2={y} /><polyline points={`${x2 - 7 * d},${y - 6} ${x2},${y} ${x2 - 7 * d},${y + 6}`} /></g>; };
  const label = { "c-appapp": "You are pulled toward two plus goals.", "c-appavo": "One goal pulls you in and pushes you away.", "c-avoavo": "You are pushed away from two minus goals." }[id];
  return (
    <svg viewBox="0 0 240 68" className="w-full max-w-[260px]" role="img" aria-label={label} style={{ color: "var(--color-ink)" }}>
      {id === "c-appapp" ? <><Goal x={24} c={good} sign="+" /><Arrow x1={94} x2={48} c={good} /><You /><Arrow x1={146} x2={192} c={good} /><Goal x={216} c={good} sign="+" /></> : null}
      {id === "c-appavo" ? <><You x={50} /><Arrow x1={78} x2={150} c={good} y={26} /><Arrow x1={150} x2={78} c={bad} y={44} /><g><circle cx="186" cy="34" r="24" fill={tint(good, 14)} stroke="currentColor" strokeOpacity="0.5" strokeWidth="2.5" /><text x="177" y="41" fontSize="20" fontWeight="800" textAnchor="middle" fill="currentColor">+</text><text x="196" y="41" fontSize="20" fontWeight="800" textAnchor="middle" fill="currentColor">−</text></g></> : null}
      {id === "c-avoavo" ? <><Goal x={24} c={bad} sign="−" /><Arrow x1={48} x2={94} c={bad} /><You /><Arrow x1={192} x2={146} c={bad} /><Goal x={216} c={bad} sign="−" /></> : null}
    </svg>
  );
}
export function ConflictArrows({ compact }) {
  return (
    <div className="grid md:grid-cols-3 print:grid-cols-3 gap-3">
      {group("conflicts").map((t, i) => (
        <Box key={t.id} i={i} color={acc(i)}>
          <ConflictPic id={t.id} />
          <Name className="mt-1.5">{t.name}</Name>
          {compact ? null : <p className="mt-1.5 text-[15px] leading-snug">{t.def}</p>}
          <Ex t={t} />
        </Box>
      ))}
    </div>
  );
}

// ── Aaker's 5 dimensions
export function AakerFive({ compact }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 print:grid-cols-5 gap-3">
      {group("aaker").map((t, i) => (
        <Box key={t.id} i={i} color={acc(i)} className="!p-3.5">
          <Name className="!text-[16px]">{t.name}</Name>
          {compact ? null : <p className="mt-1.5 text-[14.5px] leading-snug">{t.def}</p>}
          {t.brand ? <p className="mt-2 text-[13.5px] text-dim"><span className="font-bold">Brand:</span> {t.brand}</p> : null}
        </Box>
      ))}
    </div>
  );
}

// ── The 12 archetypes
export function ArchetypeGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
      {group("archetypes").map((t, i) => (
        <div key={t.id} className="rise rounded-2xl border-2 p-3" {...rise(i, { borderColor: acc(i), background: tint(acc(i), 9) })}>
          <div className="flex items-baseline justify-between gap-2"><h3 className="text-[16px] leading-tight">{t.name}</h3>{t.brand ? <span className="text-[12.5px] font-bold text-dim text-right">{t.brand}</span> : null}</div>
          <dl className="mt-1.5 text-[13.5px] leading-snug space-y-0.5">
            <div><dt className="inline font-bold text-dim">{t.labels[0]}: </dt><dd className="inline">{t.promises}</dd></div>
            <div><dt className="inline font-bold text-dim">{t.labels[1]}: </dt><dd className="inline">{t.desire}</dd></div>
            <div><dt className="inline font-bold text-dim">{t.labels[2]}: </dt><dd className="inline">{t.fear}</dd></div>
          </dl>
        </div>
      ))}
    </div>
  );
}

// ── Van Westendorp (4 questions → a range) and Gabor-Granger (price points → one price)
export function PriceSurveys({ compact }) {
  const vw = T.vanw, gg = T.gabor; const qs = vw.d[1].split(/,\s*/);
  return (
    <div className="grid lg:grid-cols-2 print:grid-cols-2 gap-3">
      <Box i={0} color="var(--color-sage)">
        <Name>{vw.name}</Name>
        {compact ? null : <p className="mt-1.5 text-[15px] leading-snug">{vw.def}</p>}
        <div className="mt-4" role="img" aria-label={`A price line with four questions: ${qs.join(", ")}. ${vw.d[2]}`}>
          <div className="relative h-1.5 rounded-full bg-bg4 mx-2"><ArrowRight size={18} weight="bold" className="absolute -right-3 -top-[6px] text-dim" /></div>
          <ol className="grid grid-cols-4 gap-1 mt-0">
            {qs.map((q, i) => <li key={q} className="rise flex flex-col items-center text-center" {...rise(i + 1)}><span className="w-0.5 h-3 bg-bg4" /><span className="num grid place-items-center w-6 h-6 rounded-full text-[12px] font-bold border-2" style={{ borderColor: "var(--color-sage)" }}>{i + 1}</span><span className="text-[13px] font-bold leading-tight mt-1">{q}</span></li>)}
          </ol>
          <div className="rise mt-3 flex items-center gap-2 rounded-xl px-3 py-2 border-2 border-dashed" {...rise(5, { borderColor: "var(--color-good)" })}><ArrowDown size={18} weight="bold" className="shrink-0" /><span className="text-[14.5px] font-bold">{vw.d[2]}</span></div>
        </div>
      </Box>
      <Box i={1} color="var(--color-mo)">
        <Name>{gg.name}</Name>
        {compact ? null : <p className="mt-1.5 text-[15px] leading-snug">{gg.def}</p>}
        <div className="mt-4" role="img" aria-label={`${gg.d[0]} One price point is picked out: the ${gg.d[2]}.`}>
          <ol className="flex items-end justify-between gap-1.5">
            {[1, 1, 1, 0, 0].map((yes, i) => (
              <li key={i} className="rise flex-1 flex flex-col items-center gap-1" {...rise(i + 1)}>
                <span className={`grid place-items-center w-full h-10 rounded-xl border-2 ${i === 2 ? "" : "border-ink/20"}`} style={i === 2 ? { borderColor: "var(--color-good)", background: tint("var(--color-good)", 18) } : undefined}><Tag size={18} weight="fill" /></span>
                {yes ? <Check size={18} weight="bold" color="var(--color-good)" /> : <X size={18} weight="bold" color="var(--color-rush)" />}
              </li>
            ))}
          </ol>
          <div className="flex justify-between text-[12px] font-bold text-dim mt-1"><span>lower price</span><span>higher price</span></div>
          <div className="rise mt-3 flex items-center gap-2 rounded-xl px-3 py-2 border-2 border-dashed" {...rise(6, { borderColor: "var(--color-good)" })}><ArrowDown size={18} weight="bold" className="shrink-0" /><span className="text-[14.5px] font-bold">{gg.d.slice(1).join(" ").replace(/\s+,/g, ",")}</span></div>
        </div>
      </Box>
    </div>
  );
}

// ── Numbers and quotes
export function BigFacts({ terms }) {
  return (
    <div className={`grid gap-3 ${terms.length > 1 ? "sm:grid-cols-2" : ""}`}>
      {terms.map((t, i) => (
        <Box key={t.id} i={i} color={acc(i)}>
          {t.fact ? <div className="num font-display font-extrabold text-4xl sm:text-5xl" style={{ color: acc(i) }}>{t.blank || t.name}</div> : <Name>{t.name}</Name>}
          <p className="mt-2 text-[17px] leading-snug">{t.def}</p>
          {t.fact && t.blank && t.name !== t.blank ? <p className="text-dim text-[14px] mt-1">{t.name}</p> : null}
        </Box>
      ))}
    </div>
  );
}
export function Quotes({ terms }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {terms.map((t, i) => (
        <figure key={t.id} className="rise rounded-2xl border-2 p-5" {...rise(i, { borderColor: acc(i), background: tint(acc(i), 10) })}>
          <blockquote className="font-display font-extrabold text-xl leading-snug">{t.def}</blockquote>
          <figcaption className="mt-3 text-dim font-bold">{t.name}</figcaption>
        </figure>
      ))}
    </div>
  );
}
// ── A numbered list of names (the 8 positioning dimensions)
export function NameList({ terms }) {
  return (
    <ol className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
      {[...terms].sort((a, b) => (a.order || 0) - (b.order || 0)).map((t, i) => (
        <li key={t.id} className="rise rounded-2xl border-2 p-3 flex items-center gap-2.5" {...rise(i, { borderColor: acc(i), background: tint(acc(i), 10) })}>
          <span className="num grid place-items-center w-7 h-7 rounded-full bg-bg4 text-[13px] font-bold shrink-0">{i + 1}</span>
          <span className="font-display font-extrabold leading-tight">{t.name}</span>
        </li>
      ))}
    </ol>
  );
}

// Which diagram draws which group. Anything else falls back to TermCards.
export function GroupDiagram({ g, compact }) {
  switch (g.key) {
    case "facts": return <BigFacts terms={g.terms} />;
    case "quotes": return <Quotes terms={g.terms} />;
    case "systems": return <SystemSplit compact={compact} />;
    case "nudges": return <NudgeTrio compact={compact} />;
    case "gens": return <GenTimeline compact={compact} />;
    case "segbases": return <SegTree compact={compact} />;
    case "stages": return <PerceptionFlow compact={compact} />;
    case "memory": return <MemoryBoxes compact={compact} />;
    case "poscore": return <div className="space-y-4"><TermCards terms={g.terms.filter((t) => t.id !== "percmap")} compact={compact} /><TermCards terms={[T.percmap]} compact /><PerceptualMap compact={compact} /></div>;
    case "posdims": return <NameList terms={g.terms} />;
    case "risks": return <RiskCards compact={compact} />;
    case "maslow": return <MaslowPyramid compact={compact} />;
    case "conflicts": return <ConflictArrows compact={compact} />;
    case "aaker": return <AakerFive compact={compact} />;
    case "archetypes": return <ArchetypeGrid />;
    case "survey": return <PriceSurveys compact={compact} />;
    default: return <TermCards terms={g.terms} compact={compact} />;
  }
}
