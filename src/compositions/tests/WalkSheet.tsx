// Folha de revisão: ciclo de caminhada v2 do Zé (8 fases de 1 ciclo = 2 passos) + figurante.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ZeRaiz} from '../../characters/ZeRaiz';
import {WALK} from '../../characters/ZeRaiz/rig';
import {Figurante, ELENCO} from '../../characters/Elenco/Figurante';
import {PALETTE} from '../../config/brand';

export const WalkSheet: React.FC = () => {
  const cycle = 4 * WALK.stride;
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <svg width={1920} height={1080}>
        <Figurante look={ELENCO.clienteSacolas} positionX={1840} positionY={1000} scale={0.6} expression="happy" />
        <line x1={0} y1={470} x2={1920} y2={470} stroke="#BBA" strokeWidth={3} />
        <line x1={0} y1={1000} x2={1920} y2={1000} stroke="#BBA" strokeWidth={3} />
        {Array.from({length: 7}).map((_, i) => (
          <g key={i}>
            <ZeRaiz positionX={130 + i * 235} positionY={470} scale={0.6} animation="walk" expression="happy" walkDistance={(i / 8) * cycle * 0.6} />
            <Figurante look={ELENCO.clienteSacolas} positionX={130 + i * 235} positionY={1000} scale={0.6} animation="walk" expression="happy" walkDistance={(i / 8) * cycle * 0.6} />
            <text x={130 + i * 235} y={520} textAnchor="middle" fontSize={26} fill="#555">{i}/8</text>
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
