import React from 'react';
import {AbsoluteFill, Composition, Html5Audio, staticFile} from 'remotion';
import {FormatProvider} from './components/FormatContext';
import {SafeGuides} from './components/SafeArea';
import './fonts';
import {FormatName, formats, formatSuffix, FPS} from './theme';

export type VideoProps = {
	/** Optional music: a file in /public or an https URL. Played at volume 0.3. */
	music?: string;
	/** Review overlay that shades the safe-area margins. */
	showGuides?: boolean;
};

const FORMAT_NAMES: FormatName[] = ['reel', 'square'];

// One stable wrapper per (video, format) so Studio does not remount on reload.
const wrapperCache = new Map<string, React.FC<VideoProps>>();

const getWrapper = (
	id: string,
	Component: React.FC,
	formatName: FormatName,
): React.FC<VideoProps> => {
	const key = `${id}-${formatName}`;
	const cached = wrapperCache.get(key);
	if (cached) {
		return cached;
	}
	const Wrapper: React.FC<VideoProps> = ({music, showGuides}) => (
		<FormatProvider format={formats[formatName]}>
			<AbsoluteFill>
				<Component />
				{showGuides ? <SafeGuides /> : null}
				{music ? (
					<Html5Audio
						src={/^https?:\/\//.test(music) ? music : staticFile(music)}
						volume={0.3}
					/>
				) : null}
			</AbsoluteFill>
		</FormatProvider>
	);
	Wrapper.displayName = `${key}`;
	wrapperCache.set(key, Wrapper);
	return Wrapper;
};

/**
 * Registers <id>-Reel (1080×1920) and <id>-Square (1080×1080) with the
 * same timeline. Scenes read the active format with useFormat().
 */
export const registerVideo = (
	id: string,
	Component: React.FC,
	durationInFrames: number,
) => (
	<React.Fragment key={id}>
		{FORMAT_NAMES.map((name) => (
			<Composition
				key={name}
				id={`${id}-${formatSuffix[name]}`}
				component={getWrapper(id, Component, name)}
				durationInFrames={durationInFrames}
				fps={FPS}
				width={formats[name].width}
				height={formats[name].height}
				defaultProps={{showGuides: false} as VideoProps}
			/>
		))}
	</React.Fragment>
);
