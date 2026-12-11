// Pure data, read by Root.tsx and scripts/render.ts.
import {END_CARD_FRAMES} from '../../theme';

const TITLE_SCENE_FRAMES = 120;

export const demoMeta = {
	id: 'Demo',
	titleSceneFrames: TITLE_SCENE_FRAMES,
	durationInFrames: TITLE_SCENE_FRAMES + END_CARD_FRAMES,
	/** Stills saved to out/check/<CompositionId>/ after each render. */
	keyFrames: {
		'1-title-hold': TITLE_SCENE_FRAMES - 10,
		'2-endcard': TITLE_SCENE_FRAMES + END_CARD_FRAMES - 10,
	},
};
