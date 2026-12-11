// Usage: node scripts/render.mjs <VideoId> [--stills-only]
// Renders <Id>-Reel and <Id>-Square to out/ (H.264, CRF 18, yuv420p), then saves the key-frame
// stills listed in src/videos/<Id>/meta.json to out/check/<CompositionId>/.
import {execFileSync} from 'node:child_process';
import {mkdirSync, readFileSync} from 'node:fs';

const id = process.argv[2];
if (!id) throw new Error('Usage: node scripts/render.mjs <VideoId>');
const stillsOnly = process.argv.includes('--stills-only');
const meta = JSON.parse(readFileSync(`src/videos/${id}/meta.json`, 'utf8'));
const run = (args) => execFileSync('npx', ['remotion', ...args], {stdio: 'inherit'});

for (const suffix of ['Reel', 'Square']) {
	const comp = `${id}-${suffix}`;
	if (!stillsOnly) {
		run(['render', comp, `out/${comp}.mp4`, '--codec=h264', '--crf=18', '--pixel-format=yuv420p']);
	}
	mkdirSync(`out/check/${comp}`, {recursive: true});
	for (const [name, frame] of Object.entries(meta.keyframes)) {
		run(['still', comp, `out/check/${comp}/${name}-f${frame}.png`, `--frame=${frame}`]);
	}
}
