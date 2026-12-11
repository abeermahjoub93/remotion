import React from "react";
import { COLORS, MOTION } from "../../brand";
import { ArText, Reveal } from "../../components/primitives";
import { WhiteScene } from "../../components/WhiteScene";
import { useFormat } from "../../format";
import { SAMPLE } from "../../texts";

export const PointsScene: React.FC = () => {
  const { type, name } = useFormat();
  const rowGap = name === "Reel" ? 36 : 24;
  return (
    <WhiteScene>
      <Reveal delay={0}>
        <ArText size={type.heading * 0.72} weight={800}>
          {SAMPLE.points.title}
        </ArText>
      </Reveal>
      <div
        style={{
          marginTop: name === "Reel" ? 64 : 40,
          display: "flex",
          flexDirection: "column",
          gap: rowGap,
        }}
      >
        {SAMPLE.points.items.map((item, i) => (
          <Reveal key={item} delay={MOTION.stagger * (i + 2)}>
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                paddingBottom: rowGap,
                borderBottom: `2px solid ${COLORS.grey}`,
              }}
            >
              <div
                style={{
                  width: 22,
                  height: 22,
                  flexShrink: 0,
                  backgroundColor: COLORS.green,
                  transform: "rotate(45deg)",
                }}
              />
              <ArText size={type.body} weight={400}>
                {item}
              </ArText>
            </div>
          </Reveal>
        ))}
      </div>
    </WhiteScene>
  );
};
