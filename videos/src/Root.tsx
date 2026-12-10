import React from 'react';
import { Composition } from 'remotion';
import { TwoSumVideo } from './TwoSumVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="TwoSum"
      component={TwoSumVideo}
      durationInFrames={1440}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
