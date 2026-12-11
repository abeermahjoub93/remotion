import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {ARABIC, LATIN} from '../fonts';
import {useFormat} from '../format';
import {SHARED} from '../texts';
import {COLORS, LOGOS} from '../theme';
import {useEntrance} from './motion';
import {Pattern} from './Pattern';

// Shared end card (last 60 frames). Fully in within 12 frames, then holds.
export const EndCard: React.FC<{line: string}> = ({line}) => {
	const {isReel, safe} = useFormat();
	const logo = useEntrance(0, 12);
	const text = useEntrance(3, 12);
	const site = useEntrance(5, 12);
	return (
		<AbsoluteFill style={{background: COLORS.royal}}>
			<Pattern opacity={0.1} />
			<AbsoluteFill
				style={{
					alignItems: 'center',
					justifyContent: 'center',
					flexDirection: 'column',
					padding: `${safe.top}px ${safe.right}px ${safe.bottom}px ${safe.left}px`,
				}}
			>
				<Img src={staticFile(LOGOS.muntabiqWhite)} style={{height: isReel ? 190 : 160, width: 'auto', ...logo.style}} />
				<div
					style={{
						fontFamily: ARABIC,
						fontWeight: 800,
						fontSize: isReel ? 58 : 50,
						lineHeight: 1.5,
						color: COLORS.white,
						direction: 'rtl',
						textAlign: 'center',
						marginTop: isReel ? 70 : 52,
						...text.style,
					}}
				>
					{line}
				</div>
				<div style={{fontFamily: LATIN, fontWeight: 700, fontSize: isReel ? 44 : 38, color: COLORS.white, marginTop: 34, ...site.style}}>
					{SHARED.website}
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
