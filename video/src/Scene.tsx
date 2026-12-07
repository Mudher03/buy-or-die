import React from "react";
import { AbsoluteFill } from "remotion";
import { C } from "./theme";
import { HEAD } from "./fonts";
import { Bg } from "./bg";
import { Char } from "./chars";
import { Props } from "./props";
import { Captions, Stage, outline, shadow, type BP } from "./ui";
import { ease, pop, speak } from "./anim";
import { DIAGRAMS } from "./diagrams";

/** Story scene: background, props, cast with lip-sync, captions. Also hosts diagram beats. */
export const Scene: React.FC<BP<any>> = ({ b, f, ep }) => {
  const s = speak(b, f);
  const cast: any[] = b.cast ?? [];
  const sp = cast.find((c) => c.who === s.who);
  const sage = s.who === "SAGE";
  const zoom = 1 + (sage ? 0.02 : 0.035) * s.prog;
  const ox = sp ? sp.x : 960;
  const sh = b.shake && s.li === b.shake - 1 ? Math.sin(f * 2.1) * 10 * (1 - s.prog) : 0;
  const D = b.t === "diagram" ? DIAGRAMS[b.kind] : null;
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: String(zoom), transformOrigin: `${ox}px 620px`, translate: `${sh}px ${sh * 0.6}px` }}>
        {D ? <D b={b} f={f} ep={ep} s={s} /> : <Bg kind={b.bg} frame={f} accent={ep.accent} />}
        <Props b={b} f={f} props={(b.props ?? []).filter((p: any) => !p.front)} />
        <Stage>
          {cast.map((c, i) => {
            const a = c.at === undefined ? -1e9 : b.lines[c.at]?.start ?? 1e9;
            const u = c.until === undefined ? 1e9 : b.lines[c.until]?.start ?? 1e9;
            if (f < a || f >= u) return null;
            const me = s.who === c.who;
            const pose = (me && s.line?.pose) || (b.lines[s.li]?.pose && me ? b.lines[s.li].pose : undefined) || (me && (!c.pose || c.pose === "neutral") ? "talk" : c.pose);
            const enter = c.at === undefined ? 1 : pop(f, a, 10);
            const small = c.who === "RUSH" || c.who === "SAGE";
            return <Char key={i} who={c.who} pose={pose} talk={me ? s.talk : 0} frame={f + i * 9} x={c.x} y={(c.y ?? 880) + (1 - enter) * 300} scale={(c.scale ?? (small ? 0.8 : 1)) * (me ? 1.04 : 1)} flip={c.flip} />;
          })}
        </Stage>
        <Props b={b} f={f} props={(b.props ?? []).filter((p: any) => p.front)} />
      </AbsoluteFill>
      {sage ? <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(77,217,255,0) 45%, rgba(77,217,255,.22) 100%)", opacity: ease(s.since, 0, 12) }} /> : null}
      {b.label ? <div style={{ position: "absolute", left: 50, top: 40, fontFamily: HEAD, fontWeight: 900, fontSize: 40, color: C.line, background: ep.accent, border: outline(), borderRadius: 16, padding: "4px 24px", boxShadow: shadow, rotate: "-2deg", scale: String(pop(f, 2, 10)) }}>{b.label}</div> : null}
      <Captions b={b} f={f} />
    </AbsoluteFill>
  );
};
