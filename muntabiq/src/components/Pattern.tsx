import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {assets} from '../theme';

/**
 * Brand angular pattern as a faint background layer (8–12% opacity,
 * slightly blurred). Renders nothing until the pattern file is set in
 * theme.assets.pattern; the pattern is never drawn in code.
 */
export const Pattern: React.FC<{opacity?: number}> = ({opacity = 0.1}) => {
	if (assets.pattern === null) {
		return null;
	}
	return (
		<AbsoluteFill style={{opacity: Math.min(0.12, Math.max(0.08, opacity))}}>
			<Img
				src={staticFile(assets.pattern)}
				style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(2px)'}}
			/>
		</AbsoluteFill>
	);
};
