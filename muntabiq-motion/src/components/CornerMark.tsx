import React from 'react';
import {Img, staticFile} from 'remotion';
import {useFormat} from '../format';
import {LOGOS} from '../theme';
import {useEntrance} from './motion';

// Small SecureLogX mark, top-left on white scenes. Height only, so proportions stay locked.
export const CornerMark: React.FC<{delay?: number; height?: number}> = ({delay = 0, height = 64}) => {
	const {safe} = useFormat();
	const {progress} = useEntrance(delay);
	return (
		<Img
			src={staticFile(LOGOS.sxMarkGreen)}
			style={{position: 'absolute', top: safe.top, left: safe.left, height, width: 'auto', opacity: progress}}
		/>
	);
};
