import React from 'react';
import { Composition } from 'remotion';
import { TwoSumVideo } from './TwoSumVideo';
import twoSumManifest from './twoSumManifest.json';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TwoSum"
        component={TwoSumVideo}
        durationInFrames={twoSumManifest.totalFrames}
        fps={twoSumManifest.fps}
        width={1920}
        height={1080}
      />
    </>
  );
};
