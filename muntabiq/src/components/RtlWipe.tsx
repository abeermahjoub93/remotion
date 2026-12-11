import React from 'react';
import {rtlWipeClip, useEntrance} from './motion';

/** Reveals its children from right to left (Arabic reading direction). */
export const RtlWipe: React.FC<{
	delay: number;
	durationInFrames?: number;
	style?: React.CSSProperties;
	children: React.ReactNode;
}> = ({delay, durationInFrames, style, children}) => {
	const progress = useEntrance(delay, durationInFrames);
	return <div style={{...style, clipPath: rtlWipeClip(progress)}}>{children}</div>;
};

/** Straight accent rule (sharp ends) that draws in right to left. */
export const AccentRule: React.FC<{
	delay: number;
	width: number;
	color: string;
	thickness?: number;
}> = ({delay, width, color, thickness = 10}) => (
	<RtlWipe delay={delay} style={{width, height: thickness, marginLeft: 'auto'}}>
		<div style={{width: '100%', height: '100%', backgroundColor: color}} />
	</RtlWipe>
);
