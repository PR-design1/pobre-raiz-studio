// Folha de revisão: estilos de cabelo dos figurantes (de frente e caminhando em 3/4).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Figurante, type HairStyle} from '../../characters/Elenco/Figurante';
import {PALETTE} from '../../config/brand';

const STYLES: HairStyle[] = ['topete', 'curto', 'cacheado', 'rabo', 'coque', 'longo'];
export const HairSheet: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
    <svg width={1920} height={1080}>
      {STYLES.map((h, i) => (
        <g key={h}>
          <Figurante look={{pele: '#D9A07A', camisa: '#4F86C6', calca: '#3A3F4B', cabelo: '#3B2A1E', hair: h}} positionX={160 + i * 320} positionY={700} scale={0.9} expression="happy" animation="none" />
          <Figurante look={{pele: '#F2C9A0', camisa: '#E85D75', calca: '#3A3F4B', cabelo: '#B8860B', hair: h}} positionX={160 + i * 320} positionY={1300} scale={0.9} expression="happy" animation="walk" walkDistance={30} />
          <text x={160 + i * 320} y={60} textAnchor="middle" fontSize={34} fontWeight={800} fill="#333">{h}</text>
        </g>
      ))}
    </svg>
  </AbsoluteFill>
);
