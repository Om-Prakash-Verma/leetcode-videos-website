import React from 'react';
import { Composition } from 'remotion';
import { TwoSumVideo } from './TwoSumVideo';
import { AddTwoNumbersVideo } from './AddTwoNumbersVideo';
import twoSumManifest from './audioManifest.json';
import addTwoNumbersManifest from './addTwoNumbersManifest.json';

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
      <Composition
        id="AddTwoNumbers"
        component={AddTwoNumbersVideo}
        durationInFrames={addTwoNumbersManifest.totalFrames}
        fps={addTwoNumbersManifest.fps}
        width={1920}
        height={1080}
      />
    </>
  );
};
