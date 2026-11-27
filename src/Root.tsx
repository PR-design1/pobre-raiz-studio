import React from 'react';
import {Composition} from 'remotion';
import './config/fonts';
import {FORMATS, FPS, secondsToFrames} from './config/video';
import {StructureTest} from './compositions/tests/StructureTest';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="StructureTest" component={StructureTest} durationInFrames={secondsToFrames(5)} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{showGuides: false}} />
      <Composition id="StructureTestHorizontal" component={StructureTest} durationInFrames={secondsToFrames(5)} fps={FPS} width={FORMATS.horizontal.width} height={FORMATS.horizontal.height} defaultProps={{showGuides: false}} />
      <Composition id="StructureTestSafeArea" component={StructureTest} durationInFrames={secondsToFrames(5)} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{showGuides: true}} />
    </>
  );
};
