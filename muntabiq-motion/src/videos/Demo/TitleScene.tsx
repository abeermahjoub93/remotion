import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CornerMark} from '../../components/CornerMark';
import {Pattern} from '../../components/Pattern';
import {SafeArea} from '../../components/SafeArea';
import {FadeUp, Latin, RevealWords, WipeRTL} from '../../components/Text';
import {ARABIC} from '../../fonts';
import {useFormat} from '../../format';
import {DEMO} from '../../texts';
import {COLORS} from '../../theme';

// White scene: corner mark, kicker, headline word by word, green rule wiping right to left,
// body line, and a mixed Arabic/English line to check bidi order.
export const TitleScene: React.FC = () => {
	const {isReel} = useFormat();
	const h = isReel ? 96 : 76;
	return (
		<AbsoluteFill style={{background: COLORS.white}}>
			<Pattern />
			<CornerMark />
			<SafeArea style={{display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
				<FadeUp delay={6} style={{fontWeight: 800, fontSize: isReel ? 40 : 34, color: COLORS.green}}>
					{DEMO.kicker}
				</FadeUp>
				<RevealWords
					text={DEMO.title}
					delay={12}
					stagger={7}
					style={{fontWeight: 800, fontSize: h, lineHeight: 1.35, color: COLORS.charcoal, marginTop: 20}}
				/>
				<WipeRTL delay={50} duration={16} style={{marginTop: 36, display: 'flex', justifyContent: 'flex-end'}}>
					<div style={{width: 180, height: 8, background: COLORS.green}} />
				</WipeRTL>
				<FadeUp delay={58} style={{fontWeight: 400, fontSize: isReel ? 42 : 34, lineHeight: 1.6, color: COLORS.charcoal, marginTop: 36}}>
					{DEMO.body}
				</FadeUp>
				<FadeUp delay={66} style={{fontFamily: ARABIC, fontWeight: 400, fontSize: isReel ? 38 : 32, lineHeight: 1.6, color: COLORS.charcoal, marginTop: 24}}>
					{DEMO.mixedBefore} <Latin style={{color: COLORS.green}}>{DEMO.mixedEnglish}</Latin> {DEMO.mixedMiddle}
					<Latin style={{color: COLORS.green}}>{DEMO.mixedEnglish2}</Latin> {DEMO.mixedAfter}{' '}
					<Latin style={{color: COLORS.green}}>{DEMO.mixedNumber}</Latin>
				</FadeUp>
			</SafeArea>
		</AbsoluteFill>
	);
};
