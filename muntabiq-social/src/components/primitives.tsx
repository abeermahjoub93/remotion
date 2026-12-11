import { getStaticFiles } from "@remotion/studio";
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ASSETS, COLORS, FONTS, MOTION } from "../brand";

export const hasPublicFile = (name: string) =>
  getStaticFiles().some((file) => file.name === name);

// Spring entrance: 40 px slide-up and fade, starting `delay` frames into the scene.
export const Reveal: React.FC<{
  delay: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ delay, children, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: frame - delay,
    fps,
    config: MOTION.spring,
  });
  return (
    <div
      style={{
        ...style,
        opacity: progress,
        transform: `translateY(${(1 - progress) * MOTION.slide}px)`,
      }}
    >
      {children}
    </div>
  );
};

// Fades a whole scene out over its last few frames.
export const SceneFade: React.FC<{
  children: React.ReactNode;
  background: string;
}> = ({ children, background }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const opacity = interpolate(
    frame,
    [durationInFrames - MOTION.fadeOut, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <AbsoluteFill style={{ backgroundColor: background }}>
      <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// Arabic text block. No letter-spacing: it would break Arabic letter joining.
export const ArText: React.FC<{
  size: number;
  weight: 400 | 800;
  color?: string;
  lineHeight?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ size, weight, color = COLORS.charcoal, lineHeight = 1.35, children, style }) => {
  return (
    <div
      dir="rtl"
      style={{
        fontFamily: FONTS.ar,
        fontWeight: weight,
        fontSize: size,
        lineHeight,
        color,
        textAlign: "right",
        whiteSpace: "pre-line",
        letterSpacing: 0,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// Latin text and numbers in Barlow Bold.
export const EnText: React.FC<{
  size: number;
  color?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ size, color = COLORS.charcoal, children, style }) => {
  return (
    <span
      dir="ltr"
      style={{
        fontFamily: FONTS.en,
        fontWeight: 700,
        fontSize: size,
        color,
        unicodeBidi: "isolate",
        ...style,
      }}
    >
      {children}
    </span>
  );
};

// The brand's angular pattern as a faint, slightly blurred background layer.
export const PatternLayer: React.FC<{ color: string; opacity: number }> = ({
  color,
  opacity,
}) => {
  const url = `url(${staticFile(ASSETS.pattern)})`;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        opacity,
        filter: "blur(1.5px)",
        maskImage: url,
        WebkitMaskImage: url,
        maskSize: "1241px 1337px",
        WebkitMaskSize: "1241px 1337px",
        maskRepeat: "repeat",
        WebkitMaskRepeat: "repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
};

// Straight accent bar with one angled end (sharp angles only, no curves).
export const AccentBar: React.FC<{
  width: number;
  height: number;
  color?: string;
}> = ({ width, height, color = COLORS.green }) => {
  return (
    <div
      style={{
        width,
        height,
        backgroundColor: color,
        clipPath: `polygon(0 0, 100% 0, 100% 100%, ${height}px 100%)`,
      }}
    />
  );
};
