import React, {createContext, useContext} from 'react';
import {Format, formats} from '../theme';

const FormatContext = createContext<Format | null>(null);

export const FormatProvider: React.FC<{
	format: Format;
	children: React.ReactNode;
}> = ({format, children}) => (
	<FormatContext.Provider value={format}>{children}</FormatContext.Provider>
);

/** Current format (reel / square), its size and safe insets. */
export const useFormat = (): Format => {
	const format = useContext(FormatContext);
	// Fallback keeps isolated components previewable outside registerVideo.
	return format ?? formats.reel;
};
