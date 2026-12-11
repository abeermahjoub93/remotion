import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
	AccentRule,
	CornerMark,
	Pattern,
	RevealLine,
	RevealWords,
	SafeArea,
	slideUpStyle,
	useEntrance,
	useFormat,
} from '../../components';
import {fonts, weights} from '../../fonts';
import {colors, typeScale} from '../../theme';
import {texts} from '../../texts';

const t = texts.Demo;

// Timeline (frames): kicker 4, title words 10/18/26, rule 34,
// subtitle 44, mixed line 52 → all fully visible by ~72, held to 120.
export const TitleScene: React.FC = () => {
	const format = useFormat();
	const type = typeScale[format.name];
	const kicker = useEntrance(4);

	return (
		<AbsoluteFill style={{backgroundColor: colors.white}}>
			<Pattern />
			<CornerMark />
			<SafeArea justify="center" gap={format.name === 'reel' ? 40 : 28}>
				<div
					dir="ltr"
					style={{
						textAlign: 'right',
						fontFamily: fonts.latin,
						fontWeight: weights.latin,
						fontSize: type.small,
						color: colors.green,
						...slideUpStyle(kicker),
					}}
				>
					{t.kicker}
				</div>
				<RevealWords
					text={t.title}
					delay={10}
					fontSize={type.display}
					color={colors.charcoal}
					weight="heading"
					lineHeight={1.3}
				/>
				<AccentRule delay={34} width={240} color={colors.green} />
				<RevealLine
					text={t.subtitle}
					delay={44}
					fontSize={type.body}
					color={colors.charcoal}
					weight="body"
				/>
				<RevealLine
					text={t.mixedCheck}
					delay={52}
					fontSize={type.small}
					color={colors.green}
					weight="body"
				/>
			</SafeArea>
		</AbsoluteFill>
	);
};
