// SecureLogX Brand v3. Change colours, fonts and safe areas here only.

export const COLORS = {
	green: '#087D40', // St. Patrick's Green: primary
	royal: '#06572D', // Royal Green: dark, end card
	charcoal: '#262626', // text / dark
	white: '#FFFFFF',
	grey: '#D9D9D9', // Sweet Grey: lines, panels
	frapp: '#CCB58B', // small accent only, never behind white text
} as const;

export const FPS = 30;

export type Format = 'reel' | 'square';

export const FORMATS: Record<Format, {width: number; height: number; suffix: string}> = {
	reel: {width: 1080, height: 1920, suffix: 'Reel'},
	square: {width: 1080, height: 1080, suffix: 'Square'},
};

// Text never closer than 90 px to any edge. Reels also keep the app-UI zones clear.
export const SAFE: Record<Format, {top: number; right: number; bottom: number; left: number}> = {
	reel: {top: 220, right: 90, bottom: 300, left: 90},
	square: {top: 90, right: 90, bottom: 90, left: 90},
};

export const TYPE = {
	// Families are filled in by fonts.ts once loaded.
	arabicHeading: {weight: 800},
	arabicBody: {weight: 400},
	latin: {weight: 700},
} as const;

export const PATTERN = {
	file: 'brand-pattern.png',
	opacity: 0.1, // 8–12 %
	blurPx: 2,
};

export const LOGOS = {
	sxMarkGreen: 'sx-mark-green.svg', // small corner mark, top-left on white scenes
	muntabiqWhite: 'muntabiq-logo-white.png', // on green
} as const;

export const END_CARD_FRAMES = 60;
