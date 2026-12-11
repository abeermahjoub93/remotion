/**
 * SecureLogX Brand v3: single source of truth for colours, fonts,
 * safe areas and motion constants. Do not hard-code these elsewhere.
 */

export const colors = {
	/** St. Patrick's Green: primary accent */
	green: '#087D40',
	/** Royal Green: dark green, end card background */
	royalGreen: '#06572D',
	/** Charcoal: text and dark elements */
	charcoal: '#262626',
	/** Full White: default background */
	white: '#FFFFFF',
	/** Sweet Grey: lines and panels */
	grey: '#D9D9D9',
	/** Frapp: small accent only, never behind white text */
	frapp: '#CCB58B',
} as const;

export const FPS = 30;

/** Every video ends with the shared end card for this many frames. */
export const END_CARD_FRAMES = 60;

export type FormatName = 'reel' | 'square';

export type SafeInsets = {
	top: number;
	right: number;
	bottom: number;
	left: number;
};

export type Format = {
	name: FormatName;
	width: number;
	height: number;
	/** Key text must stay inside these insets. */
	safe: SafeInsets;
};

export const formats: Record<FormatName, Format> = {
	// 9:16. Top 220 / bottom 300 are covered by app UI.
	reel: {
		name: 'reel',
		width: 1080,
		height: 1920,
		safe: {top: 220, right: 90, bottom: 300, left: 90},
	},
	// 1:1 for X.
	square: {
		name: 'square',
		width: 1080,
		height: 1080,
		safe: {top: 90, right: 90, bottom: 90, left: 90},
	},
};

/** Suffix used in composition ids: <Id>-Reel, <Id>-Square. */
export const formatSuffix: Record<FormatName, string> = {
	reel: 'Reel',
	square: 'Square',
};

/** Type scale per format (px). */
export const typeScale: Record<
	FormatName,
	{display: number; title: number; body: number; small: number}
> = {
	reel: {display: 124, title: 96, body: 52, small: 38},
	square: {display: 100, title: 80, body: 44, small: 32},
};

/** Default entrance motion: calm, no overshoot. */
export const motion = {
	springConfig: {damping: 200, mass: 1, stiffness: 100},
	/** Length of one entrance (frames). */
	entranceFrames: 20,
	/** Slide-up distance for entrances (px). */
	slide: 40,
	/** Default stagger between words / lines (frames, brief allows 6–10). */
	stagger: 8,
	/** Minimum hold of a key message after it is fully visible (frames). */
	minHold: 45,
} as const;

/**
 * Files in /public. `null` means the file has not been supplied yet:
 * the component that needs it renders nothing until it is added here.
 * Never redraw, recolour or stretch a logo.
 */
export const assets = {
	muntabiqLogoWhite: 'muntabiq-logo-white.png' as string | null,
	// Missing: add /public/sx-mark-green.svg, then set this to 'sx-mark-green.svg'.
	sxMarkGreen: null as string | null,
	// Missing: brand angular pattern file, then set its file name here.
	pattern: null as string | null,
};

export const website = 'www.sx.sa';
