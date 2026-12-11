import React, {createContext, useContext} from 'react';
import {Composition} from 'remotion';
import {FORMATS, FPS, type Format, SAFE} from './theme';

export type VideoProps = {format: Format; music?: string};

const FormatContext = createContext<Format>('reel');

// Scenes read the current format and safe area from here, so no scene code is duplicated.
export const useFormat = () => {
	const format = useContext(FormatContext);
	return {format, ...FORMATS[format], safe: SAFE[format], isReel: format === 'reel'};
};

export const FormatProvider: React.FC<{format: Format; children: React.ReactNode}> = ({format, children}) => (
	<FormatContext.Provider value={format}>{children}</FormatContext.Provider>
);

// One call registers <Id>-Reel (1080×1920) and <Id>-Square (1080×1080) with the same timeline.
export const registerVideo = (
	id: string,
	Component: React.ComponentType<VideoProps>,
	durationInFrames: number,
) =>
	(['reel', 'square'] as const).map((format) => (
		<Composition
			key={`${id}-${format}`}
			id={`${id}-${FORMATS[format].suffix}`}
			component={Component}
			durationInFrames={durationInFrames}
			fps={FPS}
			width={FORMATS[format].width}
			height={FORMATS[format].height}
			defaultProps={{format}}
		/>
	));
