import React from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, interpolate } from "remotion";
import { Audio } from "@remotion/media";
import type { GEpisode, GBeat } from "./types";
import { TitleCard, TermCard, QuizCard, ConfuseCard, QuoteCard, Recap, HomeworkCard, EndCard } from "./ui";
import { Scene } from "./Scene";
import { C } from "./theme";

const COMPS: Record<string, React.FC<any>> = { title: TitleCard, term: TermCard, quiz: QuizCard, confuse: ConfuseCard, quote: QuoteCard, recap: Recap, homework: HomeworkCard, end: EndCard, scene: Scene, diagram: Scene };

const BeatView: React.FC<{ b: GBeat; ep: GEpisode }> = ({ b, ep }) => {
  const f = useCurrentFrame();
  const Cmp = COMPS[b.t];
  return (
    <AbsoluteFill>
      <Cmp b={b} f={f} ep={ep} />
      {f < 5 ? <AbsoluteFill style={{ background: b.t === "quiz" ? "#fff" : ep.accent, opacity: interpolate(f, [0, 5], [0.55, 0]) }} /> : null}
    </AbsoluteFill>
  );
};

export const EpisodeVideo: React.FC<{ ep: GEpisode }> = ({ ep }) => {
  const n = String(ep.ep).padStart(2, "0");
  const musicVol = (f: number) => {
    let v = 0.05;
    for (const [a, z] of ep.mutes) v = Math.min(v, interpolate(f, [a - 8, a, z, z + 12], [0.05, 0, 0, 0.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    return v * interpolate(f, [0, 20, ep.total - 45, ep.total - 2], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  };
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {ep.beats.map((b, i) => (
        <Sequence key={i} from={b.start} durationInFrames={b.dur} name={`${b.t} ${(b as any).term ?? (b as any).kind ?? ""}`} premountFor={0}>
          <BeatView b={b} ep={ep} />
        </Sequence>
      ))}
      <Audio src={staticFile(`sfx/music${n}.wav`)} loop loopVolumeCurveBehavior="extend" volume={musicVol} />
      {ep.beats.flatMap((b, i) => b.lines.map((l, j) => (
        <Sequence key={`${i}-${j}`} from={b.start + l.start} durationInFrames={l.dur + 30} layout="none">
          <Audio src={staticFile(l.file)} volume={l.who === "N" ? 1 : 0.95} />
        </Sequence>
      )))}
      {ep.sfx.map((s, i) => (
        <Sequence key={"s" + i} from={Math.max(0, s.at)} durationInFrames={45} layout="none">
          <Audio src={staticFile(`sfx/${s.n}.wav`)} volume={(s.v ?? 0.5) * (s.n === "tick" || s.n === "whoosh" || s.n === "pop" ? 0.12 : 0.24)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
