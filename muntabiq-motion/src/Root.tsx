import React from 'react';
import './fonts';
import {registerVideo} from './format';
import {Demo, DEMO_META} from './videos/Demo/Demo';

export const Root: React.FC = () => <>{registerVideo('Demo', Demo, DEMO_META.durationInFrames)}</>;
