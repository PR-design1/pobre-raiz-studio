import React from 'react';
import {Composition} from 'remotion';
import './config/fonts';
import {FORMATS, FPS, secondsToFrames} from './config/video';
import {StructureTest} from './compositions/tests/StructureTest';
import {ZeRaizCharacterTest, ZeRaizExpressionSheet, ZeRaizPoseSheet, ZE_TEST_DURATION} from './compositions/tests/ZeRaizCharacterTest';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="StructureTest" component={StructureTest} durationInFrames={secondsToFrames(5)} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{showGuides: false}} />
      <Composition id="StructureTestHorizontal" component={StructureTest} durationInFrames={secondsToFrames(5)} fps={FPS} width={FORMATS.horizontal.width} height={FORMATS.horizontal.height} defaultProps={{showGuides: false}} />
      <Composition id="StructureTestSafeArea" component={StructureTest} durationInFrames={secondsToFrames(5)} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{showGuides: true}} />
      <Composition id="ZeRaizCharacterTest" component={ZeRaizCharacterTest} durationInFrames={ZE_TEST_DURATION} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="ZeRaizExpressionSheet" component={ZeRaizExpressionSheet} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="ZeRaizPoseSheet" component={ZeRaizPoseSheet} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
    </>
  );
};
