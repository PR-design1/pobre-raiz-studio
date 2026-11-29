// Folha de conferência dos gestos de mão (regra permanente de gestos): todas as formas de mão do Zé e do
// Sr. Juros, em vários ângulos e nos dois lados, em tamanho grande. Revisar SEMPRE que uma mão mudar.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {Hand} from '../../characters/ZeRaiz/ZeRaiz';
import type {HandShape} from '../../characters/ZeRaiz/poses';
import {FONTS, PALETTE, fontFamily} from '../../config/brand';

const SHAPES: HandShape[] = ['fist', 'open', 'point', 'thumbs_up', 'hold', 'grip'];
const ANGLES = [0, 45, 90, 135, 180, -90];

export const HandSheet: React.FC = () => {
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.creme}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {SHAPES.map((shape, r) => (
          <g key={shape}>
            <text x={30} y={210 + r * 340} fontFamily={fontFamily(FONTS.numeros)} fontWeight={900} fontSize={36} fill={PALETTE.azulEscuro}>{shape}</text>
            {ANGLES.map((a, c) => [1, -1].map((s) => (
              <g key={`${a}${s}`} transform={`translate(${70 + c * 170 + (s < 0 ? 85 : 0)},${290 + r * 340}) scale(${1.6 * s},1.6)`}>
                <Hand shape={shape} angle={a * s} />
              </g>
            )))}
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
