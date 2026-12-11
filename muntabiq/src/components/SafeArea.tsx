import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useFormat} from './FormatContext';

/**
 * Lays out key text inside the format's safe insets
 * (90 px all round; Reel also clears top 220 / bottom 300).
 */
export const SafeArea: React.FC<{
	justify?: React.CSSProperties['justifyContent'];
	align?: React.CSSProperties['alignItems'];
	gap?: number;
	children: React.ReactNode;
}> = ({justify = 'center', align = 'stretch', gap = 0, children}) => {
	const {safe} = useFormat();
	return (
		<AbsoluteFill
			style={{
				paddingTop: safe.top,
				paddingRight: safe.right,
				paddingBottom: safe.bottom,
				paddingLeft: safe.left,
				display: 'flex',
				flexDirection: 'column',
				justifyContent: justify,
				alignItems: align,
				gap,
			}}
		>
			{children}
		</AbsoluteFill>
	);
};

/** Review overlay: shades the no-text zones. Enabled with showGuides prop. */
export const SafeGuides: React.FC = () => {
	const {safe, width, height} = useFormat();
	const zone = 'rgba(255, 0, 80, 0.18)';
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<div style={{position: 'absolute', left: 0, top: 0, width, height: safe.top, background: zone}} />
			<div style={{position: 'absolute', left: 0, bottom: 0, width, height: safe.bottom, background: zone}} />
			<div style={{position: 'absolute', left: 0, top: safe.top, width: safe.left, height: height - safe.top - safe.bottom, background: zone}} />
			<div style={{position: 'absolute', right: 0, top: safe.top, width: safe.right, height: height - safe.top - safe.bottom, background: zone}} />
			<div
				style={{
					position: 'absolute',
					left: safe.left,
					top: safe.top,
					right: safe.right,
					bottom: safe.bottom,
					outline: '2px dashed rgba(255, 0, 80, 0.8)',
				}}
			/>
		</AbsoluteFill>
	);
};
