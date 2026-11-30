// Teste: braços para "mãos no rosto" (susto) em thumbnails.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {PALETTE} from '../../config/brand';

const V: [number, number][] = [[120, 70], [110, 95], [130, 60], [100, 115], [115, 105]];
export const BochechaTeste: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
    <svg width={1920} height={1080}>
      {V.map(([r, b], i) => (
        <ZeRaiz key={i} positionX={200 + i * 380} positionY={1000} scale={0.9} expression="scared" pose="hands_on_head" animation="none"
          armOverride={{left: {raise: r, bend: b, hand: 'open'}, right: {raise: r, bend: b, hand: 'open'}}} />
      ))}
    </svg>
  </AbsoluteFill>
);
