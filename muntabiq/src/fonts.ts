import {loadFont as loadAlmarai} from '@remotion/google-fonts/Almarai';
import {loadFont as loadBarlow} from '@remotion/google-fonts/Barlow';

// loadFont() holds the render (delayRender) until each face has loaded,
// so no frame is captured with a fallback font.
const almarai = loadAlmarai('normal', {
	weights: ['400', '800'],
	subsets: ['arabic', 'latin'],
});

const barlow = loadBarlow('normal', {
	weights: ['700'],
	subsets: ['latin'],
});

export const fonts = {
	/** Arabic. 800 headings, 400 body. */
	arabic: almarai.fontFamily,
	/** English and numbers. Always 700. */
	latin: barlow.fontFamily,
} as const;

export const weights = {
	heading: 800,
	body: 400,
	latin: 700,
} as const;
