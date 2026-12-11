import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {EndCard} from '../../components';
import {texts} from '../../texts';
import {demoMeta} from './meta';
import {TitleScene} from './TitleScene';

export const Demo: React.FC = () => (
	<AbsoluteFill>
		{/* Title scene keeps running underneath while the end card wipes in. */}
		<TitleScene />
		<Sequence from={demoMeta.titleSceneFrames} name="EndCard">
			<EndCard line={texts.Demo.endCardLine} />
		</Sequence>
	</AbsoluteFill>
);
