import {Config} from '@remotion/cli/config';

// Preinstalled headless Chromium in this environment (no download needed).
Config.setBrowserExecutable('/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell');
Config.setChromeMode('headless-shell');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
