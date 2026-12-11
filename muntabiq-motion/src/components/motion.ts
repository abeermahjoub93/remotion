import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

// House entrance: spring with damping 200 (no overshoot), 40 px slide-up and fade.
export const useEntrance = (delay: number, durationInFrames?: number) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const p = spring({frame: frame - delay, fps, config: {damping: 200}, durationInFrames});
	return {
		progress: p,
		style: {opacity: p, transform: `translateY(${interpolate(p, [0, 1], [40, 0])}px)`},
	};
};

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
