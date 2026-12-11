import React from 'react';
import {fonts, weights} from '../fonts';
import {motion} from '../theme';
import {slideUpStyle, useEntrance} from './motion';

const ARABIC_LETTER = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/;
const LATIN_OR_DIGIT = /[A-Za-z0-9]/;

/** Throws when a string breaks the brand's Arabic text rules. */
const assertArabicRules = (text: string) => {
	if (/[٠-٩۰-۹]/.test(text)) {
		throw new Error(`Use Western digits (1, 2, 3): "${text}"`);
	}
	if (text.includes('ـ')) {
		throw new Error(`Tatweel (ـ) is not allowed: "${text}"`);
	}
	if (text.includes('الامتثال')) {
		throw new Error(`Use «الالتزام», never «الامتثال»: "${text}"`);
	}
};

type Token = {text: string; latin: boolean};

/**
 * Splits a line into whole words. Consecutive English / number words are
 * merged into one isolated run so "ISO 27001" keeps its order inside RTL.
 * Arabic words are never split further (letter joining stays intact).
 */
export const tokenize = (text: string): Token[] => {
	assertArabicRules(text);
	const tokens: Token[] = [];
	for (const word of text.trim().split(/\s+/)) {
		const latin = !ARABIC_LETTER.test(word) && LATIN_OR_DIGIT.test(word);
		const last = tokens[tokens.length - 1];
		if (latin && last?.latin) {
			last.text += ' ' + word;
		} else {
			tokens.push({text: word, latin});
		}
	}
	return tokens;
};

const TokenSpan: React.FC<{token: Token}> = ({token}) =>
	token.latin ? (
		<bdi
			dir="ltr"
			style={{
				fontFamily: fonts.latin,
				fontWeight: weights.latin,
				unicodeBidi: 'isolate',
			}}
		>
			{token.text}
		</bdi>
	) : (
		<>{token.text}</>
	);

export type ArabicTextStyle = {
	fontSize: number;
	color: string;
	weight: 'heading' | 'body';
	align?: 'right' | 'center';
	lineHeight?: number;
};

const blockStyle = (s: ArabicTextStyle): React.CSSProperties => ({
	direction: 'rtl',
	textAlign: s.align ?? 'right',
	fontFamily: fonts.arabic,
	fontWeight: weights[s.weight],
	fontSize: s.fontSize,
	color: s.color,
	lineHeight: s.lineHeight ?? 1.35,
	letterSpacing: 0, // never letter-space Arabic
	margin: 0,
});

/** Static Arabic line with automatic English/number isolation. */
export const ArabicText: React.FC<ArabicTextStyle & {text: string}> = ({
	text,
	...style
}) => (
	<p style={blockStyle(style)}>
		{tokenize(text).map((t, i) => (
			<React.Fragment key={i}>
				{i > 0 ? ' ' : null}
				<TokenSpan token={t} />
			</React.Fragment>
		))}
	</p>
);

/** Whole line fades and slides up as one block. */
export const RevealLine: React.FC<
	ArabicTextStyle & {text: string; delay: number}
> = ({text, delay, ...style}) => {
	const progress = useEntrance(delay);
	return (
		<div style={slideUpStyle(progress)}>
			<ArabicText text={text} {...style} />
		</div>
	);
};

/**
 * Word-by-word reveal. Each whole word fades and slides up; order follows
 * the reading direction (first word = rightmost).
 */
export const RevealWords: React.FC<
	ArabicTextStyle & {text: string; delay: number; stagger?: number}
> = ({text, delay, stagger = motion.stagger, ...style}) => (
	<p style={blockStyle(style)}>
		{tokenize(text).map((t, i) => (
			<React.Fragment key={i}>
				{i > 0 ? ' ' : null}
				<Word token={t} delay={delay + i * stagger} />
			</React.Fragment>
		))}
	</p>
);

const Word: React.FC<{token: Token; delay: number}> = ({token, delay}) => {
	const progress = useEntrance(delay);
	return (
		<span style={{display: 'inline-block', ...slideUpStyle(progress)}}>
			<TokenSpan token={token} />
		</span>
	);
};

/** Frame at which a RevealWords line is fully visible (for hold timing). */
export const wordsDoneAt = (
	text: string,
	delay: number,
	stagger: number = motion.stagger,
	entranceFrames: number = motion.entranceFrames,
) => delay + (tokenize(text).length - 1) * stagger + entranceFrames;
