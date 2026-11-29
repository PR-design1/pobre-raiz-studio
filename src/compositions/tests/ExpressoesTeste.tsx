// Teste: expressões detalhadas (v3.1) do Zé e de figurantes.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ZeRaiz, type ZeExpression} from '../../characters/ZeRaiz';
import {Figurante} from '../../characters/Elenco/Figurante';
import {DONA_LURDES} from '../episodes/HISTORIA01';
import {PALETTE} from '../../config/brand';

const EXP: ZeExpression[] = ['scared', 'surprised', 'laughing', 'worried', 'happy', 'sad'];
export const ExpressoesTeste: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
    <svg width={1920} height={1080}>
      {EXP.map((e, i) => <ZeRaiz key={e} positionX={170 + i * 310} positionY={560} scale={0.62} expression={e} pose="standing" animation="none" />)}
      {EXP.map((e, i) => <Figurante key={e} look={DONA_LURDES} positionX={170 + i * 310} positionY={1060} scale={0.62} expression={e} pose="standing" animation="none" />)}
    </svg>
  </AbsoluteFill>
);
