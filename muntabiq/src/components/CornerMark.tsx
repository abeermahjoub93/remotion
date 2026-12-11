import React from 'react';
import {Img, staticFile} from 'remotion';
import {assets} from '../theme';
import {useFormat} from './FormatContext';

/**
 * Small SecureLogX mark, top-left, on white scenes. Kept inside the safe
 * insets. Renders nothing until theme.assets.sxMarkGreen is set.
 */
export const CornerMark: React.FC<{height?: number}> = ({height = 64}) => {
	const {safe} = useFormat();
	if (assets.sxMarkGreen === null) {
		return null;
	}
	return (
		<Img
			src={staticFile(assets.sxMarkGreen)}
			style={{
				position: 'absolute',
				top: safe.top,
				left: safe.left,
				height,
				width: 'auto', // keep aspect ratio, never stretch
			}}
		/>
	);
};
