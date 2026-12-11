import React from "react";
import { Composition, continueRender, delayRender } from "remotion";
import { fontsReady, FPS } from "./brand";
import { FORMATS, FormatName, FormatProvider } from "./format";
import { Sample, SAMPLE_DURATION } from "./videos/sample/Sample";

// Each video is listed once and registered as two compositions with the same timeline:
// <Id>-Reel (1080x1920) and <Id>-Square (1080x1080).
const VIDEOS: { id: string; component: React.FC; durationInFrames: number }[] = [
  { id: "Sample", component: Sample, durationInFrames: SAMPLE_DURATION },
];

const handle = delayRender("Loading Almarai and Barlow");
fontsReady().then(() => continueRender(handle));

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {VIDEOS.flatMap((video) =>
        (Object.keys(FORMATS) as FormatName[]).map((format) => {
          const Video = video.component;
          const WithFormat: React.FC = () => (
            <FormatProvider format={format}>
              <Video />
            </FormatProvider>
          );
          return (
            <Composition
              key={`${video.id}-${format}`}
              id={`${video.id}-${format}`}
              component={WithFormat}
              durationInFrames={video.durationInFrames}
              fps={FPS}
              width={FORMATS[format].width}
              height={FORMATS[format].height}
            />
          );
        }),
      )}
    </>
  );
};
