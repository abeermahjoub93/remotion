import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ASSETS, COLORS, MOTION, MUSIC_VOLUME } from "../brand";
import { useFormat } from "../format";
import { SHARED } from "../texts";
import { ArText, EnText, hasPublicFile, PatternLayer, Reveal } from "./primitives";

// SecureLogX mark, top-left on white scenes.
export const CornerMark: React.FC = () => {
  const { safe } = useFormat();
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });
  const style: React.CSSProperties = {
    position: "absolute",
    top: safe.top,
    left: safe.left,
    height: 64,
    opacity,
  };
  if (hasPublicFile(ASSETS.cornerMark)) {
    return <Img src={staticFile(ASSETS.cornerMark)} style={style} />;
  }
  return (
    <div style={{ ...style, display: "flex", alignItems: "center" }}>
      <EnText size={40} color={COLORS.green}>
        SX
      </EnText>
    </div>
  );
};

// Optional background music: plays public/music/background.mp3 at 0.3 when present.
export const MusicSlot: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  if (!hasPublicFile(ASSETS.music)) {
    return null;
  }
  return (
    <Html5Audio
      src={staticFile(ASSETS.music)}
      volume={(f) =>
        MUSIC_VOLUME *
        interpolate(f, [durationInFrames - 20, durationInFrames], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      }
    />
  );
};

// Shared end card (last 60 frames): Royal Green, faint pattern, MUNTABIQ logo, line, website.
export const EndCard: React.FC<{ line: string }> = ({ line }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const format = useFormat();
  const logoIn = spring({ frame, fps, config: MOTION.spring });
  const logoWidth = format.name === "Reel" ? 520 : 440;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.royal }}>
      <PatternLayer color={COLORS.white} opacity={0.1} />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: format.safe.bottom - format.safe.top,
          gap: 36,
        }}
      >
        <div
          style={{
            opacity: logoIn,
            transform: `scale(${0.94 + 0.06 * logoIn})`,
          }}
        >
          {hasPublicFile(ASSETS.endLogo) ? (
            <Img src={staticFile(ASSETS.endLogo)} style={{ width: logoWidth }} />
          ) : (
            <div style={{ textAlign: "center" }}>
              <ArText
                size={format.type.heading * 1.2}
                weight={800}
                color={COLORS.white}
                style={{ textAlign: "center" }}
              >
                {SHARED.logoFallbackAr}
              </ArText>
              <EnText size={format.type.small} color={COLORS.white}>
                {SHARED.logoFallbackEn}
              </EnText>
            </div>
          )}
        </div>
        <Reveal delay={MOTION.stagger}>
          <ArText
            size={format.type.body}
            weight={400}
            color={COLORS.white}
            style={{ textAlign: "center" }}
          >
            {line}
          </ArText>
        </Reveal>
        <Reveal delay={MOTION.stagger * 2}>
          <EnText size={format.type.small} color={COLORS.white}>
            {SHARED.website}
          </EnText>
        </Reveal>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
