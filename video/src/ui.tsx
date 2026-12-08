import React from "react";
import { AbsoluteFill } from "remotion";
import { C, WHO_COLOR, WHO_NAME } from "./theme";
import { HEAD, BODY } from "./fonts";
import { Char } from "./chars";
import { Bg } from "./bg";
import { at, ease, lin, pop, slam, speak } from "./anim";
import type { GBeat, GEpisode } from "./types";

export type BP<T = GBeat> = { b: T; f: number; ep: GEpisode };
const K = C.line;
export const outline = (c = K, w = 6) => `${w}px solid ${c}`;
export const shadow = "0 10px 0 rgba(0,0,0,.45)";

export const Stage: React.FC<{ children?: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;

/** Word-by-word captions in the lower third, current word in the speaker's colour. */
export const Captions: React.FC<{ b: GBeat; f: number }> = ({ b, f }) => {
  const s = speak(b, f);
  const l = s.line;
  if (!l || !l.cap || s.since > l.dur + 8) return null;
  const toks = l.text.split(/\s+/).filter(Boolean);
  const T = Math.max(1, l.words.length);
  const cur = s.wi < 0 ? 0 : Math.min(toks.length - 1, Math.floor(((s.wi + 0.5) * toks.length) / T));
  // page the caption into chunks of up to 9 words
  const per = 9; const page = Math.floor(cur / per);
  const chunk = toks.slice(page * per, page * per + per);
  const col = WHO_COLOR[l.who] ?? C.ink;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 44, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: K, background: col, padding: "4px 18px", borderRadius: 12, border: outline(K, 4), scale: String(pop(s.since, 0, 8)) }}>{WHO_NAME[l.who]}</div>
      <div style={{ maxWidth: 1500, textAlign: "center", fontFamily: BODY, fontWeight: 700, fontSize: 50, lineHeight: 1.2, color: C.ink, background: "rgba(11,9,21,.86)", padding: "14px 34px", borderRadius: 22, border: outline(K, 5) }}>
        {chunk.map((w, i) => {
          const gi = page * per + i;
          return <span key={i} style={{ color: gi === cur ? col : gi < cur ? C.ink : "rgba(245,241,255,.55)", marginRight: 13, display: "inline-block", scale: gi === cur ? "1.08" : "1" }}>{w}</span>;
        })}
      </div>
    </div>
  );
};

const Flame: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <svg width={size} height={size * 1.2} viewBox="-50 -120 100 124"><path d="M 0 -116 Q 30 -80 40 -56 Q 50 -30 40 -12 Q 28 2 0 2 Q -28 2 -40 -12 Q -52 -34 -30 -66 Q -26 -44 -14 -52 Q -16 -90 0 -116 Z" fill={C.rush} stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d="M 0 -56 Q 20 -36 20 -20 Q 18 -6 0 -6 Q -18 -6 -20 -20 Q -20 -34 0 -56 Z" fill={C.mo} /></svg>
);
export const Streak: React.FC<{ n: number; bump?: number }> = ({ n, bump = 1 }) => (
  <div style={{ position: "absolute", top: 40, right: 50, display: "flex", alignItems: "center", gap: 10, background: C.bg2, border: outline(), borderRadius: 26, padding: "8px 26px 8px 16px", boxShadow: shadow, scale: String(bump) }}>
    <Flame /><span style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 60, color: C.gold }}>{n}</span>
  </div>
);

const Burst: React.FC<{ color: string; f: number }> = ({ color, f }) => (
  <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
    <rect width={1920} height={1080} fill={C.bg} />
    <g transform={`translate(960 540) rotate(${f / 4})`}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d="M 0 0 L -120 -1400 L 120 -1400 Z" fill={color} opacity={i % 2 ? 0.16 : 0.07} transform={`rotate(${i * 22.5})`} />)}</g>
  </svg>
);

export const TitleCard: React.FC<BP> = ({ f, ep }) => {
  const [sx, sy] = slam(f, 8);
  return (
    <AbsoluteFill>
      <Burst color={ep.accent} f={f} />
      <div style={{ position: "absolute", left: 110, top: 150, width: 1180, display: "flex", flexDirection: "column", gap: 34, alignItems: "flex-start" }}>
        <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 40, letterSpacing: 6, color: C.ink, opacity: ease(f, 0, 8) }}>BUY OR DIE</div>
        <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 64, color: K, background: ep.accent, border: outline(), borderRadius: 20, padding: "6px 30px", boxShadow: shadow, scale: String(pop(f, 2, 10)), rotate: "-3deg" }}>EPISODE {ep.ep}</div>
        <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: ep.title.length > 26 ? 120 : 140, lineHeight: 1.0, color: C.ink, textTransform: "uppercase", transformOrigin: "left center", scale: `${sx} ${sy}`, textShadow: `8px 8px 0 ${K}, 0 0 60px ${ep.accent}66` }}>{ep.title}</div>
      </div>
      <Stage><Char who="MO" pose={ep.pose ?? "shocked"} frame={f} x={1560 + (1 - ease(f, 4, 14)) * 500} y={1010} scale={1.75} /></Stage>
    </AbsoluteFill>
  );
};

/** Term card: term slams in, definition appears word by word with the narrator, then everything holds still. */
export const TermCard: React.FC<BP<Extract<GBeat, { t: "term" }>>> = ({ b, f, ep }) => {
  const s = speak(b, f);
  const l0 = b.lines[0];
  const termWords = b.term.split(/\s+/).length; const defToks = b.def.split(/\s+/);
  const prog = lin(f, l0.start, l0.start + l0.dur, 0, 1);
  const shown = Math.max(0, Math.ceil(prog * (termWords + defToks.length) - termWords + 0.001));
  const [sx, sy] = slam(f, 2);
  const nb = b.bullets?.length ?? 0;
  const total = b.def.length + (b.bullets ?? []).reduce((a, x) => a + (typeof x === "string" ? x : x.text).length, 0);
  const dense = total > 300;
  const tsize = b.size ?? (dense ? 88 : b.term.length > 30 ? 72 : b.term.length > 20 ? 90 : b.term.length > 13 ? 108 : 130);
  const dsize = dense ? 44 : b.def.length > 190 || nb > 3 || (b.after?.length && b.def.length > 150) ? 40 : b.def.length > 120 || nb > 1 ? 46 : b.def.length < 80 && nb === 0 ? 62 : 52;
  const icons: string[] = (b as any).icons ?? [];
  const iconAt = l0.start + l0.dur + 4;
  const who = b.react;
  const speakerOn = s.who && s.who !== "N";
  const reactWho = speakerOn ? s.who! : who;
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Bg kind="plain" frame={0} accent={ep.accent} />
      <div style={{ position: "absolute", left: 70, top: 60, width: reactWho ? 1400 : 1780, bottom: b.after?.length ? 236 : 60, background: C.bg2, border: outline(K, 8), borderRadius: 40, boxShadow: `0 16px 0 rgba(0,0,0,.5)`, padding: "84px 64px 40px", display: "flex", flexDirection: "column", justifyContent: "center", gap: b.after?.length ? 18 : 26, opacity: ease(f, 0, 6) }}>
        <div style={{ position: "absolute", left: 0, top: 40, width: 18, height: 60, background: ep.accent, borderRadius: "0 12px 12px 0" }} />
        <div style={{ position: "absolute", left: 64, top: 50, fontFamily: HEAD, fontWeight: 800, fontSize: 28, letterSpacing: 5, color: ep.accent }}>TERM · EP {ep.ep}</div>
        <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: tsize, lineHeight: 1.02, color: ep.accent, transformOrigin: "left center", scale: `${sx} ${sy}`, textShadow: `6px 6px 0 ${K}` }}>{b.term}</div>
        <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: dsize, lineHeight: 1.28, color: C.ink }}>
          {defToks.map((w, i) => <span key={i} style={{ opacity: i < shown ? 1 : 0, marginRight: "0.28em", display: "inline-block" }}>{w}</span>)}
        </div>
        {b.bullets?.map((x, i) => {
          const a = at(b, 1 + i); const t = typeof x === "string" ? x : x.text;
          return (
            <div key={i} style={{ display: "flex", gap: 18, alignItems: "flex-start", opacity: ease(f, a, 6), translate: `${(1 - ease(f, a, 8)) * 40}px 0` }}>
              <div style={{ width: 18, height: 18, borderRadius: 9, background: ep.accent, marginTop: dsize * 0.38, flexShrink: 0, border: outline(K, 3) }} />
              <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: dsize - 4, lineHeight: 1.25, color: "#E4DDF8" }}>{t}</div>
            </div>
          );
        })}
        {icons.length ? <div style={{ display: "flex", gap: 30, marginTop: 14, flexWrap: "wrap" }}>{icons.map((e, i) => <div key={i} style={{ fontSize: e.length > 4 ? 40 : dense ? 84 : 104, lineHeight: 1, fontFamily: HEAD, fontWeight: 800, color: C.ink, background: e.length > 4 ? C.bg3 : undefined, border: e.length > 4 ? outline(K, 5) : undefined, borderRadius: 18, padding: e.length > 4 ? "10px 22px" : 0, scale: String(pop(f, iconAt + i * 7, 10)), filter: "drop-shadow(0 6px 0 rgba(0,0,0,.4))" }}>{e}</div>)}</div> : null}
        {b.small ? <div style={{ position: "absolute", left: 64, bottom: 30, fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.dim }}>{b.small}</div> : null}
      </div>
      {reactWho ? <Stage><Char who={reactWho} pose={s.line?.pose ?? (speakerOn ? "talk" : b.pose)} talk={speakerOn ? s.talk : 0} frame={f} x={1690} y={reactWho === "RUSH" || reactWho === "SAGE" ? 820 : 1000} scale={(reactWho === "RUSH" || reactWho === "SAGE" ? 1.5 : 1.25) * pop(f, 6, 10)} flip /></Stage> : null}
      <Captions b={b} f={f} />
    </AbsoluteFill>
  );
};

const Ring: React.FC<{ f: number; start: number; end: number }> = ({ f, start, end }) => {
  const p = lin(f, start, end, 0, 1); const left = Math.max(0, Math.ceil(5 * (1 - p))); const R = 62; const circ = 2 * Math.PI * R;
  const on = f >= start && f < end;
  return (
    <div style={{ width: 160, height: 160, position: "relative", opacity: f < start ? 0.25 : 1 }}>
      <svg viewBox="-80 -80 160 160" style={{ position: "absolute", inset: 0 }}>
        <circle r={R} fill={C.bg2} stroke={K} strokeWidth={22} /><circle r={R} fill="none" stroke="#3A3460" strokeWidth={12} />
        <circle r={R} fill="none" stroke={on ? C.gold : C.good} strokeWidth={12} strokeDasharray={`${circ * (1 - p)} ${circ}`} transform="rotate(-90)" strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 900, fontSize: 72, color: on ? C.gold : C.good, scale: on ? String(1 + 0.18 * (1 - ((f - start) % 30) / 30)) : "1" }}>{f >= end ? "✓" : left}</div>
    </div>
  );
};

/** PAUSE THE MISSION quiz: question, 4 tiles named by the term, 5s countdown, reveal + why, streak +1. */
export const QuizCard: React.FC<BP<Extract<GBeat, { t: "quiz" }>>> = ({ b, f, ep }) => {
  const s = speak(b, f);
  const rev = b.reveal ?? 1e9; const done = f >= rev;
  const qLine = b.lines[b.lines.length - 2];
  const qAt = qLine.start; const cStart = rev - 152;
  const prev = (b.lines.length === 3 && b.lines[0].who === "N") || (b.lines.length === 2 && (b.qIndex ?? 9) <= 2);
  const header = ep.boss ? `BOSS ATTACK ${b.qIndex} / ${ep.quizCount}` : prev && ep.ep !== 12 ? "PREVIOUSLY ON BUY OR DIE" : "PAUSE THE MISSION!";
  const order = b.order ?? [0, 1, 2, 3];
  const shake = done ? 0 : f >= cStart ? Math.sin(f * 1.3) * 1.2 : 0;
  const bossHp = 1 - (b.qIndex! - (done ? 0 : 1)) / ep.quizCount;
  return (
    <AbsoluteFill style={{ background: "#0D0B18" }}>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <rect width={1920} height={1080} fill="#15131F" />
        {Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M ${i * 140 - 700 + ((f * 0.6) % 140)} 1080 l 700 -1080`} stroke="#1D1A2B" strokeWidth={50} />)}
      </svg>
      <div style={{ position: "absolute", left: 70, top: 36, display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 50, color: K, background: prev && !ep.boss ? C.agency : C.rush, border: outline(), borderRadius: 18, padding: "6px 30px", boxShadow: shadow, rotate: "-2deg", scale: String(pop(f, 0, 10)) }}>{header}</div>
      </div>
      {ep.boss ? (
        <div style={{ position: "absolute", left: 760, top: 44, width: 620, height: 56, background: C.bg2, border: outline(), borderRadius: 30, overflow: "hidden" }}>
          <div style={{ width: `${bossHp * 100}%`, height: "100%", background: bossHp < 0.2 ? C.gold : C.rush }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 800, fontSize: 30, color: C.ink, letterSpacing: 3 }}>EXAM BOSS</div>
        </div>
      ) : null}
      <Streak n={done ? b.streak : b.streak - 1} bump={1 + 0.5 * (pop(f, rev + 10, 10) - ease(f, rev + 20, 12))} />
      <div style={{ position: "absolute", left: 70, right: 70, top: 150, display: "flex", gap: 40, alignItems: "center", translate: `${shake}px 0` }}>
        <div style={{ flex: 1, fontFamily: HEAD, fontWeight: 800, fontSize: b.q.length > 95 ? 52 : b.q.length > 60 ? 60 : 68, lineHeight: 1.12, color: C.ink, minHeight: 230, display: "flex", alignItems: "center", opacity: ease(f, qAt - 4, 8), translate: `0 ${(1 - ease(f, qAt - 4, 10)) * 30}px` }}>{b.q}</div>
        <Ring f={f} start={cStart} end={rev} />
      </div>
      <div style={{ position: "absolute", left: ep.boss ? 70 : 330, right: ep.boss ? 420 : 70, top: 430, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
        {order.map((oi, k) => {
          const right = oi === 0; const a = qAt + 14 + k * 5;
          const glow = done && right;
          return (
            <div key={k} style={{ minHeight: 170, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "14px 30px", borderRadius: 30, border: outline(K, 7), background: glow ? C.good : C.bg2, color: glow ? K : C.ink, opacity: (done && !right ? 0.3 : 1) * ease(f, a, 6), scale: String(pop(f, a, 10) * (glow ? 1 + 0.06 * pop(f, rev, 10) : 1)), boxShadow: glow ? `0 0 70px ${C.good}, ${shadow}` : shadow, fontFamily: HEAD, fontWeight: 800, fontSize: b.opts[oi].length > 34 ? 38 : b.opts[oi].length > 22 ? 44 : 54, lineHeight: 1.1 }}>{b.opts[oi]}</div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: ep.boss ? 70 : 330, right: ep.boss ? 660 : 70, top: 850, fontFamily: BODY, fontWeight: 700, fontSize: b.why.length > 110 ? 36 : 42, lineHeight: 1.25, color: C.good, opacity: ease(f, rev + 6, 8), background: "rgba(61,245,160,.10)", border: `4px solid ${C.good}`, borderRadius: 22, padding: "16px 28px" }}>{b.why}</div>
      <Stage>
        {ep.boss ? <Char who="BOSS" frame={f} talk={0} x={1650 + (done ? Math.sin(f * 2) * 12 * (1 - ease(f, rev, 20)) : 0)} y={1060} scale={0.62} /> : null}
        {ep.boss ? <><Char who="MO" pose={done ? "celebrate" : "think"} frame={f} x={1420} y={1070} scale={0.5} /><Char who="RUSH" pose={done ? "flare" : "neutral"} frame={f} x={1350} y={930} scale={0.3} /></> : <Char who="RUSH" pose={done ? "celebrate" : f >= cStart ? "panic" : "flare"} talk={s.who === "RUSH" ? s.talk : 0} frame={f} x={170} y={930 + (1 - pop(f, 0, 10)) * 400} scale={1.15} />}
      </Stage>
      {ep.boss ? <div style={{ position: "absolute", left: 70, bottom: 30, fontSize: 0, display: "flex", gap: 10 }}>{[0, 1, 2].map((i) => <svg key={i} width={54} height={50} viewBox="0 0 54 50"><path d="M 27 46 L 6 24 Q -2 8 14 5 Q 23 4 27 14 Q 31 4 40 5 Q 56 8 48 24 Z" fill={C.rush} stroke={K} strokeWidth={5} strokeLinejoin="round" /></svg>)}</div> : null}
    </AbsoluteFill>
  );
};

/** DON'T CONFUSE THESE: versus split, one column per term, memory hook at the bottom. */
export const ConfuseCard: React.FC<BP<Extract<GBeat, { t: "confuse" }>>> = ({ b, f, ep }) => {
  const cols = [C.rush, C.sage, C.gold];
  const n = b.items.length; const hookAt = at(b, n + 1);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Burst color={ep.accent} f={f} />
      <div style={{ position: "absolute", top: 34, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 56, color: K, background: C.gold, border: outline(), borderRadius: 18, padding: "4px 34px", boxShadow: shadow, rotate: "-1.5deg", scale: String(pop(f, 0, 10)) }}>DON'T CONFUSE THESE</div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 150, height: 640, display: "flex", gap: 26, alignItems: "stretch" }}>
        {b.items.map((it, i) => {
          const a = at(b, 1 + i); const [sx, sy] = slam(f, a);
          const active = f >= a && f < at(b, 2 + i);
          return (
            <React.Fragment key={i}>
              {i > 0 ? <div style={{ alignSelf: "center", fontFamily: HEAD, fontWeight: 900, fontSize: 60, color: C.ink, background: K, borderRadius: 60, width: 110, height: 110, display: "flex", alignItems: "center", justifyContent: "center", border: `6px solid ${C.gold}`, flexShrink: 0, margin: "0 -44px", zIndex: 2, scale: String(pop(f, a - 4, 10)), rotate: "-8deg" }}>VS</div> : null}
              <div style={{ flex: 1, background: C.bg2, border: outline(K, 8), borderTop: `22px solid ${cols[i]}`, borderRadius: 34, padding: n === 3 ? "26px 30px" : "34px 50px", display: "flex", flexDirection: "column", gap: 20, opacity: f >= a ? 1 : 0, translate: `${(1 - ease(f, a, 10)) * (i === 0 ? -200 : 200)}px 0`, boxShadow: active ? `0 0 60px ${cols[i]}88, ${shadow}` : shadow }}>
                {it.icon ? <div style={{ fontSize: 80, lineHeight: 1 }}>{it.icon}</div> : null}
                <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: n === 3 ? (it.term.length > 15 ? 46 : 56) : it.term.length > 14 ? 68 : 84, lineHeight: 1.0, color: cols[i], transformOrigin: "left center", scale: `${sx} ${sy}`, textShadow: `4px 4px 0 ${K}` }}>{it.term}</div>
                <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: n === 3 ? 38 : 46, lineHeight: 1.22, color: C.ink }}>{it.def}</div>
                {it.ex ? <div style={{ marginTop: "auto", fontFamily: BODY, fontWeight: 600, fontSize: n === 3 ? 32 : 38, lineHeight: 1.2, color: "#D6CFF0", background: "rgba(255,255,255,.07)", borderRadius: 18, padding: "14px 20px" }}><span style={{ color: cols[i], fontWeight: 800 }}>e.g. </span>{it.ex}</div> : null}
              </div>
            </React.Fragment>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 820, height: 130, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 900, fontSize: b.hook.length > 44 ? 58 : 76, color: C.gold, textShadow: `6px 6px 0 ${K}`, scale: `${slam(f, hookAt)[0]} ${slam(f, hookAt)[1]}`, textAlign: "center" }}>{b.hook}</div>
      <Captions b={b} f={f} />
    </AbsoluteFill>
  );
};

export const QuoteCard: React.FC<BP<Extract<GBeat, { t: "quote" }>>> = ({ b, f, ep }) => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Bg kind="plain" frame={0} accent={ep.accent} />
    <div style={{ position: "absolute", left: 130, top: 60, fontFamily: HEAD, fontWeight: 900, fontSize: 400, lineHeight: 1, color: ep.accent, opacity: 0.9, scale: String(pop(f, 0, 12)), transformOrigin: "left top" }}>“</div>
    <div style={{ position: "absolute", left: 200, right: 200, top: 300, fontFamily: HEAD, fontWeight: 800, fontSize: b.text.length > 90 ? 66 : 80, lineHeight: 1.15, color: C.ink }}>
      {b.text.split(/\s+/).map((w, i, arr) => <span key={i} style={{ opacity: ease(f, b.lines[0].start + (i / arr.length) * b.lines[0].dur * 0.85, 5), marginRight: "0.26em", display: "inline-block" }}>{w}</span>)}
    </div>
    <div style={{ position: "absolute", left: 200, top: 760, fontFamily: BODY, fontWeight: 700, fontSize: 46, color: ep.accent, opacity: ease(f, b.lines[0].start + b.lines[0].dur * 0.8, 8) }}>— {b.by}</div>
    <Captions b={b} f={f} />
  </AbsoluteFill>
);

/** Recap: fast cuts, one line per term. */
export const Recap: React.FC<BP<Extract<GBeat, { t: "recap" }>>> = ({ b, f, ep }) => {
  const s = speak(b, f); const i = Math.max(0, s.li - 1);
  const cols = [ep.accent, C.sage, C.gold, C.good, C.agency, C.mo, C.pink, C.rush];
  const col = cols[i % cols.length]; const txt = s.li < 1 ? "RECAP!" : typeof b.items[i] === "string" ? (b.items[i] as string) : (b.items[i] as any).text;
  const [sx, sy] = slam(f, s.line?.start ?? 0);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Burst color={col} f={f * 2} />
      <div style={{ position: "absolute", left: 60, top: 40, fontFamily: HEAD, fontWeight: 900, fontSize: 44, color: K, background: col, border: outline(), borderRadius: 16, padding: "4px 26px", boxShadow: shadow }}>RECAP {s.li >= 1 ? `${i + 1} / ${b.items.length}` : ""}</div>
      <div style={{ position: "absolute", left: 120, right: 420, top: 160, bottom: 160, display: "flex", alignItems: "center", fontFamily: HEAD, fontWeight: 900, fontSize: txt.length > 80 ? 64 : txt.length > 50 ? 78 : txt.length > 24 ? 90 : 104, lineHeight: 1.08, color: C.ink, textShadow: `6px 6px 0 ${K}`, transformOrigin: "left center", scale: `${sx} ${sy}` }}>{txt}</div>
      <Stage><Char who="MO" pose={["pointUp", "celebrate", "smug", "think", "wave"][i % 5]} frame={f} x={1640} y={1010} scale={1.3} flip /></Stage>
    </AbsoluteFill>
  );
};

/** Homework: notebook paper with the open-ended question. */
export const HomeworkCard: React.FC<BP<Extract<GBeat, { t: "homework" }>>> = ({ b, f }) => {
  const qs = b.list ?? [b.q]; const last = b.lines.length - 1;
  return (
    <AbsoluteFill style={{ background: "#F6F0DC" }}>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M 0 ${150 + i * 64} H 1920`} stroke="#9CC3E8" strokeWidth={3} />)}
        <path d="M 190 0 V 1080" stroke="#F08A8A" strokeWidth={5} />
        {[200, 540, 880].map((y) => <circle key={y} cx={90} cy={y} r={26} fill={C.bg} />)}
      </svg>
      <div style={{ position: "absolute", left: 250, top: 70, fontFamily: HEAD, fontWeight: 900, fontSize: 70, color: "#fff", background: C.rush, border: outline(), borderRadius: 16, padding: "2px 30px", rotate: "-3deg", scale: String(pop(f, 0, 10)), boxShadow: "0 8px 0 rgba(0,0,0,.25)" }}>{b.list ? "OPEN-ENDED PRACTICE" : "HOMEWORK"}</div>
      <div style={{ position: "absolute", left: 250, right: 120, top: 230, display: "flex", flexDirection: "column", gap: 30 }}>
        {qs.map((q, i) => <div key={i} style={{ fontFamily: HEAD, fontWeight: 800, fontSize: b.list ? 46 : q.length > 90 ? 62 : 74, lineHeight: 1.16, color: "#1B1740", opacity: ease(f, at(b, 1 + i), 8), translate: `0 ${(1 - ease(f, at(b, 1 + i), 10)) * 24}px` }}>{b.list ? `${i + 1}. ` : ""}{q}</div>)}
      </div>
      <div style={{ position: "absolute", left: 250, right: 120, bottom: 80, fontFamily: BODY, fontWeight: 800, fontSize: 44, lineHeight: 1.25, color: "#1B1740", background: C.gold, border: outline(), borderRadius: 22, padding: "18px 30px", opacity: ease(f, at(b, last), 8), scale: String(0.9 + 0.1 * pop(f, at(b, last), 10)) }}>⏸ PAUSE. Write your answer by hand. Check it against the model answer.</div>
    </AbsoluteFill>
  );
};

export const EndCard: React.FC<BP<Extract<GBeat, { t: "end" }>>> = ({ b, f, ep }) => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Burst color={ep.accent} f={f} />
    <div style={{ position: "absolute", left: 120, top: 150, display: "flex", flexDirection: "column", gap: 40, alignItems: "flex-start", width: 1150 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24, scale: String(pop(f, 2, 12)), transformOrigin: "left center" }}>
        <Flame size={150} /><div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 220, lineHeight: 1, color: C.gold, textShadow: `8px 8px 0 ${K}` }}>{b.streak}</div>
        <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 54, color: C.ink, lineHeight: 1.05 }}>QUIZ<br />STREAK</div>
      </div>
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 40, letterSpacing: 5, color: ep.accent, opacity: ease(f, 10, 8) }}>{ep.ep === 11 ? "SERIES COMPLETE" : "NEXT EPISODE"}</div>
      <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 84, lineHeight: 1.08, color: C.ink, textShadow: `6px 6px 0 ${K}`, opacity: ease(f, 14, 8), translate: `0 ${(1 - ease(f, 14, 12)) * 30}px` }}>{b.next}</div>
    </div>
    <Stage><Char who="MO" pose="wave" frame={f} x={1560} y={1010} scale={1.6} flip /></Stage>
  </AbsoluteFill>
);
