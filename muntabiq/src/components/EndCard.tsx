import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {fonts, weights} from '../fonts';
import {assets, colors, typeScale, website} from '../theme';
import {ArabicText} from './ArabicText';
import {useFormat} from './FormatContext';
import {rtlWipeClip, slideUpStyle, useEntrance} from './motion';
import {Pattern} from './Pattern';
import {SafeArea} from './SafeArea';

/**
 * Shared end card (last END_CARD_FRAMES of every video).
 * Fully in by frame 12, then holds ≥45 frames.
 */
export const EndCard: React.FC<{line: string}> = ({line}) => {
	const format = useFormat();
	const type = typeScale[format.name];
	// Background wipes in right→left in 8 frames; content follows, done by 12.
	const bg = useEntrance(0, 8);
	const logo = useEntrance(2, 10);
	const text = useEntrance(2, 10);
	const url = useEntrance(2, 10);

	return (
		<AbsoluteFill style={{clipPath: rtlWipeClip(bg), backgroundColor: colors.royalGreen}}>
			<Pattern />
			<SafeArea justify="center" align="center" gap={format.name === 'reel' ? 56 : 40}>
				{assets.muntabiqLogoWhite === null ? null : (
					<Img
						src={staticFile(assets.muntabiqLogoWhite)}
						style={{
							width: format.name === 'reel' ? 640 : 560,
							height: 'auto', // native aspect ratio
							...slideUpStyle(logo),
						}}
					/>
				)}
				<div style={slideUpStyle(text)}>
					<ArabicText
						text={line}
						fontSize={type.body}
						color={colors.white}
						weight="heading"
						align="center"
					/>
				</div>
				<div
					dir="ltr"
					style={{
						fontFamily: fonts.latin,
						fontWeight: weights.latin,
						fontSize: type.small,
						color: colors.white,
						...slideUpStyle(url),
					}}
				>
					{website}
				</div>
			</SafeArea>
		</AbsoluteFill>
	);
};
