import React from 'react';
import { Composition } from 'remotion';
import { TwoSumVideo } from './TwoSumVideo';
import manifest from './audioManifest.json';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="TwoSum"
      component={TwoSumVideo}
      durationInFrames={manifest.totalFrames}
      fps={manifest.fps}
      width={1920}
      height={1080}
    />
  );
};
