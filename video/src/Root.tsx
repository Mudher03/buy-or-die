import React from "react";
import { Composition } from "remotion";
import { CastSheet } from "./CastSheet";
import { EpisodeVideo } from "./Episode";
import { EPISODES } from "./gen";
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Cast" component={CastSheet} durationInFrames={60} fps={30} width={1920} height={1080} defaultProps={{ page: 0 }} />
    {EPISODES.map((ep) => (
      <Composition key={ep.ep} id={`EP${String(ep.ep).padStart(2, "0")}`} component={EpisodeVideo as any} durationInFrames={ep.total} fps={30} width={1920} height={1080} defaultProps={{ ep }} />
    ))}
  </>
);
