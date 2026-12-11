import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { END_CARD_FRAMES } from "../../brand";
import { EndCard, MusicSlot } from "../../components/brand-elements";
import { SAMPLE } from "../../texts";
import { HookScene } from "./HookScene";
import { PointsScene } from "./PointsScene";

// Timeline (frames at 30 fps), shared by the Reel and Square compositions.
const HOOK = 105;
const POINTS = 150;

export const SAMPLE_DURATION = HOOK + POINTS + END_CARD_FRAMES;

export const Sample: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence name="Hook" durationInFrames={HOOK}>
        <HookScene />
      </Sequence>
      <Sequence name="Points" from={HOOK} durationInFrames={POINTS}>
        <PointsScene />
      </Sequence>
      <Sequence name="End card" from={HOOK + POINTS} durationInFrames={END_CARD_FRAMES}>
        <EndCard line={SAMPLE.endLine} />
      </Sequence>
      <MusicSlot />
    </AbsoluteFill>
  );
};
