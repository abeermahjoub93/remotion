import type React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {motion} from '../theme';

/**
 * 0 → 1 entrance progress starting at `delay`. Spring with damping 200
 * (no overshoot), clamped, finished after `durationInFrames`.
 */
export const useEntrance = (
	delay: number,
	durationInFrames: number = motion.entranceFrames,
): number => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const progress = spring({
		frame: frame - delay,
		fps,
		config: motion.springConfig,
		durationInFrames,
	});
	return Math.min(1, Math.max(0, progress));
};

/** Fade + 40 px slide-up style for a given entrance progress. */
export const slideUpStyle = (progress: number): React.CSSProperties => ({
	opacity: progress,
	transform: `translateY(${interpolate(progress, [0, 1], [motion.slide, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	})}px)`,
});

/**
 * Clip-path that reveals content from the right edge toward the left
 * (Arabic reading direction). progress 0 = hidden, 1 = fully shown.
 */
export const rtlWipeClip = (progress: number): string =>
	`inset(0 0 0 ${(1 - progress) * 100}%)`;
