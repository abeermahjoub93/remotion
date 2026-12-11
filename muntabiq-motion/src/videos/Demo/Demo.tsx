import React from 'react';
import {Sequence} from 'remotion';
import {EndCard} from '../../components/EndCard';
import {MusicTrack} from '../../components/MusicTrack';
import {FormatProvider, type VideoProps} from '../../format';
import {DEMO} from '../../texts';
import meta from './meta.json';
import {TitleScene} from './TitleScene';

export const Demo: React.FC<VideoProps> = ({format, music}) => (
	<FormatProvider format={format}>
		<Sequence from={meta.scenes.title.from} durationInFrames={meta.scenes.title.dur}>
			<TitleScene />
		</Sequence>
		<Sequence from={meta.scenes.end.from} durationInFrames={meta.scenes.end.dur}>
			<EndCard line={DEMO.endLine} />
		</Sequence>
		<MusicTrack music={music} />
	</FormatProvider>
);

export const DEMO_META = meta;
