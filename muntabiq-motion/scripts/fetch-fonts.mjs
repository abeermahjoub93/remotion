// Downloads the exact Google Fonts files that @remotion/google-fonts would load
// (Almarai 400/800 arabic+latin, Barlow 700 latin) into public/fonts/, for environments
// where the render browser cannot reach Google Fonts directly. Set REMOTION_LOCAL_FONTS=1 to use them.
import {execFileSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import {getInfo as almarai} from '@remotion/google-fonts/Almarai';
import {getInfo as barlow} from '@remotion/google-fonts/Barlow';

const wanted = [
	{info: almarai(), name: 'almarai', weights: ['400', '800'], subsets: ['arabic', 'latin']},
	{info: barlow(), name: 'barlow', weights: ['700'], subsets: ['latin']},
];
mkdirSync('public/fonts', {recursive: true});
for (const f of wanted) {
	for (const w of f.weights) {
		for (const s of f.subsets) {
			const out = `public/fonts/${f.name}-${w}-${s}.woff2`;
			execFileSync('curl', ['-sSf', '-o', out, f.info.fonts.normal[w][s]]);
			console.log('saved', out);
		}
	}
}
