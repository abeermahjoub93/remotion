// Every video's meta, so the render script can find durations and key frames.
import {demoMeta} from './Demo/meta';

export type VideoMeta = {
	id: string;
	durationInFrames: number;
	keyFrames: Record<string, number>;
};

export const videoMetas: Record<string, VideoMeta> = {
	Demo: demoMeta,
};
