import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFormat} from '../format';

// Lays children out inside the format's safe area. `showGuides` draws it for checking.
export const SafeArea: React.FC<{children: React.ReactNode; showGuides?: boolean; style?: React.CSSProperties}> = ({
	children,
	showGuides = false,
	style,
}) => {
	const {safe} = useFormat();
	return (
		<AbsoluteFill style={{padding: `${safe.top}px ${safe.right}px ${safe.bottom}px ${safe.left}px`}}>
			<div style={{position: 'relative', width: '100%', height: '100%', outline: showGuides ? '2px dashed #FF00FF' : undefined, ...style}}>
				{children}
			</div>
		</AbsoluteFill>
	);
};
