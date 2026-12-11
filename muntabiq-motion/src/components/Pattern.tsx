import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {PATTERN} from '../theme';

// Faint brand angular pattern (official file from /public, never redrawn).
export const Pattern: React.FC<{opacity?: number; tile?: number}> = ({opacity = PATTERN.opacity, tile = 900}) => (
	<AbsoluteFill
		style={{
			backgroundImage: `url(${staticFile(PATTERN.file)})`,
			backgroundSize: `${tile}px auto`,
			backgroundRepeat: 'repeat',
			opacity,
			filter: `blur(${PATTERN.blurPx}px)`,
		}}
	/>
);
