import {getInfo as almaraiInfo, loadFont as loadAlmarai} from '@remotion/google-fonts/Almarai';
import {getInfo as barlowInfo, loadFont as loadBarlow} from '@remotion/google-fonts/Barlow';
import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';

// Almarai 800 (headings) + 400 (body) for Arabic, Barlow 700 for English and numbers.
// Normally loaded straight from Google Fonts via @remotion/google-fonts.
// With REMOTION_LOCAL_FONTS=1 (.env), the same Google files are read from public/fonts/
// (see scripts/fetch-fonts.mjs), for environments where the render browser can't reach Google.
export const ARABIC = almaraiInfo().fontFamily;
export const LATIN = barlowInfo().fontFamily;

const useLocal = process.env.REMOTION_LOCAL_FONTS === '1';

const loadLocal = () => {
	const ranges = almaraiInfo().unicodeRanges as Record<string, string>;
	const faces = [
		...(['400', '800'] as const).flatMap((w) =>
			(['arabic', 'latin'] as const).map(
				(s) => new FontFace(ARABIC, `url(${staticFile(`fonts/almarai-${w}-${s}.woff2`)})`, {weight: w, unicodeRange: ranges[s]}),
			),
		),
		new FontFace(LATIN, `url(${staticFile('fonts/barlow-700-latin.woff2')})`, {weight: '700'}),
	];
	return Promise.all(faces.map((f) => f.load())).then((loaded) => loaded.forEach((f) => document.fonts.add(f)));
};

const loadGoogle = () => {
	const almarai = loadAlmarai('normal', {weights: ['400', '800'], subsets: ['arabic', 'latin']});
	const barlow = loadBarlow('normal', {weights: ['700'], subsets: ['latin']});
	return Promise.all([almarai.waitUntilDone(), barlow.waitUntilDone()]);
};

// Hold every frame until both families are loaded.
const handle = delayRender('Loading Almarai and Barlow');
(useLocal ? loadLocal() : loadGoogle())
	.then(() => continueRender(handle))
	.catch((err) => cancelRender(err));
