// Teste das mãos (anatomia do punho v4): Zé e elenco em poses comuns, de perto.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {Figurante} from '../../characters/Elenco/Figurante';
import {DONA_LURDES} from '../episodes/HISTORIA01';
import {PALETTE} from '../../config/brand';

export const MaosTeste: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
    <svg width={1920} height={1080}>
      <ZeRaiz positionX={260} positionY={1000} scale={0.95} expression="happy" pose="standing" animation="none" />
      <ZeRaiz positionX={720} positionY={1000} scale={0.95} expression="happy" pose="presenting" animation="none" />
      <ZeRaiz positionX={1200} positionY={1000} scale={0.95} expression="happy" pose="hands_on_hips" animation="none" />
      <Figurante look={DONA_LURDES} positionX={1650} positionY={1000} scale={0.95} expression="happy" pose="standing" animation="none" />
    </svg>
  </AbsoluteFill>
);
