import React from 'react';
import {Audio, staticFile} from 'remotion';

// Optional soft music. Videos are designed for muted autoplay, so this only renders when `music` is set.
export const MusicTrack: React.FC<{music?: string}> = ({music}) =>
	music ? <Audio src={music.startsWith('http') ? music : staticFile(music)} volume={0.3} /> : null;
