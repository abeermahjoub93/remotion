import React from 'react';
import {registerVideo} from './registerVideo';
import {Demo} from './videos/Demo';
import {demoMeta} from './videos/Demo/meta';

export const RemotionRoot: React.FC = () => (
	<>{registerVideo(demoMeta.id, Demo, demoMeta.durationInFrames)}</>
);
