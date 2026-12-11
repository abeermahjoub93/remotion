import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {ARABIC, LATIN} from '../fonts';
import {clamp, useEntrance} from './motion';

const arabicBase: React.CSSProperties = {
	fontFamily: ARABIC,
	direction: 'rtl',
	textAlign: 'right',
	letterSpacing: 0, // never letter-space Arabic: it breaks joining
};

// Reveals Arabic WORD BY WORD (never letter by letter), in reading order (right to left).
export const RevealWords: React.FC<{text: string; delay?: number; stagger?: number; style?: React.CSSProperties}> = ({
	text,
	delay = 0,
	stagger = 8,
	style,
}) => (
	<div style={{...arabicBase, display: 'flex', flexWrap: 'wrap', columnGap: '0.28em', ...style}}>
		{text.split(' ').map((word, i) => (
			<Word key={i} word={word} delay={delay + i * stagger} />
		))}
	</div>
);
const Word: React.FC<{word: string; delay: number}> = ({word, delay}) => {
	const {style} = useEntrance(delay);
	return <span style={{display: 'inline-block', ...style}}>{word}</span>;
};

// Whole-line slide-up and fade.
export const FadeUp: React.FC<{delay?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({
	delay = 0,
	children,
	style,
}) => {
	const e = useEntrance(delay);
	return <div style={{...arabicBase, ...e.style, ...style}}>{children}</div>;
};

// Right-to-left wipe (Arabic reading direction): the right edge appears first.
export const WipeRTL: React.FC<{delay?: number; duration?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({
	delay = 0,
	duration = 18,
	children,
	style,
}) => {
	const frame = useCurrentFrame();
	const x = interpolate(frame, [delay, delay + duration], [100, 0], clamp);
	return <div style={{clipPath: `inset(0 0 0 ${x}%)`, ...style}}>{children}</div>;
};

// Keeps English words and numbers in the right order inside an Arabic line.
export const Latin: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
	<bdi style={{fontFamily: LATIN, fontWeight: 700, unicodeBidi: 'isolate', ...style}}>{children}</bdi>
);

export const arabicStyle = arabicBase;
