// Folha de teste: Dona Raiz e Juninho (frente, 3/4, perfil) + expressões, ao lado do Zé para comparar a escala.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {DonaRaiz, Juninho} from '../../characters/Elenco/FamiliaRaiz';
import {PALETTE} from '../../config/brand';

export const FamiliaRaizTeste: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
    <svg width={1920} height={1080}>
      <DonaRaiz positionX={170} positionY={520} scale={0.42} expression="happy" pose="hands_on_hips" animation="none" />
      <DonaRaiz positionX={420} positionY={520} scale={0.42} expression="happy" pose="standing" animation="none" turn={1} />
      <DonaRaiz positionX={670} positionY={520} scale={0.42} expression="neutral" pose="standing" animation="none" turn={2} />
      <ZeRaiz positionX={950} positionY={520} scale={0.42} expression="happy" pose="standing" animation="none" />
      <Juninho positionX={1230} positionY={520} scale={0.42} expression="excited" pose="hands_on_hips" animation="none" />
      <Juninho positionX={1480} positionY={520} scale={0.42} expression="happy" pose="standing" animation="none" turn={1} />
      <Juninho positionX={1730} positionY={520} scale={0.42} expression="neutral" pose="standing" animation="none" turn={2} />
      {(['happy', 'sad', 'angry', 'scared', 'surprised'] as const).map((e, i) => (
        <g key={e}>
          <DonaRaiz positionX={130 + i * 170} positionY={1050} scale={0.36} expression={e} pose="standing" animation="none" />
          <Juninho positionX={1060 + i * 170} positionY={1050} scale={0.36} expression={e} pose="standing" animation="none" />
        </g>
      ))}
    </svg>
  </AbsoluteFill>
);
