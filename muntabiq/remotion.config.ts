import {Config} from '@remotion/cli/config';

// Brand output defaults: H.264, CRF 18, yuv420p.
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(100);
Config.setCodec('h264');
Config.setCrf(18);
Config.setPixelFormat('yuv420p');
Config.setColorSpace('bt709'); // limited range yuv420p, not yuvj420p
Config.setOverwriteOutput(true);
