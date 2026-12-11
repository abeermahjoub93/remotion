import React from "react";
import { COLORS, MOTION } from "../../brand";
import { AccentBar, ArText, Reveal } from "../../components/primitives";
import { WhiteScene } from "../../components/WhiteScene";
import { useFormat } from "../../format";
import { SAMPLE } from "../../texts";

export const HookScene: React.FC = () => {
  const { type } = useFormat();
  return (
    <WhiteScene>
      <Reveal
        delay={0}
        style={{ display: "flex", alignItems: "center", gap: 20, alignSelf: "flex-end" }}
      >
        <ArText size={type.small} weight={800} color={COLORS.green}>
          {SAMPLE.hook.kicker}
        </ArText>
        <AccentBar width={72} height={10} />
      </Reveal>
      <Reveal delay={MOTION.stagger} style={{ marginTop: 28 }}>
        <ArText size={type.heading} weight={800} lineHeight={1.3}>
          {SAMPLE.hook.title}
        </ArText>
      </Reveal>
    </WhiteScene>
  );
};
