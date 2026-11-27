// Dispara um efeito sonoro em um quadro (12.22). Volume em dB relativo (0 = original; efeitos ficam abaixo da voz).
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {dbToGain} from '../config/audio';
import {SFX, type SfxName} from './library';

export const SoundCue: React.FC<{sfx: SfxName; at: number; db?: number}> = ({sfx, at, db = -8}) => (
  <Sequence from={Math.max(0, Math.round(at))} durationInFrames={90} layout="none">
    <Audio src={staticFile(SFX[sfx])} volume={dbToGain(db)} />
  </Sequence>
);
