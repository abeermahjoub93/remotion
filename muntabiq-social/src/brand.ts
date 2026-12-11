import { loadFont as loadLocal } from "@remotion/fonts";
import { loadFont as loadAlmarai } from "@remotion/google-fonts/Almarai";
import { loadFont as loadBarlow } from "@remotion/google-fonts/Barlow";
import { staticFile } from "remotion";

// SecureLogX Brand v3: the only colours these videos may use.
export const COLORS = {
  green: "#087D40", // St. Patrick's Green: primary accent
  royal: "#06572D", // Royal Green: dark green, end card
  charcoal: "#262626", // text
  white: "#FFFFFF",
  grey: "#D9D9D9", // Sweet Grey: lines, panels
  frapp: "#CCB58B", // small accents only, never behind white text
} as const;

export const FONTS = {
  ar: "Almarai", // Arabic: 800 headings, 400 body
  en: "Barlow", // English and numbers: 700
} as const;

// Fonts load from Google Fonts. REMOTION_LOCAL_FONTS=1 loads the same font files from
// public/fonts instead, for machines whose browser cannot reach fonts.gstatic.com.
const local = process.env.REMOTION_LOCAL_FONTS === "1";

const loading: Promise<unknown>[] = local
  ? [
      ...["400", "800"].map((weight) =>
        loadLocal({
          family: FONTS.ar,
          url: staticFile(`fonts/Almarai-${weight}.ttf`),
          weight,
        }),
      ),
      loadLocal({
        family: FONTS.en,
        url: staticFile("fonts/Barlow-700.ttf"),
        weight: "700",
      }),
    ]
  : [
      loadAlmarai("normal", {
        weights: ["400", "800"],
        subsets: ["arabic", "latin"],
      }).waitUntilDone(),
      loadBarlow("normal", {
        weights: ["700"],
        subsets: ["latin"],
      }).waitUntilDone(),
    ];

export const fontsReady = () => Promise.all(loading);

export const FPS = 30;

// Motion: calm entrances, short slide-ups, 6-10 frame staggers, 45+ frame holds.
export const MOTION = {
  spring: { damping: 200 },
  slide: 40,
  stagger: 8,
  minHold: 45,
  fadeOut: 8,
} as const;

// Files the user places in public/. Missing files fall back to a text placeholder.
export const ASSETS = {
  cornerMark: "sx-mark-green.svg",
  endLogo: "muntabiq-logo-white.png",
  music: "music/background.mp3",
  pattern: "brand/angular-pattern.png",
} as const;

export const MUSIC_VOLUME = 0.3;
export const END_CARD_FRAMES = 60;
