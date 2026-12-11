/**
 * Usage: npm run render:<id>   (→ tsx scripts/render.ts <VideoId>)
 * Renders <Id>-Reel and <Id>-Square to out/<CompositionId>.mp4
 * (H.264, CRF 18, yuv420p), then saves key-frame stills to
 * out/check/<CompositionId>/ (plain + with safe-area guides).
 */
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {mkdirSync} from 'node:fs';
import path from 'node:path';
import {formatSuffix} from '../src/theme';
import {videoMetas} from '../src/videos/registry';

const videoId = process.argv[2];
const meta = videoMetas[videoId];
if (!meta) {
	console.error(`Unknown video "${videoId}". Known: ${Object.keys(videoMetas).join(', ')}`);
	process.exit(1);
}

// Optional: use a locally installed Chrome instead of Remotion's download.
const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE ?? null;

const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'out');

const main = async () => {
	console.log('Bundling…');
	const serveUrl = await bundle({
		entryPoint: path.join(root, 'src/index.ts'),
		publicDir: path.join(root, 'public'),
	});

	for (const suffix of Object.values(formatSuffix)) {
		const compositionId = `${meta.id}-${suffix}`;
		const composition = await selectComposition({
			serveUrl,
			id: compositionId,
			inputProps: {},
			browserExecutable,
		});

		const outputLocation = path.join(outDir, `${compositionId}.mp4`);
		console.log(`Rendering ${compositionId} → ${path.relative(root, outputLocation)}`);
		await renderMedia({
			serveUrl,
			composition,
			codec: 'h264',
			crf: 18,
			pixelFormat: 'yuv420p',
			colorSpace: 'bt709', // limited-range yuv420p (not yuvj420p), tagged BT.709
			imageFormat: 'jpeg',
			jpegQuality: 100,
			outputLocation,
			inputProps: {},
			overwrite: true,
			browserExecutable,
		});

		const checkDir = path.join(outDir, 'check', compositionId);
		mkdirSync(checkDir, {recursive: true});
		for (const showGuides of [false, true]) {
			// Props are resolved at selection time, so select once per variant.
			const stillComposition = await selectComposition({
				serveUrl,
				id: compositionId,
				inputProps: {showGuides},
				browserExecutable,
			});
			for (const [name, frame] of Object.entries(meta.keyFrames)) {
				const file = path.join(checkDir, `${name}${showGuides ? '-guides' : ''}.png`);
				await renderStill({
					serveUrl,
					composition: stillComposition,
					frame,
					output: file,
					inputProps: {showGuides},
					overwrite: true,
					browserExecutable,
				});
				console.log(`  still f${frame} → ${path.relative(root, file)}`);
			}
		}
	}
};

main().catch((err) => {
	console.error(err);
	process.exit(1);
});
