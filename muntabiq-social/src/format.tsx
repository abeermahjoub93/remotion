import React, { createContext, useContext } from "react";

export type FormatName = "Reel" | "Square";

export type Format = {
  name: FormatName;
  width: number;
  height: number;
  // Key text stays inside these insets (px from each edge).
  safe: { top: number; right: number; bottom: number; left: number };
  // Type scale: Square is smaller so the same lines fit 1080x1080.
  type: { heading: number; body: number; small: number };
};

export const FORMATS: Record<FormatName, Format> = {
  Reel: {
    name: "Reel",
    width: 1080,
    height: 1920,
    // Bottom 300 px stays clear for the Reels/TikTok app UI.
    safe: { top: 90, right: 90, bottom: 300, left: 90 },
    type: { heading: 92, body: 46, small: 34 },
  },
  Square: {
    name: "Square",
    width: 1080,
    height: 1080,
    safe: { top: 90, right: 90, bottom: 90, left: 90 },
    type: { heading: 76, body: 40, small: 30 },
  },
};

const FormatContext = createContext<Format>(FORMATS.Reel);

export const FormatProvider: React.FC<{
  format: FormatName;
  children: React.ReactNode;
}> = ({ format, children }) => {
  return (
    <FormatContext.Provider value={FORMATS[format]}>
      {children}
    </FormatContext.Provider>
  );
};

export const useFormat = () => useContext(FormatContext);
