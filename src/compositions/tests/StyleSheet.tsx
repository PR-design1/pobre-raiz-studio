// Folha de estilo (antes × depois): Zé em 4 expressões, Sr. Juros, Tavinho e o garçom.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {SrJuros} from '../../characters/SrJuros';
import {Jureco} from '../../characters/Jureco';
import {Figurante} from '../../characters/Elenco/Figurante';
import {PALETTE} from '../../config/brand';

export const StyleSheet: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
    <svg width={1920} height={1080}>
      <ZeRaiz positionX={130} positionY={900} scale={0.78} expression="laughing" pose="thumbs_up" animation="none" />
      <ZeRaiz positionX={370} positionY={900} scale={0.78} expression="surprised" pose="hands_on_head" animation="none" />
      <ZeRaiz positionX={610} positionY={900} scale={0.78} expression="worried" pose="standing" animation="none" />
      <ZeRaiz positionX={850} positionY={900} scale={0.78} expression="angry" pose="hands_on_hips" animation="none" />
      <SrJuros positionX={1100} positionY={920} scale={0.62} facing={-1} expression="ganancia" pose="rubbing_hands" animation="none" />
      <Figurante look={{pele: '#D9A07A', camisa: '#F7F7F2', calca: '#1F2A44', cabelo: '#2A1A12', hair: 'topete', social: true, relogio: true}} positionX={1350} positionY={900} scale={0.78} expression="excited" pose="celebrating" animation="none" />
      <Figurante look={{pele: '#8D5A3B', camisa: '#F7F7F2', calca: '#151515', cabelo: '#161616', hair: 'curto', social: true, gravataBorboleta: '#151515'}} positionX={1590} positionY={900} scale={0.78} expression="worried" pose="standing" animation="none" />
      <Jureco positionX={1820} positionY={900} scale={0.75} debtState={1.6} expression="mischievous" animation="none" />
    </svg>
  </AbsoluteFill>
);
