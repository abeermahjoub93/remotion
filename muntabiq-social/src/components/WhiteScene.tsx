import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS } from "../brand";
import { useFormat } from "../format";
import { CornerMark } from "./brand-elements";
import { PatternLayer, SceneFade } from "./primitives";

// White scene: faint charcoal pattern, corner mark top-left, content laid out
// right-aligned inside the safe area (below the corner mark).
export const WhiteScene: React.FC<{
  children: React.ReactNode;
  justify?: React.CSSProperties["justifyContent"];
}> = ({ children, justify = "center" }) => {
  const { safe } = useFormat();
  return (
    <SceneFade background={COLORS.white}>
      <PatternLayer color={COLORS.charcoal} opacity={0.08} />
      <CornerMark />
      <AbsoluteFill
        style={{
          paddingTop: safe.top + 64 + 40,
          paddingRight: safe.right,
          paddingBottom: safe.bottom,
          paddingLeft: safe.left,
          flexDirection: "column",
          justifyContent: justify,
          alignItems: "stretch",
        }}
      >
        {children}
      </AbsoluteFill>
    </SceneFade>
  );
};
