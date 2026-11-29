// Folha de estilo 2 (v3): mãos abertas, terno do Sr. Juros em peça única e volume do Jureco.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {SrJuros} from '../../characters/SrJuros';
import {Jureco} from '../../characters/Jureco';
import {PALETTE} from '../../config/brand';

export const StyleSheet2: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
    <svg width={1920} height={1080}>
      <ZeRaiz positionX={150} positionY={960} scale={0.8} expression="happy" pose="presenting" animation="none" />
      <ZeRaiz positionX={450} positionY={960} scale={0.8} expression="excited" pose="celebrating" animation="none" />
      <ZeRaiz positionX={750} positionY={960} scale={0.8} expression="sad" pose="defeated" animation="none" />
      <SrJuros positionX={1060} positionY={980} scale={0.75} expression="persuasao" pose="offering" animation="none" />
      <SrJuros positionX={1400} positionY={980} scale={0.75} facing={-1} expression="ganancia" pose="standing" animation="none" />
      <Jureco positionX={1720} positionY={960} scale={1.1} debtState={2} expression="mischievous" animation="none" />
    </svg>
  </AbsoluteFill>
);
